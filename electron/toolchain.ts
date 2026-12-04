import { execFile, spawn } from 'node:child_process';
import { existsSync, promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import type {
  DesktopCompileResponse,
  DesktopUploadResponse,
  LibrarySearchItem,
  ToolchainStatus,
  UploadProgressEvent,
} from '../src/desktop/desktopTypes';
import { explainUploadFailure, parseCompileDiagnostics } from './diagnostics';

const execFileAsync = promisify(execFile);

const ALLOWED_FQBNS = new Set([
  'esp32:esp32:esp32',
  'esp32:esp32:esp32:FlashMode=dio,FlashFreq=40',
  'esp32:esp32:esp32s3',
  'esp32:esp32:esp32c3',
  'esp32:esp32:esp32s2',
]);

export function normalizeFqbn(fqbn: string): string {
  const clean = (fqbn || '').trim();
  if (!ALLOWED_FQBNS.has(clean) || clean === 'esp32:esp32:esp32') {
    return 'esp32:esp32:esp32:FlashMode=dio,FlashFreq=40';
  }
  return clean;
}

export interface ToolchainPaths {
  cliBin: string;
  bundledDataDir: string | null;
  userDir: string;
  projectsDir: string;
  buildCacheDir: string;
  offlineMode: boolean;
}

export function resolveToolchainPaths(appRoot: string, resourcesPath: string, userDataPath: string, isPackaged: boolean): ToolchainPaths {
  const exeName = process.platform === 'win32' ? 'arduino-cli.exe' : 'arduino-cli';
  const packagedToolchain = path.join(resourcesPath, 'toolchain');
  const packagedCli = path.join(packagedToolchain, exeName);
  const packagedData = path.join(packagedToolchain, 'data');
  const devCli = path.join(appRoot, 'tools', 'arduino-cli', exeName);

  const cliBin = isPackaged && existsSync(packagedCli) ? packagedCli : existsSync(devCli) ? devCli : exeName;
  const bundledDataDir = existsSync(packagedData) ? packagedData : null;

  const userDir = path.join(userDataPath, 'arduino-user');
  const projectsDir = path.join(userDataPath, 'projects');
  const buildCacheDir = path.join(os.tmpdir(), 'edtechra-esp32-desktop-cache');

  return {
    cliBin,
    bundledDataDir,
    userDir,
    projectsDir,
    buildCacheDir,
    offlineMode: Boolean(bundledDataDir),
  };
}

function buildCliEnv(paths: ToolchainPaths): NodeJS.ProcessEnv {
  const env: NodeJS.ProcessEnv = { ...process.env };
  env.ARDUINO_DIRECTORIES_USER = paths.userDir;
  if (paths.bundledDataDir) {
    env.ARDUINO_DIRECTORIES_DATA = paths.bundledDataDir;
    env.ARDUINO_DIRECTORIES_DOWNLOADS = path.join(paths.userDir, 'downloads');
  }
  return env;
}

export async function getToolchainStatus(paths: ToolchainPaths): Promise<ToolchainStatus> {
  await fs.mkdir(paths.userDir, { recursive: true });
  await fs.mkdir(paths.projectsDir, { recursive: true });

  const env = buildCliEnv(paths);
  let cliVersion: string | null = null;
  let esp32CoreInstalled = false;
  let esp32CoreVersion: string | null = null;

  try {
    const { stdout } = await execFileAsync(paths.cliBin, ['version', '--format', 'json'], {
      env,
      timeout: 15000,
    });
    const parsed = JSON.parse(stdout);
    cliVersion = parsed.VersionString || null;
  } catch {
    cliVersion = null;
  }

  if (cliVersion) {
    try {
      const { stdout } = await execFileAsync(paths.cliBin, ['core', 'list', '--format', 'json'], {
        env,
        timeout: 20000,
      });
      const cores = JSON.parse(stdout) as { platforms?: { id: string; installed_version?: string }[] } | { id: string; installed_version?: string }[];
      const list = Array.isArray(cores) ? cores : cores.platforms || [];
      const esp = list.find((c) => c.id === 'esp32:esp32');
      if (esp) {
        esp32CoreInstalled = true;
        esp32CoreVersion = esp.installed_version || 'installed';
      }
    } catch {
      esp32CoreInstalled = false;
    }
  }

  return {
    ready: Boolean(cliVersion && esp32CoreInstalled),
    cliVersion,
    esp32CoreInstalled,
    esp32CoreVersion,
    offlineMode: paths.offlineMode,
    dataDir: paths.bundledDataDir || 'system-default',
    userProjectsDir: paths.projectsDir,
  };
}

export async function compileSketch(
  paths: ToolchainPaths,
  code: string,
  fqbnInput: string,
  projectName = 'sketch'
): Promise<DesktopCompileResponse & { buildDir?: string }> {
  const started = Date.now();
  const fqbn = normalizeFqbn(fqbnInput);
  if (!code.trim()) {
    return {
      ok: false,
      stdout: '',
      stderr: 'Editor is empty.',
      durationMs: Date.now() - started,
      errorSummary: 'No code to compile. Paste or write an Arduino ESP32 program first.',
      rawReport: 'Editor is empty.',
    };
  }

  await fs.mkdir(paths.userDir, { recursive: true });
  await fs.mkdir(paths.buildCacheDir, { recursive: true });

  const safeFolderName = 'edtechra_sketch';
  const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'edtechra-compile-'));
  const sketchDir = path.join(tmpRoot, safeFolderName);
  const buildDir = path.join(tmpRoot, 'build');
  await fs.mkdir(sketchDir, { recursive: true });
  await fs.mkdir(buildDir, { recursive: true });

  const sketchFile = path.join(sketchDir, `${safeFolderName}.ino`);
  await fs.writeFile(sketchFile, code, 'utf8');

  const env = buildCliEnv(paths);

  // Merge bundled curated libraries if present alongside user libraries
  const librariesFlags: string[] = [];
  if (paths.bundledDataDir) {
    const bundledLibs = path.join(path.dirname(paths.bundledDataDir), 'libraries');
    if (existsSync(bundledLibs)) {
      librariesFlags.push('--libraries', bundledLibs);
    }
  }

  try {
    const { stdout, stderr } = await execFileAsync(
      paths.cliBin,
      [
        'compile',
        '--fqbn',
        fqbn,
        '--build-path',
        paths.buildCacheDir,
        '--output-dir',
        buildDir,
        ...librariesFlags,
        sketchDir,
      ],
      { env, timeout: 360000, maxBuffer: 15 * 1024 * 1024 }
    );

    return {
      ok: true,
      stdout,
      stderr,
      sketchPath: sketchFile,
      buildDir,
      durationMs: Date.now() - started,
      rawReport: `Project: ${projectName}\nBoard: ${fqbn}\n\n${stdout}\n${stderr}`.trim(),
    };
  } catch (err: unknown) {
    const e = err as { stdout?: string; stderr?: string; message?: string };
    const stdout = e.stdout || '';
    const stderr = e.stderr || e.message || 'Compilation failed.';
    const diag = parseCompileDiagnostics(stderr, stdout);

    await fs.rm(tmpRoot, { recursive: true, force: true }).catch(() => {});

    return {
      ok: false,
      stdout,
      stderr,
      durationMs: Date.now() - started,
      errorSummary: diag.summary,
      errorDetail: diag.detail,
      rawReport: `Project: ${projectName}\nBoard: ${fqbn}\n\n${stderr}\n${stdout}`.trim(),
    };
  }
}

