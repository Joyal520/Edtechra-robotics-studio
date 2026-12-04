import { app, BrowserWindow, dialog, ipcMain, Menu } from 'electron';
import electronUpdater from 'electron-updater';
import { existsSync, promises as fs } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { SerialPort } from 'serialport';
import type {
  DesktopProject,
  DesktopUpdateStatus,
  SerialPortCandidate,
  UploadProgressEvent,
} from '../src/desktop/desktopTypes';

const { autoUpdater } = electronUpdater;
import {
  compileSketch,
  getToolchainStatus,
  installLibrary,
  listInstalledLibraries,
  resolveToolchainPaths,
  searchLibraries,
  uploadCompiledSketch,
  type ToolchainPaths,
} from './toolchain';

const BRIDGE_PORT = 41935;
const ALLOWED_BRIDGE_ORIGINS = new Set([
  'https://joyal520.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
]);

const ESP32_USB_VIDS = new Set(['10C4', '1A86', '0403', '303A']);

let mainWindow: BrowserWindow | null = null;
let toolchainPaths: ToolchainPaths;
let activeMonitorPort: SerialPort | null = null;
let uploadLock = false;
let lastPortsSignature = '';
let pendingExternalProject: DesktopProject | null = null;
let bridgeServer: http.Server | null = null;

// Single-instance lock so protocol links & bridge focus the existing window
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
}

function sendToRenderer(channel: string, payload: unknown): void {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send(channel, payload);
  }
}

async function listSerialPortCandidates(): Promise<SerialPortCandidate[]> {
  const ports = await SerialPort.list();
  return ports
    .map((p) => {
      const vid = (p.vendorId || '').toUpperCase();
      const pid = (p.productId || '').toUpperCase();
      const friendly = (p as { friendlyName?: string }).friendlyName || p.manufacturer || p.path;
      const isLikelyESP32 =
        ESP32_USB_VIDS.has(vid) || /cp210|ch340|ch9102|silicon labs|espressif|uart|usb serial/i.test(friendly);

      let chipHint = 'USB Serial Device';
      if (vid === '10C4' || /cp210/i.test(friendly)) chipHint = 'Silicon Labs CP210x (ESP32 DevKit)';
      else if (vid === '1A86' || /ch340|ch9102/i.test(friendly)) chipHint = 'WCH CH340/CH9102 (ESP32)';
      else if (vid === '303A') chipHint = 'Espressif Native USB';
      else if (vid === '0403') chipHint = 'FTDI USB-UART';

      return {
        path: p.path,
        friendlyName: friendly,
        manufacturer: p.manufacturer,
        vendorId: vid || undefined,
        productId: pid || undefined,
        isLikelyESP32,
        chipHint,
      };
    })
    .sort((a, b) => Number(b.isLikelyESP32) - Number(a.isLikelyESP32) || a.path.localeCompare(b.path));
}

async function stopSerialMonitorInternal(): Promise<void> {
  if (!activeMonitorPort) return;
  const portRef = activeMonitorPort;
  activeMonitorPort = null;
  await new Promise<void>((resolve) => {
    if (!portRef.isOpen) {
      resolve();
      return;
    }
    portRef.close(() => resolve());
  });
  sendToRenderer('desktop:serial-status', { connected: false, reason: 'Monitor stopped' });
  await new Promise((r) => setTimeout(r, 250));
}

async function startSerialMonitorInternal(portPath: string, baudRate: number): Promise<{ ok: boolean; error?: string }> {
  if (uploadLock) {
    return { ok: false, error: 'Cannot open Serial Monitor while uploading firmware.' };
  }
  await stopSerialMonitorInternal();

  return new Promise((resolve) => {
    // CRITICAL: hupcl: false prevents Windows SetCommState from asserting DTR=1 (which pulls GPIO0 low on ESP32)
    const serial = new SerialPort({
      path: portPath,
      baudRate: baudRate || 115200,
      hupcl: false,
      autoOpen: false,
    });
    serial.on('data', (chunk: Buffer) => {
      sendToRenderer('desktop:serial-data', chunk.toString('utf8'));
    });
    serial.on('close', () => {
      if (activeMonitorPort === serial) {
        activeMonitorPort = null;
        sendToRenderer('desktop:serial-status', { connected: false, port: portPath, reason: 'USB disconnected' });
      }
    });
    serial.on('error', (err) => {
      sendToRenderer('desktop:serial-status', { connected: false, port: portPath, reason: err.message });
    });

    serial.open((err) => {
      if (err) {
        resolve({ ok: false, error: err.message });
        return;
      }
      serial.set({ dtr: false, rts: false }, () => {
        activeMonitorPort = serial;
        sendToRenderer('desktop:serial-status', { connected: true, port: portPath });
        resolve({ ok: true });
      });
    });
  });
}

