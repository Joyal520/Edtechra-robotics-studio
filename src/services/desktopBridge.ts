export const DESKTOP_BRIDGE_URL = 'http://127.0.0.1:41935';
export const DESKTOP_INSTALLER_URL =
  'https://github.com/Joyal520/Edtechra-robotics-studio/releases/latest/download/EdTechra-ESP32-Studio-Setup.exe';
export const DESKTOP_RELEASES_URL =
  'https://github.com/Joyal520/Edtechra-robotics-studio/releases';

export interface DesktopTransferPayload {
  name: string;
  code: string;
  instructions?: string;
}

export async function openInDesktopStudio(
  payload: DesktopTransferPayload
): Promise<{ ok: boolean; method: 'bridge' | 'protocol' | 'unavailable' }> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1400);
    const res = await fetch(`${DESKTOP_BRIDGE_URL}/open-project`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      return { ok: true, method: 'bridge' };
    }
  } catch {
    // Desktop bridge not running locally — try custom protocol fallback
  }

  try {
    const params = new URLSearchParams({
      name: payload.name,
      code: payload.code,
      ...(payload.instructions ? { instructions: payload.instructions } : {}),
    });
    const url = `edtechra-studio://open?${params.toString()}`;
    if (url.length <= 7500) {
      window.location.href = url;
      return { ok: true, method: 'protocol' };
    }
  } catch {
    // ignore protocol errors
  }

  return { ok: false, method: 'unavailable' };
}

export function downloadInoFallback(name: string, code: string): void {
  const safeName = (name || 'esp32_project').replace(/[^a-zA-Z0-9_-]+/g, '_');
  const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${safeName}.ino`;
  a.click();
  URL.revokeObjectURL(url);
}