export async function uploadCompiledSketch(
  paths: ToolchainPaths,
  buildDir: string,
  fqbnInput: string,
  port: string,
  onProgress: (ev: UploadProgressEvent) => void
): Promise<DesktopUploadResponse> {
  const fqbn = normalizeFqbn(fqbnInput);
  const env = buildCliEnv(paths);

  return new Promise((resolve) => {
    const child = spawn(
      paths.cliBin,
      ['upload', '-p', port, '--fqbn', fqbn, '--input-dir', buildDir],
      { env }
    );

    let out = '';
    let errOut = '';

    const handleChunk = (chunk: Buffer, isErr: boolean) => {
      const text = chunk.toString('utf8');
      if (isErr) errOut += text;
      else out += text;

      const pctMatch = text.match(/\((\d+)\s*%\)/);
      if (pctMatch) {
        const rawPct = Number(pctMatch[1]);
        const scaled = Math.min(98, 45 + Math.round(rawPct * 0.53));
        onProgress({
          stage: 'uploading',
          percent: scaled,
          message: `Uploading firmware to ESP32 (${rawPct}%)...`,
        });
      } else if (/connecting/i.test(text)) {
        onProgress({
          stage: 'uploading',
          percent: 42,
          message: 'Connecting to ESP32 bootloader (hold BOOT if it pauses)...',
        });
      }
    };

    child.stdout.on('data', (d: Buffer) => handleChunk(d, false));
    child.stderr.on('data', (d: Buffer) => handleChunk(d, true));

    child.on('close', async (code) => {
      await fs.rm(path.dirname(buildDir), { recursive: true, force: true }).catch(() => {});
      const rawReport = `${out}\n${errOut}`.trim();

      if (code === 0) {
        onProgress({ stage: 'done', percent: 100, message: 'Upload complete!' });
        resolve({
          ok: true,
          stage: 'done',
          message: 'Your program has been uploaded to ESP32.',
          rawReport,
        });
      } else {
        const parsed = explainUploadFailure(rawReport, port);
        onProgress({ stage: 'error', percent: 0, message: parsed.message });
        resolve({
          ok: false,
          stage: 'upload',
          message: parsed.message,
          explanation: parsed.explanation,
          suggestion: parsed.suggestion,
          rawReport,
        });
      }
    });

    child.on('error', async (err) => {
      await fs.rm(path.dirname(buildDir), { recursive: true, force: true }).catch(() => {});
      resolve({
        ok: false,
        stage: 'upload',
        message: err.message,
        explanation: 'Could not launch the ESP32 upload utility.',
        suggestion: 'Reinstall EdTechra ESP32 Studio or check antivirus exclusions.',
        rawReport: err.message,
      });
    });
  });
}

