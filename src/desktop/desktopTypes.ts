export interface SerialPortCandidate {
  path: string;
  friendlyName: string;
  manufacturer?: string;
  vendorId?: string;
  productId?: string;
  isLikelyESP32: boolean;
  chipHint: string;
}

export interface DesktopProject {
  id: string;
  name: string;
  fileName: string;
  code: string;
  boardFqbn: string;
  source: 'local' | 'example' | 'web';
  instructions?: string;
  updatedAt: string;
}

export interface CompileErrorDetail {
  file: string;
  line: number | null;
  column: number | null;
  message: string;
  explanation: string;
  suggestion: string;
  missingHeader?: string;
  suggestedLibrary?: string;
}

export interface DesktopCompileResponse {
  ok: boolean;
  stdout: string;
  stderr: string;
  sketchPath?: string;
  durationMs: number;
  errorSummary?: string;
  errorDetail?: CompileErrorDetail;
  rawReport: string;
}

export interface DesktopUploadResponse {
  ok: boolean;
  stage: 'compile' | 'upload' | 'done';
  message: string;
  explanation?: string;
  suggestion?: string;
  compileResult?: DesktopCompileResponse;
  rawReport: string;
}

export interface LibrarySearchItem {
  name: string;
  latestVersion: string;
  author: string;
  sentence: string;
  installed: boolean;
}

export interface ToolchainStatus {
  ready: boolean;
  cliVersion: string | null;
  esp32CoreInstalled: boolean;
  esp32CoreVersion: string | null;
  offlineMode: boolean;
  dataDir: string;
  userProjectsDir: string;
}

export interface UploadProgressEvent {
  stage: 'saving' | 'compiling' | 'releasing-port' | 'uploading' | 'done' | 'error';
  percent: number;
  message: string;
}

export interface DesktopUpdateStatus {
  state: 'checking' | 'available' | 'downloading' | 'downloaded' | 'up-to-date' | 'error';
  version?: string;
  percent?: number;
  message?: string;
}

export interface DesktopBridgeAPI {
  isDesktop: true;
  getAppVersion: () => Promise<string>;
  getToolchainStatus: () => Promise<ToolchainStatus>;
  listSerialPorts: () => Promise<SerialPortCandidate[]>;
  verifyCode: (payload: { code: string; fqbn: string; projectName?: string }) => Promise<DesktopCompileResponse>;
  uploadToESP32: (payload: {
    code: string;
    fqbn: string;
    port: string;
    projectName?: string;
    reopenMonitor?: boolean;
    monitorBaud?: number;
  }) => Promise<DesktopUploadResponse>;
  // Serial Monitor
  startSerialMonitor: (payload: { port: string; baudRate: number }) => Promise<{ ok: boolean; error?: string }>;
  stopSerialMonitor: () => Promise<{ ok: boolean }>;
  sendSerialData: (data: string) => Promise<{ ok: boolean; error?: string }>;
  // Projects
  listProjects: () => Promise<DesktopProject[]>;
  saveProject: (project: {
    id?: string;
    name: string;
    code: string;
    boardFqbn?: string;
    instructions?: string;
  }) => Promise<DesktopProject>;
  deleteProject: (id: string) => Promise<{ ok: boolean }>;
  importInoFile: () => Promise<{ canceled: boolean; name?: string; code?: string }>;
  exportInoFile: (payload: { name: string; code: string }) => Promise<{ canceled: boolean; filePath?: string }>;
  // Libraries
  listInstalledLibraries: () => Promise<string[]>;
  searchLibraries: (query: string) => Promise<LibrarySearchItem[]>;
  installLibrary: (name: string) => Promise<{ ok: boolean; message: string }>;
  // Auto-Updates
  checkForUpdates: () => Promise<{ ok: boolean }>;
  installUpdateNow: () => Promise<void>;
  // Events
  onUploadProgress: (cb: (ev: UploadProgressEvent) => void) => () => void;
  onSerialData: (cb: (chunk: string) => void) => () => void;
  onSerialStatus: (cb: (status: { connected: boolean; port?: string; reason?: string }) => void) => () => void;
  onPortsChanged: (cb: (ports: SerialPortCandidate[]) => void) => () => void;
  onOpenExternalProject: (cb: (project: DesktopProject) => void) => () => void;
  onUpdateStatus: (cb: (status: DesktopUpdateStatus) => void) => () => void;
}

declare global {
  interface Window {
    edtechraDesktop?: DesktopBridgeAPI;
  }
}
