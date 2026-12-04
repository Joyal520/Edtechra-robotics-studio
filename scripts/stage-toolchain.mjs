import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'resources', 'toolchain');
const OUT_DATA = path.join(OUT, 'data');
const OUT_PACKAGES = path.join(OUT_DATA, 'packages');
const OUT_LIBS_ROOT = path.join(OUT, 'user');
const OUT_LIBS = path.join(OUT, 'libraries');

const CLI_SRC = path.join(ROOT, 'tools', 'arduino-cli', 'arduino-cli.exe');
const CLI_DEST = path.join(OUT, 'arduino-cli.exe');
const ARDUINO15 = path.join(process.env.LOCALAPPDATA || '', 'Arduino15');

if (!existsSync(CLI_SRC)) {
  throw new Error(`Missing ${CLI_SRC}`);
}
if (!existsSync(path.join(ARDUINO15, 'packages', 'esp32'))) {
  throw new Error(`Missing ESP32 core in ${ARDUINO15}\\packages\\esp32`);
}

console.log('Staging offline ESP32 toolchain in resources/toolchain...');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT_PACKAGES, { recursive: true });
mkdirSync(OUT_LIBS_ROOT, { recursive: true });

cpSync(CLI_SRC, CLI_DEST);

// Copy builtin tools (ctags, serial-discovery, mdns-discovery, dfu-util)
if (existsSync(path.join(ARDUINO15, 'packages', 'builtin'))) {
  cpSync(path.join(ARDUINO15, 'packages', 'builtin'), path.join(OUT_PACKAGES, 'builtin'), { recursive: true });
}

// Copy esp32 core & compiler tools, excluding heavy debuggers (gdb/openocd) & experimental p4/c5/c6/h2 libs
const SKIP_TOOLS = new Set([
  'openocd-esp32',
  'riscv32-esp-elf-gdb',
  'xtensa-esp-elf-gdb',
  'esp-rv32',
  's3-gcc',
  'esp32c3-libs',
  'esp32s2-libs',
  'esp32s3-libs',
  'esp32p4-libs',
  'esp32p4_es-libs',
  'esp32c5-libs',
  'esp32c6-libs',
  'esp32h2-libs',
]);

cpSync(path.join(ARDUINO15, 'packages', 'esp32', 'hardware'), path.join(OUT_PACKAGES, 'esp32', 'hardware'), {
  recursive: true,
});

const toolsSrc = path.join(ARDUINO15, 'packages', 'esp32', 'tools');
const toolsDest = path.join(OUT_PACKAGES, 'esp32', 'tools');
mkdirSync(toolsDest, { recursive: true });

for (const entry of execFileSync('cmd', ['/c', 'dir', '/b', toolsSrc], { encoding: 'utf8' })
  .split(/\r?\n/)
  .map((s) => s.trim())
  .filter(Boolean)) {
  if (SKIP_TOOLS.has(entry)) {
    console.log(`  Skipping heavy/unused tool: ${entry}`);
    continue;
  }
  cpSync(path.join(toolsSrc, entry), path.join(toolsDest, entry), { recursive: true });
}

// Install curated beginner ESP32 libraries into OUT_LIBS
const CURATED_LIBS = [
  'ArduinoJson',
  'Adafruit GFX Library',
  'Adafruit SSD1306',
  'DHT sensor library',
  'ESP32Servo',
];

const env = {
  ...process.env,
  ARDUINO_DIRECTORIES_DATA: OUT_DATA,
  ARDUINO_DIRECTORIES_USER: OUT_LIBS_ROOT,
  ARDUINO_DIRECTORIES_DOWNLOADS: path.join(os.tmpdir(), 'edtechra-stage-dl'),
};

console.log('Installing curated offline ESP32 libraries...');
for (const lib of CURATED_LIBS) {
  try {
    console.log(`  Installing ${lib}...`);
    execFileSync(CLI_DEST, ['lib', 'install', lib], { env, stdio: 'inherit', timeout: 90000 });
  } catch (err) {
    console.warn(`  Warning: could not install ${lib} right now:`, err instanceof Error ? err.message : err);
  }
}

if (existsSync(path.join(OUT_LIBS_ROOT, 'libraries'))) {
  cpSync(path.join(OUT_LIBS_ROOT, 'libraries'), OUT_LIBS, { recursive: true });
}
rmSync(OUT_LIBS_ROOT, { recursive: true, force: true });

if (!process.argv.includes('--skip-smoke')) {
  // Smoke-test offline compilation using ONLY the staged resources/toolchain
  const smokeDir = path.join(os.tmpdir(), 'edtechra-offline-smoke');
  const smokeBuild = path.join(smokeDir, 'build');
  rmSync(smokeDir, { recursive: true, force: true });
  mkdirSync(smokeDir, { recursive: true });
  mkdirSync(smokeBuild, { recursive: true });
  writeFileSync(
    path.join(smokeDir, 'edtechra-offline-smoke.ino'),
    `void setup() { pinMode(2, OUTPUT); }\nvoid loop() { digitalWrite(2, HIGH); delay(500); digitalWrite(2, LOW); delay(500); }\n`,
    'utf8'
  );

  console.log('Running offline Blink compile verification...');
  execFileSync(
    CLI_DEST,
    [
      'compile',
      '--fqbn',
      'esp32:esp32:esp32:FlashMode=dio,FlashFreq=40',
      '--build-path',
      smokeBuild,
      smokeDir,
    ],
    {
      env: {
        ...process.env,
        ARDUINO_DIRECTORIES_DATA: OUT_DATA,
        ARDUINO_DIRECTORIES_USER: path.join(os.tmpdir(), 'edtechra-empty-user'),
        ARDUINO_DIRECTORIES_DOWNLOADS: path.join(os.tmpdir(), 'edtechra-empty-dl'),
      },
      stdio: 'inherit',
      timeout: 360000,
    }
  );
  rmSync(smokeDir, { recursive: true, force: true });
}
console.log('Offline ESP32 toolchain staged and verified successfully!');