export async function listInstalledLibraries(paths: ToolchainPaths): Promise<string[]> {
  await fs.mkdir(paths.userDir, { recursive: true });
  const env = buildCliEnv(paths);
  const names = new Set<string>([
    'WiFi (Built-in ESP32)',
    'WebServer (Built-in ESP32)',
    'HTTPClient (Built-in ESP32)',
    'Wire (Built-in ESP32)',
    'SPI (Built-in ESP32)',
    'Preferences (Built-in ESP32)',
  ]);

  // Also check bundled curated libraries folder
  if (paths.bundledDataDir) {
    const bundledLibs = path.join(path.dirname(paths.bundledDataDir), 'libraries');
    if (existsSync(bundledLibs)) {
      const entries = await fs.readdir(bundledLibs, { withFileTypes: true }).catch(() => []);
      for (const e of entries) {
        if (e.isDirectory()) names.add(e.name.replace(/_/g, ' '));
      }
    }
  }

  try {
    const { stdout } = await execFileAsync(paths.cliBin, ['lib', 'list', '--format', 'json'], {
      env,
      timeout: 15000,
    });
    const parsed = JSON.parse(stdout) as { installed_libraries?: { library?: { name?: string } }[] };
    for (const item of parsed.installed_libraries || []) {
      if (item.library?.name) names.add(item.library.name);
    }
  } catch {
    // ignore if none installed yet
  }

  return Array.from(names).sort();
}

export async function searchLibraries(paths: ToolchainPaths, query: string): Promise<LibrarySearchItem[]> {
  const clean = query.trim();
  if (!clean || !/^[a-zA-Z0-9 _.-]+$/.test(clean)) return [];

  const env = buildCliEnv(paths);
  const installed = new Set((await listInstalledLibraries(paths)).map((n) => n.toLowerCase()));

  try {
    const { stdout } = await execFileAsync(paths.cliBin, ['lib', 'search', clean, '--format', 'json'], {
      env,
      timeout: 30000,
    });
    const parsed = JSON.parse(stdout) as {
      libraries?: { name: string; latest?: { version?: string; author?: string; sentence?: string } }[];
    };
    return (parsed.libraries || []).slice(0, 20).map((lib) => ({
      name: lib.name,
      latestVersion: lib.latest?.version || 'latest',
      author: lib.latest?.author || 'Arduino Community',
      sentence: lib.latest?.sentence || '',
      installed: installed.has(lib.name.toLowerCase()),
    }));
  } catch {
    return [];
  }
}

export async function installLibrary(paths: ToolchainPaths, name: string): Promise<{ ok: boolean; message: string }> {
  const clean = name.trim();
  if (!clean || !/^[a-zA-Z0-9 _.-]+$/.test(clean)) {
    return { ok: false, message: 'Invalid library name.' };
  }
  await fs.mkdir(paths.userDir, { recursive: true });
  const env = buildCliEnv(paths);
  try {
    await execFileAsync(paths.cliBin, ['lib', 'install', clean], {
      env,
      timeout: 90000,
    });
    return { ok: true, message: `Installed "${clean}" successfully.` };
  } catch (err: unknown) {
    const e = err as { stderr?: string; message?: string };
    return { ok: false, message: e.stderr || e.message || `Failed to install "${clean}".` };
  }
}
