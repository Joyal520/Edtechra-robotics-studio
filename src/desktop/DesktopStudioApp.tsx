import React, { useCallback, useEffect, useRef, useState } from 'react';
import Editor, { type OnMount } from '@monaco-editor/react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardCopy,
  ClipboardPaste,
  Cpu,
  Download,
  FileCode2,
  FolderOpen,
  HardDrive,
  HelpCircle,
  Info,
  Package,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Save,
  Send,
  Sparkles,
  Square,
  Terminal,
  Trash2,
  Upload,
  Usb,
  Wand2,
  XCircle,
} from 'lucide-react';
import { DESKTOP_EXAMPLES } from './desktopExamples';
import type {
  DesktopCompileResponse,
  DesktopProject,
  DesktopUpdateStatus,
  DesktopUploadResponse,
  LibrarySearchItem,
  SerialPortCandidate,
  ToolchainStatus,
  UploadProgressEvent,
} from './desktopTypes';

type BottomTab = 'output' | 'serial' | 'libraries';

const BOARD_OPTIONS = [
  { fqbn: 'esp32:esp32:esp32:FlashMode=dio,FlashFreq=40', label: 'ESP32 Dev Module (DevKit V1 / WROOM-32)' },
  { fqbn: 'esp32:esp32:esp32s3', label: 'ESP32-S3 Dev Module' },
  { fqbn: 'esp32:esp32:esp32c3', label: 'ESP32-C3 Dev Module' },
  { fqbn: 'esp32:esp32:esp32s2', label: 'ESP32-S2 Dev Module' },
];

const BAUD_RATES = [9600, 57600, 115200, 230400];