/**
 * Pulses RTS (with DTR=false) to guarantee the ESP32 exits ROM download mode and boots the sketch.
 * Also detects if the student is still holding down the physical BOOT button (boot:0x03 / DOWNLOAD_BOOT)
 * and keeps retrying automatically until they release BOOT and SPI_FAST_FLASH_BOOT starts!
 */
async function ensureNormalFlashBoot(
  portPath: string,
  emit: (ev: UploadProgressEvent) => void
): Promise<void> {
  const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

  // Give Windows CP210x / CH340 driver time to release esptool's handle cleanly
  await wait(400);

  const serial = new SerialPort({
    path: portPath,
    baudRate: 115200,
    hupcl: false,
    autoOpen: false,
  });

  const opened = await new Promise<boolean>((resolve) => {
    serial.open((err) => resolve(!err));
  });
  if (!opened) return;

  let bootBuffer = '';
  serial.on('data', (chunk: Buffer) => {
    bootBuffer += chunk.toString('utf8');
  });
  serial.on('error', () => {
    // ignore transient port errors during reset
  });

  const setLines = (opts: { dtr: boolean; rts: boolean }) =>
    new Promise<void>((resolve) => serial.set(opts, () => resolve()));

  try {
    for (let attempt = 0; attempt < 12; attempt++) {
      bootBuffer = '';
      await setLines({ dtr: false, rts: true });
      await wait(140);
      await setLines({ dtr: false, rts: false });
      await wait(380);

      const inDownloadBoot = /DOWNLOAD_BOOT|waiting for download|boot:0x0?3\b/i.test(bootBuffer);
      if (!inDownloadBoot) {
        break;
      }

      emit({
        stage: 'uploading',
        percent: 95,
        message: 'Almost done! Release the BOOT button on your ESP32 now so your program can start...',
      });
      await wait(700);
    }
  } finally {
    await setLines({ dtr: false, rts: false }).catch(() => {});
    await new Promise<void>((resolve) => {
      if (!serial.isOpen) return resolve();
      serial.close(() => resolve());
    });
    await wait(300);
  }
}

function sanitizeProjectId(id: string): string {
  return id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64) || `proj_${Date.now()}`;
}

async function listUserProjects(): Promise<DesktopProject[]> {
  await fs.mkdir(toolchainPaths.projectsDir, { recursive: true });
  const entries = await fs.readdir(toolchainPaths.projectsDir, { withFileTypes: true });
  const projects: DesktopProject[] = [];

  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.json')) continue;
    try {
      const raw = await fs.readFile(path.join(toolchainPaths.projectsDir, entry.name), 'utf8');
      const parsed = JSON.parse(raw) as DesktopProject;
      if (parsed && typeof parsed.code === 'string' && typeof parsed.name === 'string') {
        projects.push(parsed);
      }
    } catch {
      // skip invalid file
    }
  }
  return projects.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

async function saveUserProject(input: {
  id?: string;
  name: string;
  code: string;
  boardFqbn?: string;
  instructions?: string;
  source?: 'local' | 'example' | 'web';
}): Promise<DesktopProject> {
  await fs.mkdir(toolchainPaths.projectsDir, { recursive: true });
  const cleanName = (input.name || 'Untitled ESP32 Sketch').trim().slice(0, 80);
  const id = sanitizeProjectId(input.id || `${cleanName.toLowerCase().replace(/\s+/g, '_')}_${Date.now()}`);
  const fileName = `${cleanName.replace(/[^a-zA-Z0-9_-]+/g, '_') || 'sketch'}.ino`;

  const project: DesktopProject = {
    id,
    name: cleanName,
    fileName,
    code: input.code,
    boardFqbn: input.boardFqbn || 'esp32:esp32:esp32:FlashMode=dio,FlashFreq=40',
    source: input.source || 'local',
    instructions: input.instructions,
    updatedAt: new Date().toISOString(),
  };

  await fs.writeFile(path.join(toolchainPaths.projectsDir, `${id}.json`), JSON.stringify(project, null, 2), 'utf8');
  return project;
}

function deliverExternalProject(project: DesktopProject): void {
  if (mainWindow && !mainWindow.isDestroyed()) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
    sendToRenderer('desktop:open-external-project', project);
  } else {
    pendingExternalProject = project;
  }
}

