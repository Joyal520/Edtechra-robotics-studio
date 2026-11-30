import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  HelpCircle,
  Loader2,
  Plug,
  Unplug,
  Upload,
  XCircle,
} from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import {
  esp32Service,
  type FirmwareEntry,
  type UploadStage,
} from '../services/esp32Service';

interface BeginnerFirmwareUploaderProps {
  level?: number;
  firmwareIds?: string[];
  showAllProjects?: boolean;
  title?: string;
  onUploadSuccess?: (firmwareId: string) => void;
}

export const BeginnerFirmwareUploader: React.FC<BeginnerFirmwareUploaderProps> = ({
  level,
  firmwareIds = [],
  showAllProjects = false,
  title = 'Upload Precompiled Firmware to ESP32',
  onUploadSuccess,
}) => {
  const { device, hwConnecting, hwError, connectESP32, disconnectESP32, markUploaded } = useStudio();
  const [entries, setEntries] = useState<FirmwareEntry[]>([]);
  const [selectedId, setSelectedId] = useState<string>(firmwareIds[0] || '');
  const [manifestError, setManifestError] = useState<string | null>(null);
  const [stage, setStage] = useState<UploadStage>('idle');
  const [detail, setDetail] = useState('');
  const [progressPct, setProgressPct] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadedIds, setUploadedIds] = useState<string[]>([]);

  useEffect(() => {
    esp32Service
      .fetchFirmwareManifest()
      .then((m) => {
        const matched = showAllProjects
          ? m.firmware
          : m.firmware.filter((f) => firmwareIds.includes(f.id) || (level !== undefined && f.level === level));
        setEntries(matched);
        if (matched.length > 0 && !matched.some((f) => f.id === selectedId)) {
          setSelectedId(matched[0].id);
        }
      })
      .catch((err) => {
        setManifestError(err instanceof Error ? err.message : 'Failed to load firmware manifest.');
      });
  }, [level, firmwareIds, showAllProjects, selectedId]);

  const selectedEntry = entries.find((e) => e.id === selectedId) || entries[0];
  const isBusy =
    hwConnecting ||
    stage === 'checking' ||
    stage === 'preparing' ||
    stage === 'uploading' ||
    stage === 'verifying';

  const webSerialSupported = esp32Service.isWebSerialSupported();

  const handleFlash = async () => {
    if (!selectedEntry) return;
    setUploadError(null);

    // 1-Click UX: If not connected yet, prompt for USB port right here and immediately upload!
    if (!esp32Service.isConnected()) {
      const connected = await connectESP32();
      if (!connected) return;
    }

    setProgressPct(0);
    setStage('checking');
    try {
      await esp32Service.flashPrecompiledFirmware(
        selectedEntry,
        (s, d) => {
          setStage(s);
          setDetail(d);
        },
        (p) => setProgressPct(p)
      );
      markUploaded();
      setUploadedIds((prev) => (prev.includes(selectedEntry.id) ? prev : [...prev, selectedEntry.id]));
      onUploadSuccess?.(selectedEntry.id);
    } catch (err) {
      setStage('error');
      setUploadError(err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <h3 style={{ margin: 0, fontSize: 18 }}>{title}</h3>
        <span className="tag tag-neutral">
          <Cpu size={13} /> ESP32 USB Upload
        </span>
      </div>

      {!webSerialSupported && (
        <div className="check-item err">
          <XCircle size={18} color="#DC2626" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Browser Not Supported:</strong> Please open this page in <strong>Google Chrome</strong> or{' '}
            <strong>Microsoft Edge</strong> on a Windows, Mac, or Linux computer (Firefox, Safari, and mobile browsers do not support USB Serial).
          </div>
        </div>
      )}

      {/* Connection Status Banner */}
      <div className={`status-banner ${device ? 'connected' : 'disconnected'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {device ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
          <div>
            <div>{device ? 'ESP32 Connected' : 'ESP32 Not Connected'}</div>
            <div style={{ fontSize: 12.5, fontWeight: 500 }}>
              {device ? device.portLabel : 'Plug in USB and click Connect ESP32 (or click Upload directly)'}
            </div>
          </div>
        </div>
        <div>
          {!device ? (
            <button
              className="btn btn-primary btn-sm"
              onClick={connectESP32}
              disabled={hwConnecting || !webSerialSupported}
            >
              {hwConnecting ? <Loader2 size={15} /> : <Plug size={15} />}
              {hwConnecting ? 'Connecting...' : 'Connect ESP32'}
            </button>
          ) : (
            <button className="btn btn-secondary btn-sm" onClick={disconnectESP32}>
              <Unplug size={15} /> Disconnect
            </button>
          )}
        </div>
      </div>

      {hwError && (
        <div className="check-item err" style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, flex: 1 }}>
            <XCircle size={18} color="#DC2626" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>{hwError}</div>
          </div>
          {/embedded frame|permissions policy/i.test(hwError) && (
            <a
              href="https://joyal520.github.io/Edtechra-robotics-studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              style={{ textDecoration: 'none' }}
            >
              <ExternalLink size={14} /> Open in New Tab
            </a>
          )}
        </div>
      )}

      {manifestError && (
        <div className="check-item err">
          <XCircle size={18} color="#DC2626" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>{manifestError}</div>
        </div>
      )}

      {/* Firmware Selector */}
      {entries.length > 0 && (
        <div>
          <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 8 }}>
            Choose Firmware to Upload:
          </div>
          {showAllProjects ? (
            <select
              value={selectedEntry?.id || ''}
              onChange={(e) => {
                setSelectedId(e.target.value);
                setUploadError(null);
              }}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 10,
                border: '1.5px solid var(--border-strong)',
                background: '#FFFFFF',
                fontWeight: 600,
              }}
            >
              {entries.map((item) => (
                <option key={item.id} value={item.id}>
                  Level {item.level}: {item.name} — {item.description}
                </option>
              ))}
            </select>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10 }}>
              {entries.map((item) => {
                const active = item.id === selectedEntry?.id;
                const wasFlashed = uploadedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedId(item.id);
                      setUploadError(null);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: 12,
                      borderRadius: 11,
                      border: `2px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                      background: active ? 'var(--primary-light)' : '#FFFFFF',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                      <strong style={{ fontSize: 14, color: active ? 'var(--primary)' : 'var(--text)' }}>
                        {item.name}
                      </strong>
                      {wasFlashed && <CheckCircle2 size={15} color="#16A34A" />}
                    </div>
                    <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>
                      {item.description}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 1-Click Connect & Upload Button (Never greyed out just because disconnected!) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button
          className="btn btn-primary"
          onClick={handleFlash}
          disabled={!selectedEntry || isBusy || !webSerialSupported}
        >
          {isBusy ? <Loader2 size={16} /> : <Upload size={16} />}
          {isBusy
            ? 'Flashing Firmware...'
            : !device
            ? `Connect & Upload ${selectedEntry?.name || 'Firmware'}`
            : `Upload ${selectedEntry?.name || 'Firmware'}`}
        </button>
      </div>

      {/* Upload Progress */}
      {stage !== 'idle' && (
        <div className="card-sm" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="progress-track">
            <div
              className={`progress-fill ${stage === 'done' ? 'success' : ''}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            <span className="muted">{detail}</span>
            <strong>{progressPct}%</strong>
          </div>
          {stage === 'checking' && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 9,
                background: 'var(--warning-bg)',
                border: '1px solid var(--warning-border)',
                color: '#92400E',
                fontSize: 13,
              }}
            >
              <strong>Hold BOOT button now if needed:</strong> Many ESP32 boards require holding the{' '}
              <strong>BOOT</strong> button while syncing. Release BOOT as soon as <strong>Uploading…</strong> appears!
            </div>
          )}
        </div>
      )}

      {stage === 'done' && (
        <div className="check-item ok">
          <CheckCircle2 size={19} color="#16A34A" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Firmware Uploaded Successfully!</strong> Look at your real ESP32 board — your program should be running now.{' '}
            <span className="muted">(If it hasn&apos;t started yet, press the <strong>EN</strong> reset button once on the board.)</span>
          </div>
        </div>
      )}

      {uploadError && (
        <div className="check-item err">
          <XCircle size={19} color="#DC2626" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Upload Error:</strong> {uploadError}
          </div>
        </div>
      )}

      {/* Helpful checklist for new student computers */}
      <details style={{ fontSize: 13 }}>
        <summary style={{ cursor: 'pointer', color: 'var(--muted)', fontWeight: 600 }}>
          <HelpCircle size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          Not working on a new computer? Quick 4-point check
        </summary>
        <ul className="checklist" style={{ marginTop: 10 }}>
          <li className="check-item">
            <span>
              <strong>1. Open in Chrome or Edge (standalone tab):</strong> If opened inside another site&apos;s preview frame,{' '}
              <a href="https://joyal520.github.io/Edtechra-robotics-studio/" target="_blank" rel="noopener noreferrer">
                open Robotics Studio in its own tab
              </a>.
            </span>
          </li>
          <li className="check-item">
            <span>
              <strong>2. No COM port in the popup? Install USB Driver once:</strong> Most ESP32 boards need either the{' '}
              <a href="https://www.silabs.com/developers/usb-to-uart-bridge-vcp-drivers" target="_blank" rel="noopener noreferrer">
                CP210x USB Driver
              </a>{' '}
              or{' '}
              <a href="https://www.wch-ic.com/downloads/CH341SER_EXE.html" target="_blank" rel="noopener noreferrer">
                CH340 USB Driver
              </a>{' '}
              on Windows.
            </span>
          </li>
          <li className="check-item">
            <span>
              <strong>3. Use a USB data cable</strong> (some phone cables are charge-only) and close Arduino IDE if it is open.
            </span>
          </li>
          <li className="check-item">
            <span>
              <strong>4. Hold the BOOT button</strong> on the ESP32 while &ldquo;Syncing…&rdquo; appears, then release when &ldquo;Uploading…&rdquo; starts.
            </span>
          </li>
        </ul>
      </details>
    </div>
  );
};
