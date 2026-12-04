import { contextBridge, ipcRenderer } from 'electron';

function subscribe<T>(channel: string, cb: (payload: T) => void): () => void {
  const listener = (_event: Electron.IpcRendererEvent, data: T) => cb(data);
  ipcRenderer.on(channel, listener);
  return () => ipcRenderer.removeListener(channel, listener);
}

contextBridge.exposeInMainWorld('edtechraDesktop', {
  isDesktop: true,
  getAppVersion: () => ipcRenderer.invoke('desktop:get-version'),
  getToolchainStatus: () => ipcRenderer.invoke('desktop:get-toolchain-status'),
  listSerialPorts: () => ipcRenderer.invoke('desktop:list-ports'),
  verifyCode: (payload: { code: string; fqbn: string; projectName?: string }) =>
    ipcRenderer.invoke('desktop:verify', payload),
  uploadToESP32: (payload: {
    code: string;
    fqbn: string;
    port: string;
    projectName?: string;
    reopenMonitor?: boolean;
    monitorBaud?: number;
  }) => ipcRenderer.invoke('desktop:upload', payload),
  startSerialMonitor: (payload: { port: string; baudRate: number }) =>
    ipcRenderer.invoke('desktop:serial-start', payload),
  stopSerialMonitor: () => ipcRenderer.invoke('desktop:serial-stop'),
  sendSerialData: (data: string) => ipcRenderer.invoke('desktop:serial-send', data),
  listProjects: () => ipcRenderer.invoke('desktop:projects-list'),
  saveProject: (payload: {
    id?: string;
    name: string;
    code: string;
    boardFqbn?: string;
    instructions?: string;
  }) => ipcRenderer.invoke('desktop:projects-save', payload),
  deleteProject: (id: string) => ipcRenderer.invoke('desktop:projects-delete', id),
  importInoFile: () => ipcRenderer.invoke('desktop:import-ino'),
  exportInoFile: (payload: { name: string; code: string }) =>
    ipcRenderer.invoke('desktop:export-ino', payload),
  listInstalledLibraries: () => ipcRenderer.invoke('desktop:libs-installed'),
  searchLibraries: (query: string) => ipcRenderer.invoke('desktop:libs-search', query),
  installLibrary: (name: string) => ipcRenderer.invoke('desktop:libs-install', name),
  checkForUpdates: () => ipcRenderer.invoke('desktop:check-updates'),
  installUpdateNow: () => ipcRenderer.invoke('desktop:install-update'),
  onUploadProgress: (cb: (ev: unknown) => void) => subscribe('desktop:upload-progress', cb),
  onSerialData: (cb: (chunk: string) => void) => subscribe('desktop:serial-data', cb),
  onSerialStatus: (cb: (status: unknown) => void) => subscribe('desktop:serial-status', cb),
  onPortsChanged: (cb: (ports: unknown) => void) => subscribe('desktop:ports-changed', cb),
  onOpenExternalProject: (cb: (project: unknown) => void) => subscribe('desktop:open-external-project', cb),
  onUpdateStatus: (cb: (status: unknown) => void) => subscribe('desktop:update-status', cb),
});