function handleProtocolUrl(rawUrl: string): void {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'edtechra-studio:') return;
    const name = parsed.searchParams.get('name') || 'Robotics Studio Project';
    const code = parsed.searchParams.get('code') || '';
    const instructions = parsed.searchParams.get('instructions') || undefined;
    if (!code.trim()) return;
    deliverExternalProject({
      id: `web_${Date.now()}`,
      name,
      fileName: `${name.replace(/[^a-zA-Z0-9_-]+/g, '_')}.ino`,
      code,
      boardFqbn: 'esp32:esp32:esp32:FlashMode=dio,FlashFreq=40',
      source: 'web',
      instructions,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    // ignore malformed URL
  }
}

function startLocalBridge(): void {
  bridgeServer = http.createServer((req, res) => {
    const origin = req.headers.origin || '';
    const allowed = !origin || ALLOWED_BRIDGE_ORIGINS.has(origin);

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Private-Network': 'true',
    };
    if (origin && allowed) {
      headers['Access-Control-Allow-Origin'] = origin;
    }

    if (req.method === 'OPTIONS') {
      res.writeHead(allowed ? 204 : 403, headers);
      res.end();
      return;
    }

    if (!allowed) {
      res.writeHead(403, headers);
      res.end(JSON.stringify({ ok: false, error: 'Origin not allowed' }));
      return;
    }

    if (req.method === 'GET' && req.url === '/health') {
      res.writeHead(200, headers);
      res.end(JSON.stringify({ ok: true, app: 'EdTechra ESP32 Studio', version: app.getVersion() }));
      return;
    }

    if (req.method === 'POST' && req.url === '/open-project') {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk;
        if (body.length > 512 * 1024) req.destroy();
      });
      req.on('end', () => {
        try {
          const payload = JSON.parse(body) as { name?: string; code?: string; instructions?: string };
          if (typeof payload.code !== 'string' || !payload.code.trim()) {
            res.writeHead(400, headers);
            res.end(JSON.stringify({ ok: false, error: 'Missing project source code.' }));
            return;
          }
          const name = typeof payload.name === 'string' && payload.name.trim() ? payload.name.trim().slice(0, 80) : 'Robotics Studio Project';
          deliverExternalProject({
            id: `web_${Date.now()}`,
            name,
            fileName: `${name.replace(/[^a-zA-Z0-9_-]+/g, '_')}.ino`,
            code: payload.code,
            boardFqbn: 'esp32:esp32:esp32:FlashMode=dio,FlashFreq=40',
            source: 'web',
            instructions: typeof payload.instructions === 'string' ? payload.instructions.slice(0, 4000) : undefined,
            updatedAt: new Date().toISOString(),
          });
          res.writeHead(200, headers);
          res.end(JSON.stringify({ ok: true }));
        } catch {
          res.writeHead(400, headers);
          res.end(JSON.stringify({ ok: false, error: 'Invalid JSON payload.' }));
        }
      });
      return;
    }

    res.writeHead(404, headers);
    res.end(JSON.stringify({ ok: false, error: 'Not found' }));
  });

  bridgeServer.on('error', () => {
    // Port already bound by another instance
  });
  bridgeServer.listen(BRIDGE_PORT, '127.0.0.1');
}

function createWindow(): void {
  const preloadPath = path.join(__dirname, 'preload.cjs');
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 860,
    minWidth: 1024,
    minHeight: 680,
    title: 'EdTechra ESP32 Studio',
    backgroundColor: '#F8FAFC',
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  Menu.setApplicationMenu(null);

  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) {
    mainWindow.loadURL(`${devUrl}?desktop=1`);
  } else {
    const indexHtml = path.join(__dirname, '..', 'dist', 'index.html');
    mainWindow.loadFile(indexHtml, { query: { desktop: '1' } });
  }

  mainWindow.webContents.on('did-finish-load', () => {
    if (pendingExternalProject) {
      sendToRenderer('desktop:open-external-project', pendingExternalProject);
      pendingExternalProject = null;
    }
  });
}