export const DesktopStudioApp: React.FC = () => {
  const desktop = window.edtechraDesktop;

  const [appVersion, setAppVersion] = useState('1.1.0');
  const [updateStatus, setUpdateStatus] = useState<DesktopUpdateStatus | null>(null);
  const [toolchain, setToolchain] = useState<ToolchainStatus | null>(null);
  const [ports, setPorts] = useState<SerialPortCandidate[]>([]);
  const [selectedPort, setSelectedPort] = useState<string>('');
  const [showPortPicker, setShowPortPicker] = useState(false);
  const [showDriverHelp, setShowDriverHelp] = useState(false);

  const [projectId, setProjectId] = useState<string | undefined>(undefined);
  const [projectName, setProjectName] = useState(DESKTOP_EXAMPLES[0].name);
  const [boardFqbn, setBoardFqbn] = useState(BOARD_OPTIONS[0].fqbn);
  const [code, setCode] = useState(DESKTOP_EXAMPLES[0].code);
  const [instructions, setInstructions] = useState(DESKTOP_EXAMPLES[0].instructions);
  const [savedProjects, setSavedProjects] = useState<DesktopProject[]>([]);
  const [saveBanner, setSaveBanner] = useState<string | null>(null);

  const [bottomTab, setBottomTab] = useState<BottomTab>('output');
  const [showRightPanel, setShowRightPanel] = useState(true);

  const [verifying, setVerifying] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState<UploadProgressEvent | null>(null);
  const [compileRes, setCompileRes] = useState<DesktopCompileResponse | null>(null);
  const [uploadRes, setUploadRes] = useState<DesktopUploadResponse | null>(null);

  // Serial monitor
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [baudRate, setBaudRate] = useState(115200);
  const [reopenAfterUpload, setReopenAfterUpload] = useState(true);
  const [serialLog, setSerialLog] = useState('');
  const [serialInput, setSerialInput] = useState('');
  const [serialErr, setSerialErr] = useState<string | null>(null);

  // Libraries
  const [installedLibs, setInstalledLibs] = useState<string[]>([]);
  const [libQuery, setLibQuery] = useState('');
  const [libResults, setLibResults] = useState<LibrarySearchItem[]>([]);
  const [searchingLibs, setSearchingLibs] = useState(false);
  const [installingLib, setInstallingLib] = useState<string | null>(null);
  const [libMessage, setLibMessage] = useState<string | null>(null);

  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const serialEndRef = useRef<HTMLDivElement | null>(null);

  const activePortObj = ports.find((p) => p.path === selectedPort) || null;
  const isConnected = Boolean(selectedPort && activePortObj);

  const refreshPorts = useCallback(async () => {
    if (!desktop) return;
    const list = await desktop.listSerialPorts();
    setPorts(list);
    setSelectedPort((prev) => {
      if (prev && list.some((p) => p.path === prev)) return prev;
      const best = list.find((p) => p.isLikelyESP32) || list[0];
      return best ? best.path : '';
    });
  }, [desktop]);

  const refreshProjects = useCallback(async () => {
    if (!desktop) return;
    const list = await desktop.listProjects();
    setSavedProjects(list);
  }, [desktop]);

  const refreshLibraries = useCallback(async () => {
    if (!desktop) return;
    const libs = await desktop.listInstalledLibraries();
    setInstalledLibs(libs);
  }, [desktop]);

  useEffect(() => {
    document.title = 'EdTechra ESP32 Studio';
    if (!desktop) return;
    desktop.getAppVersion().then(setAppVersion).catch(() => {});
    desktop.getToolchainStatus().then(setToolchain).catch(() => {});
    refreshPorts();
    refreshProjects();
    refreshLibraries();

    const unsubPorts = desktop.onPortsChanged((list) => {
      setPorts(list);
      setSelectedPort((prev) => {
        if (prev && list.some((p) => p.path === prev)) return prev;
        const best = list.find((p) => p.isLikelyESP32) || list[0];
        return best ? best.path : '';
      });
    });

    const unsubProgress = desktop.onUploadProgress((ev) => setProgress(ev));
    const unsubSerial = desktop.onSerialData((chunk) => {
      setSerialLog((prev) => (prev + chunk).slice(-16000));
    });
    const unsubSerialStatus = desktop.onSerialStatus((st) => {
      setMonitorOpen(st.connected);
      if (!st.connected && st.reason && st.reason !== 'Monitor stopped') {
        setSerialErr(st.reason);
      }
    });
    const unsubExternal = desktop.onOpenExternalProject((proj) => {
      setProjectId(proj.id);
      setProjectName(proj.name);
      setCode(proj.code);
      setInstructions(
        proj.instructions || 'Loaded from EdTechra Robotics Studio. Connect your ESP32 via USB and click Upload to ESP32.'
      );
      setCompileRes(null);
      setUploadRes(null);
      setBottomTab('output');
    });

    const unsubUpdate = desktop.onUpdateStatus((st) => setUpdateStatus(st));

    return () => {
      unsubPorts();
      unsubProgress();
      unsubSerial();
      unsubSerialStatus();
      unsubExternal();
      unsubUpdate();
    };
  }, [desktop, refreshPorts, refreshProjects, refreshLibraries]);

  useEffect(() => {
    serialEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [serialLog]);

  const handleSaveProject = async () => {
    if (!desktop) {
      setSaveBanner('Saved in preview mode.');
      setTimeout(() => setSaveBanner(null), 2000);
      return;
    }
    const saved = await desktop.saveProject({
      id: projectId,
      name: projectName,
      code,
      boardFqbn,
      instructions,
    });
    setProjectId(saved.id);
    await refreshProjects();
    setSaveBanner(`Saved "${saved.name}"`);
    setTimeout(() => setSaveBanner(null), 2500);
  };

  const handleVerify = async () => {
    if (!desktop) return;
    setBottomTab('output');
    setVerifying(true);
    setUploadRes(null);
    setCompileRes(null);
    try {
      const res = await desktop.verifyCode({ code, fqbn: boardFqbn, projectName });
      setCompileRes(res);
    } finally {
      setVerifying(false);
    }
  };

  const handleUpload = async () => {
    if (!desktop) return;
    setBottomTab('output');
    setUploading(true);
    setCompileRes(null);
    setUploadRes(null);
    setProgress({ stage: 'saving', percent: 8, message: 'Saving sketch before compiling...' });

    try {
      if (projectId) {
        await desktop.saveProject({
          id: projectId,
          name: projectName,
          code,
          boardFqbn,
          instructions,
        });
        refreshProjects();
      }

      const res = await desktop.uploadToESP32({
        code,
        fqbn: boardFqbn,
        port: selectedPort,
        projectName,
        reopenMonitor: reopenAfterUpload,
        monitorBaud: baudRate,
      });
      setUploadRes(res);
      if (res.compileResult) setCompileRes(res.compileResult);
    } finally {
      setUploading(false);
    }
  };

  const handleInstallSuggestedLib = async (libName: string) => {
    if (!desktop) return;
    setInstallingLib(libName);
    setLibMessage(null);
    try {
      const res = await desktop.installLibrary(libName);
      setLibMessage(res.message);
      await refreshLibraries();
    } finally {
      setInstallingLib(null);
    }
  };

  const toggleSerialMonitor = async () => {
    if (!desktop) return;
    setSerialErr(null);
    if (monitorOpen) {
      await desktop.stopSerialMonitor();
      setMonitorOpen(false);
      return;
    }
    if (!selectedPort) {
      setSerialErr('Connect your ESP32 via USB first.');
      return;
    }
    setBottomTab('serial');
    const res = await desktop.startSerialMonitor({ port: selectedPort, baudRate });
    if (!res.ok) setSerialErr(res.error || 'Could not open Serial Monitor.');
  };

  const handleSendSerial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!desktop || !serialInput.trim()) return;
    await desktop.sendSerialData(serialInput);
    setSerialInput('');
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setCode(text);
    } catch {
      editorRef.current?.focus();
    }
  };

  const handleCopyCode = () => navigator.clipboard.writeText(code);

  const handleSelectAll = () => {
    const ed = editorRef.current;
    if (!ed) return;
    const model = ed.getModel();
    if (model) {
      ed.setSelection(model.getFullModelRange());
      ed.focus();
    }
  };

  const handleFormatCode = () => {
    editorRef.current?.getAction('editor.action.formatDocument')?.run();
  };

  const handleOpenIno = async () => {
    if (!desktop) return;
    const res = await desktop.importInoFile();
    if (!res.canceled && res.code !== undefined) {
      setProjectId(undefined);
      setProjectName(res.name || 'Imported Sketch');
      setCode(res.code);
      setInstructions('Opened local .ino file. Click Verify or Upload to ESP32.');
      setCompileRes(null);
      setUploadRes(null);
    }
  };

  const handleSearchLibs = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!desktop || !libQuery.trim()) return;
    setSearchingLibs(true);
    try {
      const results = await desktop.searchLibraries(libQuery);
      setLibResults(results);
    } finally {
      setSearchingLibs(false);
    }
  };

  const copyReport = (text: string) => {
    navigator.clipboard.writeText(text);
    setSaveBanner('Error report copied — paste into ChatGPT or Gemini for help!');
    setTimeout(() => setSaveBanner(null), 3000);
  };

  const activeError = uploadRes?.compileResult?.errorDetail || compileRes?.errorDetail;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg)', overflow: 'hidden' }}>
      {/* TOP TOOLBAR */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '10px 16px',
          background: '#FFFFFF',
          borderBottom: '1px solid var(--border)',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="brand-logo" style={{ width: 34, height: 34, fontSize: 16 }}>E</div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.06em' }}>
                EDTECHRA ESP32 STUDIO • v{appVersion}
              </span>
              {updateStatus?.state === 'downloading' && (
                <span className="tag" style={{ fontSize: 10.5, padding: '2px 7px' }}>
                  Updating {updateStatus.percent ?? 0}%...
                </span>
              )}
              {updateStatus?.state === 'downloaded' && (
                <button
                  className="btn btn-primary btn-sm"
                  style={{ padding: '2px 8px', fontSize: 11 }}
                  onClick={() => desktop?.installUpdateNow()}
                >
                  <RefreshCw size={11} /> Restart to Update (v{updateStatus.version})
                </button>
              )}
            </div>
            <input
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              aria-label="Project Name"
              style={{
                border: '1px solid transparent',
                borderRadius: 6,
                padding: '2px 6px',
                marginLeft: -6,
                fontWeight: 700,
                fontSize: 15,
                color: 'var(--text)',
                background: 'transparent',
                minWidth: 210,
              }}
            />
          </div>
        </div>

        {/* Board & Intelligent Connection Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <select
            className="input"
            value={boardFqbn}
            onChange={(e) => setBoardFqbn(e.target.value)}
            style={{ width: 'auto', padding: '6px 10px', fontSize: 13, fontWeight: 600 }}
            title="Board Selection"
          >
            {BOARD_OPTIONS.map((b) => (
              <option key={b.fqbn} value={b.fqbn}>
                {b.label}
              </option>
            ))}
          </select>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 12px',
              borderRadius: 10,
              border: `1.5px solid ${isConnected ? 'var(--success-border)' : 'var(--danger-border)'}`,
              background: isConnected ? 'var(--success-bg)' : 'var(--danger-bg)',
              color: isConnected ? 'var(--success)' : 'var(--danger)',
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            <Usb size={15} />
            {isConnected ? (
              <>
                <span>ESP32 CONNECTED ✓ ({selectedPort})</span>
                {ports.length > 1 && (
                  <button
                    className="btn btn-secondary btn-sm"
                    style={{ padding: '2px 7px', fontSize: 11 }}
                    onClick={() => setShowPortPicker((s) => !s)}
                  >
                    Change
                  </button>
                )}
              </>
            ) : (
              <>
                <span>ESP32 NOT CONNECTED</span>
                <button className="btn btn-primary btn-sm" style={{ padding: '3px 9px', fontSize: 11.5 }} onClick={refreshPorts}>
                  Connect ESP32
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ padding: '3px 7px', fontSize: 11.5 }}
                  onClick={() => setShowDriverHelp((s) => !s)}
                  title="Connection Help"
                >
                  <HelpCircle size={13} />
                </button>
              </>
            )}
            <button
              onClick={refreshPorts}
              title="Refresh USB Ports"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'inherit', padding: 2 }}
            >
              <RefreshCw size={13} />
            </button>
          </div>
        </div>

        {/* Primary Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button className="btn btn-secondary btn-sm" onClick={handleSaveProject} title="Save Project Locally">
            <Save size={15} /> Save
          </button>
          <button className="btn btn-secondary btn-sm" onClick={handleVerify} disabled={verifying || uploading}>
            <CheckCircle2 size={15} /> {verifying ? 'Verifying...' : 'Verify'}
          </button>
          <button
            className="btn btn-primary"
            onClick={handleUpload}
            disabled={uploading || verifying}
            style={{ padding: '8px 16px', fontWeight: 700 }}
          >
            <Upload size={16} /> {uploading ? 'Uploading...' : 'UPLOAD TO ESP32'}
          </button>
          <button
            className={`btn btn-sm ${monitorOpen ? 'btn-success' : 'btn-secondary'}`}
            onClick={() => {
              setBottomTab('serial');
              toggleSerialMonitor();
            }}
          >
            <Terminal size={15} /> {monitorOpen ? 'Monitor ON' : 'Serial Monitor'}
          </button>
        </div>
      </header>

      {/* Optional Port Picker / Driver Help Popover Bar */}
      {(showPortPicker || showDriverHelp || saveBanner) && (
        <div
          style={{
            padding: '8px 16px',
            background: saveBanner ? 'var(--success-bg)' : '#EFF6FF',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            fontSize: 13,
          }}
        >
          {saveBanner ? (
            <span style={{ color: 'var(--success)', fontWeight: 700 }}>{saveBanner}</span>
          ) : showPortPicker ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <strong>Select USB Port manually:</strong>
              <select
                className="input"
                style={{ width: 'auto', padding: '4px 8px', fontSize: 12.5 }}
                value={selectedPort}
                onChange={(e) => {
                  setSelectedPort(e.target.value);
                  setShowPortPicker(false);
                }}
              >
                {ports.map((p) => (
                  <option key={p.path} value={p.path}>
                    {p.path} — {p.chipHint}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <strong>Connect your ESP32 board using a USB cable.</strong> If no port appears, make sure your USB cable supports data
              (not power-only) and install the <strong>CP210x</strong> or <strong>CH340</strong> Windows USB driver.
            </div>
          )}
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setShowPortPicker(false);
              setShowDriverHelp(false);
              setSaveBanner(null);
            }}
          >
            Close
          </button>
        </div>
      )}

      {/* MAIN WORKSPACE */}
      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        {/* LEFT PANEL: Projects & Examples */}
        <aside
          style={{
            width: 248,
            background: '#FFFFFF',
            borderRight: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            padding: 12,
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              className="btn btn-secondary btn-sm"
              style={{ flex: 1 }}
              onClick={() => {
                setProjectId(undefined);
                setProjectName('New ESP32 Sketch');
                setCode(`void setup() {\n  Serial.begin(115200);\n  pinMode(2, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(2, HIGH);\n  delay(500);\n  digitalWrite(2, LOW);\n  delay(500);\n}\n`);
                setInstructions('Write your own ESP32 program or paste code from ChatGPT or Gemini.');
                setCompileRes(null);
                setUploadRes(null);
              }}
            >
              <Plus size={14} /> New
            </button>
            <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={handleOpenIno}>
              <FolderOpen size={14} /> Open .ino
            </button>
          </div>

          <div>
            <div className="nav-group-label" style={{ marginTop: 0 }}>
              SAVED PROJECTS ({savedProjects.length})
            </div>
            {savedProjects.length === 0 ? (
              <div className="muted" style={{ fontSize: 12, padding: '6px 8px' }}>
                Click Save to store your sketches locally for offline reuse.
              </div>
            ) : (
              savedProjects.map((p) => (
                <button
                  key={p.id}
                  className={`nav-btn ${projectId === p.id ? 'active' : ''}`}
                  style={{ fontSize: 13, padding: '7px 10px' }}
                  onClick={() => {
                    setProjectId(p.id);
                    setProjectName(p.name);
                    setCode(p.code);
                    setInstructions(p.instructions || 'Saved local ESP32 project.');
                    setCompileRes(null);
                    setUploadRes(null);
                  }}
                >
                  <FileCode2 size={14} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</span>
                </button>
              ))
            )}
          </div>

          <div>
            <div className="nav-group-label">ROBOTICS STUDIO EXAMPLES</div>
            {DESKTOP_EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                className={`nav-btn ${projectName === ex.name && !projectId ? 'active' : ''}`}
                style={{ fontSize: 13, padding: '7px 10px' }}
                onClick={() => {
                  setProjectId(undefined);
                  setProjectName(ex.name);
                  setCode(ex.code);
                  setInstructions(ex.instructions);
                  setCompileRes(null);
                  setUploadRes(null);
                }}
              >
                <Cpu size={14} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ex.name}</span>
              </button>
            ))}
          </div>

          {toolchain && (
            <div style={{ marginTop: 'auto', padding: 10, borderRadius: 10, background: 'var(--bg)', fontSize: 11.5 }}>
              <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}>
                <HardDrive size={13} color={toolchain.ready ? '#16A34A' : '#D97706'} />
                {toolchain.ready ? 'Offline Compiler Ready' : 'Compiler Check Needed'}
              </div>
              <div className="muted" style={{ marginTop: 3 }}>
                CLI {toolchain.cliVersion || '—'} • ESP32 {toolchain.esp32CoreVersion || 'missing'}
              </div>
            </div>
          )}
        </aside>

        {/* CENTER: Monaco Editor + Copy-Paste Bar + Bottom Output */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {/* Beginner Copy-Paste Toolbar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '6px 12px',
              background: '#F1F5F9',
              borderBottom: '1px solid var(--border)',
              gap: 8,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <button className="btn btn-secondary btn-sm" onClick={handlePaste}>
                <ClipboardPaste size={13} /> Paste Code
              </button>
              <button className="btn btn-secondary btn-sm" onClick={handleCopyCode}>
                <ClipboardCopy size={13} /> Copy
              </button>
              <button className="btn btn-secondary btn-sm" onClick={handleSelectAll}>
                Select All
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => editorRef.current?.trigger('toolbar', 'undo', null)}>
                <RotateCcw size={13} /> Undo
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => editorRef.current?.trigger('toolbar', 'redo', null)}>
                <RotateCw size={13} /> Redo
              </button>
              <button className="btn btn-secondary btn-sm" onClick={handleFormatCode}>
                <Wand2 size={13} /> Format
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => setCode('')}>
                <Trash2 size={13} /> Clear
              </button>
            </div>

            <button className="btn btn-secondary btn-sm" onClick={() => setShowRightPanel((s) => !s)}>
              <BookOpen size={13} /> {showRightPanel ? 'Hide Guide' : 'Show Guide'}
            </button>
          </div>

          {/* Monaco Code Editor */}
          <div style={{ flex: 1, minHeight: 220 }}>
            <Editor
              height="100%"
              defaultLanguage="cpp"
              value={code}
              onChange={(v) => setCode(v ?? '')}
              onMount={(ed) => {
                editorRef.current = ed;
              }}
              theme="vs-light"
              options={{
                fontSize: 14,
                fontFamily: "'JetBrains Mono', monospace",
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                padding: { top: 12 },
                wordWrap: 'on',
              }}
            />
          </div>

          {/* BOTTOM PANEL */}
          <div
            style={{
              height: 245,
              background: '#FFFFFF',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Bottom Tabs */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', gap: 4 }}>
                <button
                  className={`nav-btn ${bottomTab === 'output' ? 'active' : ''}`}
                  style={{ width: 'auto', padding: '8px 12px', borderRadius: 0 }}
                  onClick={() => setBottomTab('output')}
                >
                  <CheckCircle2 size={14} /> Compiler & Upload
                </button>
                <button
                  className={`nav-btn ${bottomTab === 'serial' ? 'active' : ''}`}
                  style={{ width: 'auto', padding: '8px 12px', borderRadius: 0 }}
                  onClick={() => setBottomTab('serial')}
                >
                  <Terminal size={14} /> Serial Monitor
                </button>
                <button
                  className={`nav-btn ${bottomTab === 'libraries' ? 'active' : ''}`}
                  style={{ width: 'auto', padding: '8px 12px', borderRadius: 0 }}
                  onClick={() => setBottomTab('libraries')}
                >
                  <Package size={14} /> Libraries
                </button>
              </div>
              {progress && uploading && (
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>
                  {progress.message} ({progress.percent}%)
                </span>
              )}
            </div>

            {/* Bottom Content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 14 }}>
              {bottomTab === 'output' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {uploading && progress && (
                    <div
                      style={{
                        padding: '12px 14px',
                        borderRadius: 10,
                        background: /BOOT/i.test(progress.message) ? 'var(--warning-bg)' : '#EFF6FF',
                        border: `1.5px solid ${/BOOT/i.test(progress.message) ? 'var(--warning)' : 'var(--primary-border)'}`,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 13.5,
                          fontWeight: 800,
                          marginBottom: 8,
                          color: /BOOT/i.test(progress.message) ? '#92400E' : 'var(--primary)',
                        }}
                      >
                        {progress.message}
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${progress.percent}%` }} />
                      </div>
                    </div>
                  )}

                  {!uploading && uploadRes?.ok && (
                    <div className="status-banner connected" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
                      <div style={{ fontSize: 15, fontWeight: 800 }}>✓ UPLOAD SUCCESSFUL!</div>
                      <div style={{ fontSize: 13 }}>
                        Your program has been uploaded to ESP32. Observe your board or open the Serial Monitor to see your project working.
                      </div>
                    </div>
                  )}

                  {!uploading && compileRes?.ok && !uploadRes && (
                    <div className="status-banner connected">
                      <div>
                        <strong>✓ Verified & Compiled Successfully</strong> ({(compileRes.durationMs / 1000).toFixed(1)}s) — ready to upload!
                      </div>
                    </div>
                  )}

                  {!uploading && ((compileRes && !compileRes.ok) || (uploadRes && !uploadRes.ok)) && (
                    <div className="status-banner disconnected" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14.5, fontWeight: 800 }}>
                        <XCircle size={18} />
                        {uploadRes?.stage === 'upload' ? '✕ UPLOAD FAILED' : '✕ COMPILATION FAILED'}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>
                        {activeError?.line ? `Line ${activeError.line}: ` : ''}
                        {activeError?.message || uploadRes?.message || compileRes?.errorSummary}
                      </div>
                      <div style={{ fontSize: 12.5 }}>
                        <strong>What happened:</strong> {activeError?.explanation || uploadRes?.explanation}
                      </div>
                      <div style={{ fontSize: 12.5 }}>
                        <strong>How to fix:</strong> {activeError?.suggestion || uploadRes?.suggestion}
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                        {activeError?.suggestedLibrary && (
                          <button
                            className="btn btn-primary btn-sm"
                            disabled={installingLib !== null}
                            onClick={() => handleInstallSuggestedLib(activeError.suggestedLibrary!)}
                          >
                            <Download size={14} />
                            {installingLib
                              ? `Installing ${activeError.suggestedLibrary}...`
                              : `Install Required Library (${activeError.suggestedLibrary})`}
                          </button>
                        )}
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => copyReport(uploadRes?.rawReport || compileRes?.rawReport || '')}
                        >
                          <ClipboardCopy size={13} /> Copy Error Report for AI
                        </button>
                      </div>
                      {libMessage && <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--success)' }}>{libMessage}</div>}
                    </div>
                  )}

                  {!uploading && !compileRes && !uploadRes && (
                    <div className="muted" style={{ fontSize: 13 }}>
                      Click <strong>Verify</strong> to check your code for errors, or click <strong>UPLOAD TO ESP32</strong> to compile and flash in one step.
                    </div>
                  )}
                </div>
              )}

              {bottomTab === 'serial' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, height: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button className={`btn btn-sm ${monitorOpen ? 'btn-danger' : 'btn-primary'}`} onClick={toggleSerialMonitor}>
                        {monitorOpen ? <Square size={13} /> : <Play size={13} />}
                        {monitorOpen ? 'Stop' : 'Start'}
                      </button>
                      <select
                        className="input"
                        style={{ width: 'auto', padding: '4px 8px', fontSize: 12.5 }}
                        value={baudRate}
                        onChange={(e) => setBaudRate(Number(e.target.value))}
                      >
                        {BAUD_RATES.map((b) => (
                          <option key={b} value={b}>
                            {b} baud
                          </option>
                        ))}
                      </select>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12 }}>
                        <input
                          type="checkbox"
                          checked={reopenAfterUpload}
                          onChange={(e) => setReopenAfterUpload(e.target.checked)}
                        />
                        Reopen after upload
                      </label>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => navigator.clipboard.writeText(serialLog)}>
                        Copy
                      </button>
                      <button className="btn btn-secondary btn-sm" onClick={() => setSerialLog('')}>
                        Clear
                      </button>
                    </div>
                  </div>

                  {serialErr && (
                    <div style={{ fontSize: 12.5, color: 'var(--danger)', fontWeight: 600 }}>
                      <AlertTriangle size={13} style={{ verticalAlign: 'middle' }} /> {serialErr}
                    </div>
                  )}

                  <pre
                    style={{
                      flex: 1,
                      margin: 0,
                      padding: 10,
                      borderRadius: 8,
                      background: '#0F172A',
                      color: '#E2E8F0',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12,
                      overflowY: 'auto',
                    }}
                  >
                    {serialLog || 'Serial Monitor output from Serial.println() will appear here...'}
                    <div ref={serialEndRef} />
                  </pre>

                  <form onSubmit={handleSendSerial} style={{ display: 'flex', gap: 6 }}>
                    <input
                      className="input"
                      style={{ padding: '5px 10px', fontSize: 12.5 }}
                      placeholder="Send message to ESP32..."
                      value={serialInput}
                      onChange={(e) => setSerialInput(e.target.value)}
                      disabled={!monitorOpen}
                    />
                    <button className="btn btn-secondary btn-sm" type="submit" disabled={!monitorOpen}>
                      <Send size={13} /> Send
                    </button>
                  </form>
                </div>
              )}

              {bottomTab === 'libraries' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <form onSubmit={handleSearchLibs} style={{ display: 'flex', gap: 8 }}>
                    <input
                      className="input"
                      style={{ padding: '6px 10px', fontSize: 13 }}
                      placeholder="Search Arduino libraries (e.g., DHT, NeoPixel, LiquidCrystal)..."
                      value={libQuery}
                      onChange={(e) => setLibQuery(e.target.value)}
                    />
                    <button className="btn btn-primary btn-sm" type="submit" disabled={searchingLibs}>
                      {searchingLibs ? 'Searching...' : 'Search'}
                    </button>
                  </form>
                  {libMessage && <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--success)' }}>{libMessage}</div>}
                  {libResults.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {libResults.map((lib) => (
                        <div
                          key={lib.name}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '8px 10px',
                            border: '1px solid var(--border)',
                            borderRadius: 8,
                          }}
                        >
                          <div>
                            <strong style={{ fontSize: 13 }}>{lib.name}</strong>{' '}
                            <span className="muted" style={{ fontSize: 11.5 }}>v{lib.latestVersion}</span>
                            <div className="muted" style={{ fontSize: 12 }}>{lib.sentence}</div>
                          </div>
                          <button
                            className="btn btn-secondary btn-sm"
                            disabled={lib.installed || installingLib !== null}
                            onClick={() => handleInstallSuggestedLib(lib.name)}
                          >
                            {lib.installed ? 'Installed' : installingLib === lib.name ? 'Installing...' : 'Install'}
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ fontSize: 12.5 }}>
                      <strong>Included Offline Libraries:</strong>{' '}
                      <span className="muted">{installedLibs.join(', ') || 'Loading...'}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Instructions & Board Info */}
        {showRightPanel && (
          <aside
            style={{
              width: 270,
              background: '#FFFFFF',
              borderLeft: '1px solid var(--border)',
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              overflowY: 'auto',
            }}
          >
            <div>
              <div className="nav-group-label" style={{ marginTop: 0 }}>
                PROJECT GUIDE
              </div>
              <p style={{ fontSize: 13, margin: '4px 0 0', lineHeight: 1.55 }}>{instructions}</p>
            </div>

            <div style={{ padding: 12, borderRadius: 10, background: 'var(--bg)', border: '1px solid var(--border)' }}>
              <div style={{ fontWeight: 700, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <Info size={14} color="var(--primary)" /> Selected Board
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 600 }}>ESP32 DevKit V1 / WROOM-32</div>
              <ul className="muted" style={{ fontSize: 12, paddingLeft: 16, margin: '6px 0 0' }}>
                <li>Built-in LED: GPIO 2</li>
                <li>Logic Level: 3.3V</li>
                <li>Default Serial: 115200 baud</li>
              </ul>
            </div>

            <div style={{ padding: 12, borderRadius: 10, background: '#EFF6FF', border: '1px solid var(--primary-border)' }}>
              <div style={{ fontWeight: 700, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <Sparkles size={14} color="var(--primary)" /> Using ChatGPT / Gemini?
              </div>
              <p className="muted" style={{ fontSize: 12, margin: '0 0 8px' }}>
                Ask AI for an Arduino ESP32 sketch, copy the code, and click <strong>Paste Code</strong> above.
              </p>
              <button
                className="btn btn-secondary btn-sm"
                style={{ width: '100%' }}
                onClick={() =>
                  copyReport(
                    'Write a simple, complete Arduino C++ sketch for ESP32 DevKit V1 (30-pin WROOM-32) with void setup() and void loop(). Use clear comments for a beginner.'
                  )
                }
              >
                <ClipboardCopy size={13} /> Copy AI Starter Prompt
              </button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
