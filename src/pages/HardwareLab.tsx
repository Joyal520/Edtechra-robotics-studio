import React, { useRef, useState } from 'react';
import { FileUp, Loader2, Plug, Terminal, Trash2, Unplug } from 'lucide-react';
import { BeginnerFirmwareUploader } from '../components/BeginnerFirmwareUploader';
import { ESP32BoardSVG } from '../components/ESP32BoardSVG';
import { useStudio } from '../context/StudioContext';
import { esp32Service } from '../services/esp32Service';

export const HardwareLab: React.FC = () => {
  const { device, hwConnecting, hwError, connectESP32, disconnectESP32, markUploaded } = useStudio();
  const [monitorRunning, setMonitorRunning] = useState(false);
  const [serialOut, setSerialOut] = useState('');
  const [monitorErr, setMonitorErr] = useState<string | null>(null);
  const [binStatus, setBinStatus] = useState<string | null>(null);
  const [binBusy, setBinBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const toggleMonitor = async () => {
    setMonitorErr(null);
    if (monitorRunning) {
      await esp32Service.stopSerialMonitor();
      setMonitorRunning(false);
      return;
    }
    try {
      if (!esp32Service.isConnected()) {
        const ok = await connectESP32();
        if (!ok) return;
      }
      setMonitorRunning(true);
      await esp32Service.startSerialMonitor((chunk) => {
        setSerialOut((prev) => (prev + chunk).slice(-8000));
      });
    } catch (err) {
      setMonitorRunning(false);
      setMonitorErr(err instanceof Error ? err.message : String(err));
    }
  };

  const handleCustomBin = async () => {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setBinStatus('Choose a .bin firmware file first.');
      return;
    }
    if (!esp32Service.isConnected()) {
      const ok = await connectESP32();
      if (!ok) return;
    }
    setBinBusy(true);
    setBinStatus('Flashing custom .bin...');
    try {
      await esp32Service.uploadBinFile(
        file,
        0x0,
        (_s, detail) => setBinStatus(detail),
        (pct) => setBinStatus(`Flashing .bin... ${pct}%`)
      );
      markUploaded();
      setBinStatus('Custom .bin uploaded successfully!');
    } catch (e) {
      setBinStatus(`Error: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setBinBusy(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1>Hardware Lab</h1>
          <p className="muted" style={{ margin: 0 }}>
            Connect any ESP32 over USB, upload any precompiled project firmware, or view live Serial Monitor messages.
          </p>
        </div>
        <div>
          {!device ? (
            <button className="btn btn-primary" onClick={connectESP32} disabled={hwConnecting}>
              {hwConnecting ? <Loader2 size={16} /> : <Plug size={16} />}
              {hwConnecting ? 'Connecting...' : 'Connect ESP32'}
            </button>
          ) : (
            <button className="btn btn-danger" onClick={disconnectESP32}>
              <Unplug size={16} /> Disconnect
            </button>
          )}
        </div>
      </div>

      {/* Works on EVERY computer (no local compiler needed!) */}
      <BeginnerFirmwareUploader
        showAllProjects
        title="Quick Upload Any Project Firmware (Levels 3–12)"
      />

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0 }}>Board Info &amp; Custom .bin Flasher</h2>
          {device ? (
            <div className="card-sm" style={{ background: 'var(--success-bg)', borderColor: 'var(--success-border)' }}>
              <div><strong>Chip:</strong> {device.chip}</div>
              <div><strong>Port:</strong> {device.portLabel}</div>
              {device.mac && <div><strong>MAC:</strong> {device.mac}</div>}
            </div>
          ) : (
            <p className="muted" style={{ margin: 0 }}>
              Web Serial supported: <strong>{esp32Service.isWebSerialSupported() ? 'Yes (Chrome / Edge)' : 'Switch to Chrome or Edge'}</strong>
            </p>
          )}

          {hwError && <div className="check-item err">{hwError}</div>}

          <div className="card-sm" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontWeight: 700, fontSize: 13.5 }}>Upload a Custom Merged .bin File (0x0):</div>
            <input ref={fileRef} type="file" accept=".bin" style={{ fontSize: 13 }} />
            <button className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} onClick={handleCustomBin} disabled={binBusy}>
              <FileUp size={15} /> {binBusy ? 'Flashing...' : 'Flash .bin File'}
            </button>
            {binStatus && <div className="muted" style={{ fontSize: 12.5 }}>{binStatus}</div>}
          </div>
        </div>

        <div className="card" style={{ background: '#0F172A', textAlign: 'center' }}>
          <h3 style={{ color: '#FFFFFF', marginBottom: 10 }}>ESP32 Pinout Reference</h3>
          <ESP32BoardSVG ledOn={Boolean(device)} compact />
        </div>
      </div>

      {/* Live Serial Monitor */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Terminal size={18} color="#2563EB" />
            <h2 style={{ margin: 0 }}>Serial Monitor (115200 baud)</h2>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className={`btn btn-sm ${monitorRunning ? 'btn-danger' : 'btn-primary'}`}
              onClick={toggleMonitor}
            >
              {monitorRunning ? 'Stop Monitor' : 'Start Serial Monitor'}
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => setSerialOut('')}>
              <Trash2 size={14} /> Clear
            </button>
          </div>
        </div>
        {monitorErr && <div className="check-item err">{monitorErr}</div>}
        <pre className="code-block" style={{ minHeight: 140, maxHeight: 260, overflowY: 'auto' }}>
          {serialOut || 'Click "Start Serial Monitor" to view live Serial.println() messages from your ESP32...'}
        </pre>
      </div>
    </div>
  );
};