function registerIpcHandlers(): void {
  ipcMain.handle('desktop:get-version', () => app.getVersion());
  ipcMain.handle('desktop:get-toolchain-status', () => getToolchainStatus(toolchainPaths));
  ipcMain.handle('desktop:list-ports', () => listSerialPortCandidates());

  ipcMain.handle('desktop:verify', async (_e, payload: { code: string; fqbn: string; projectName?: string }) => {
    const res = await compileSketch(toolchainPaths, payload.code, payload.fqbn, payload.projectName);
    if (res.buildDir) {
      await fs.rm(res.buildDir, { recursive: true, force: true }).catch(() => {});
    }
    return res;
  });

  ipcMain.handle(
    'desktop:upload',
    async (
      _e,
      payload: {
        code: string;
        fqbn: string;
        port: string;
        projectName?: string;
        reopenMonitor?: boolean;
        monitorBaud?: number;
      }
    ) => {
      if (uploadLock) {
        return {
          ok: false,
          stage: 'upload',
          message: 'Another upload is already in progress.',
          rawReport: 'Upload lock active.',
        };
      }
      if (!payload.port) {
        return {
          ok: false,
          stage: 'upload',
          message: 'No ESP32 USB port detected.',
          explanation: 'Connect your ESP32 board using a data USB cable and click Connect ESP32.',
          suggestion: 'If your board does not appear, install the CP210x or CH340 USB driver.',
          rawReport: 'No port selected.',
        };
      }

      uploadLock = true;
      const emit = (ev: UploadProgressEvent) => sendToRenderer('desktop:upload-progress', ev);

      try {
        emit({ stage: 'compiling', percent: 18, message: 'Compiling Arduino sketch locally...' });
        const compileRes = await compileSketch(toolchainPaths, payload.code, payload.fqbn, payload.projectName);
        if (!compileRes.ok || !compileRes.buildDir) {
          emit({ stage: 'error', percent: 0, message: compileRes.errorSummary || 'Compilation failed.' });
          return {
            ok: false,
            stage: 'compile',
            message: compileRes.errorSummary || 'Compilation failed.',
            compileResult: compileRes,
            rawReport: compileRes.rawReport,
          };
        }

        const wasMonitoring = activeMonitorPort !== null;
        if (wasMonitoring) {
          emit({ stage: 'releasing-port', percent: 36, message: 'Releasing Serial Monitor for upload...' });
          await stopSerialMonitorInternal();
        }

        emit({ stage: 'uploading', percent: 40, message: `Uploading firmware to ${payload.port}...` });
        const uploadRes = await uploadCompiledSketch(toolchainPaths, compileRes.buildDir, payload.fqbn, payload.port, emit);

        if (uploadRes.ok) {
          emit({ stage: 'uploading', percent: 94, message: 'Resetting ESP32 and starting your program...' });
          await ensureNormalFlashBoot(payload.port, emit);
          emit({ stage: 'done', percent: 100, message: 'Upload complete — program running on ESP32!' });

          if (wasMonitoring && payload.reopenMonitor !== false) {
            await startSerialMonitorInternal(payload.port, payload.monitorBaud || 115200);
          }
        }

        return uploadRes;
      } finally {
        uploadLock = false;
      }
    }
  );

  ipcMain.handle('desktop:serial-start', (_e, payload: { port: string; baudRate: number }) =>
    startSerialMonitorInternal(payload.port, payload.baudRate)
  );
  ipcMain.handle('desktop:serial-stop', () => stopSerialMonitorInternal().then(() => ({ ok: true })));
  ipcMain.handle('desktop:serial-send', (_e, data: string) => {
    if (!activeMonitorPort || !activeMonitorPort.isOpen) {
      return { ok: false, error: 'Serial Monitor is not connected.' };
    }
    activeMonitorPort.write(`${data}\n`);
    return { ok: true };
  });

  ipcMain.handle('desktop:projects-list', () => listUserProjects());
  ipcMain.handle('desktop:projects-save', (_e, payload) => saveUserProject(payload));
  ipcMain.handle('desktop:projects-delete', async (_e, id: string) => {
    const file = path.join(toolchainPaths.projectsDir, `${sanitizeProjectId(id)}.json`);
    if (existsSync(file)) await fs.unlink(file);
    return { ok: true };
  });

  ipcMain.handle('desktop:import-ino', async () => {
    if (!mainWindow) return { canceled: true };
    const result = await dialog.showOpenDialog(mainWindow, {
      title: 'Open Arduino Sketch (.ino)',
      filters: [{ name: 'Arduino Sketch', extensions: ['ino', 'cpp', 'txt'] }],
      properties: ['openFile'],
    });
    if (result.canceled || !result.filePaths[0]) return { canceled: true };
    const filePath = result.filePaths[0];
    const code = await fs.readFile(filePath, 'utf8');
    return { canceled: false, name: path.basename(filePath, path.extname(filePath)), code };
  });

  ipcMain.handle('desktop:export-ino', async (_e, payload: { name: string; code: string }) => {
    if (!mainWindow) return { canceled: true };
    const base = (payload.name || 'sketch').replace(/[^a-zA-Z0-9_-]+/g, '_');
    const result = await dialog.showSaveDialog(mainWindow, {
      title: 'Save Arduino Sketch',
      defaultPath: `${base}.ino`,
      filters: [{ name: 'Arduino Sketch', extensions: ['ino'] }],
    });
    if (result.canceled || !result.filePath) return { canceled: true };
    await fs.writeFile(result.filePath, payload.code, 'utf8');
    return { canceled: false, filePath: result.filePath };
  });

  ipcMain.handle('desktop:libs-installed', () => listInstalledLibraries(toolchainPaths));
  ipcMain.handle('desktop:libs-search', (_e, query: string) => searchLibraries(toolchainPaths, query));
  ipcMain.handle('desktop:libs-install', (_e, name: string) => installLibrary(toolchainPaths, name));

  ipcMain.handle('desktop:check-updates', async () => {
    if (!app.isPackaged) return { ok: false };
    try {
      await autoUpdater.checkForUpdates();
      return { ok: true };
    } catch {
      return { ok: false };
    }
  });

  ipcMain.handle('desktop:install-update', () => {
    setImmediate(() => {
      stopSerialMonitorInternal().finally(() => {
        bridgeServer?.close();
        autoUpdater.quitAndInstall(false, true);
      });
    });
  });
}

function setupAutoUpdater(): void {
  if (!app.isPackaged) return;

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  const emitUpdate = (status: DesktopUpdateStatus) => sendToRenderer('desktop:update-status', status);

  autoUpdater.on('checking-for-update', () => {
    emitUpdate({ state: 'checking' });
  });

  autoUpdater.on('update-available', (info) => {
    emitUpdate({
      state: 'available',
      version: info.version,
      message: `Downloading update v${info.version}...`,
    });
  });

  autoUpdater.on('download-progress', (prog) => {
    emitUpdate({
      state: 'downloading',
      percent: Math.round(prog.percent),
      message: `Downloading update (${Math.round(prog.percent)}%)...`,
    });
  });

  autoUpdater.on('update-downloaded', (info) => {
    emitUpdate({
      state: 'downloaded',
      version: info.version,
      percent: 100,
      message: `Update v${info.version} ready — click to restart & apply`,
    });
  });

  autoUpdater.on('update-not-available', () => {
    emitUpdate({ state: 'up-to-date' });
  });

  autoUpdater.on('error', () => {
    // Silently ignore when offline so offline mode works without popups
    emitUpdate({ state: 'error' });
  });

  // Check shortly after startup and every 20 minutes while open
  setTimeout(() => {
    autoUpdater.checkForUpdates().catch(() => {});
  }, 4000);

  setInterval(() => {
    autoUpdater.checkForUpdates().catch(() => {});
  }, 20 * 60 * 1000);
}

app.on('second-instance', (_event, argv) => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  }
  const urlArg = argv.find((a) => a.startsWith('edtechra-studio://'));
  if (urlArg) handleProtocolUrl(urlArg);
});

app.on('open-url', (event, url) => {
  event.preventDefault();
  handleProtocolUrl(url);
});

app.whenReady().then(() => {
  toolchainPaths = resolveToolchainPaths(
    app.getAppPath(),
    process.resourcesPath,
    app.getPath('userData'),
    app.isPackaged
  );

  app.setAsDefaultProtocolClient('edtechra-studio');
  registerIpcHandlers();
  startLocalBridge();
  createWindow();
  setupAutoUpdater();

  const initialUrl = process.argv.find((a) => a.startsWith('edtechra-studio://'));
  if (initialUrl) handleProtocolUrl(initialUrl);

  setInterval(async () => {
    try {
      const ports = await listSerialPortCandidates();
      const sig = ports.map((p) => `${p.path}:${p.vendorId || ''}`).join('|');
      if (sig !== lastPortsSignature) {
        lastPortsSignature = sig;
        sendToRenderer('desktop:ports-changed', ports);
      }
    } catch {
      // ignore polling error
    }
  }, 2000);
});

app.on('window-all-closed', () => {
  stopSerialMonitorInternal().finally(() => {
    bridgeServer?.close();
    if (process.platform !== 'darwin') app.quit();
  });
});
