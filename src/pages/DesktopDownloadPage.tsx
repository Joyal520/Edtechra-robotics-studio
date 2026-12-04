import React from 'react';
import {
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  HardDrive,
  Monitor,
  ShieldCheck,
  Terminal,
  Usb,
  Wrench,
} from 'lucide-react';
import { DESKTOP_INSTALLER_URL, DESKTOP_RELEASES_URL } from '../services/desktopBridge';

export const DesktopDownloadPage: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Hero Banner */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 100%)',
          borderColor: 'var(--primary-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 18,
        }}
      >
        <div style={{ maxWidth: 640 }}>
          <span className="tag" style={{ marginBottom: 10 }}>WINDOWS DESKTOP IDE • AUTO-UPDATING • OFFLINE READY</span>
          <h1 style={{ marginBottom: 6 }}>EDTECHRA ESP32 STUDIO</h1>
          <p className="muted" style={{ fontSize: 16, margin: '0 0 18px' }}>
            Write, compile and upload ESP32 programs directly from your computer.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <a href={DESKTOP_INSTALLER_URL} className="btn btn-primary" style={{ padding: '12px 22px', fontSize: 15 }}>
              <Download size={18} /> Download for Windows (.exe)
            </a>
            <a
              href={DESKTOP_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <ExternalLink size={16} /> Release Notes & Checksums
            </a>
          </div>
          <div className="muted" style={{ fontSize: 12.5, marginTop: 10 }}>
            Installer: <code>EdTechra-ESP32-Studio-Setup.exe</code> • No Arduino IDE, Python, or Node.js required.
          </div>
        </div>

        <div
          style={{
            padding: 18,
            borderRadius: 14,
            background: '#FFFFFF',
            border: '1px solid var(--border)',
            minWidth: 240,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 8 }}>
            <Monitor size={18} color="var(--primary)" /> System Requirements
          </div>
          <ul className="muted" style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.7 }}>
            <li>Windows 10 or Windows 11 (64-bit)</li>
            <li>4 GB RAM minimum (8 GB recommended)</li>
            <li>~1.5 GB free disk space</li>
            <li>USB data cable for ESP32 board</li>
          </ul>
        </div>
      </div>

      {/* Key Features */}
      <div className="grid-3">
        <div className="card">
          <HardDrive size={22} color="var(--primary)" />
          <h3 style={{ margin: '10px 0 6px' }}>100% Offline Compilation</h3>
          <p className="muted" style={{ margin: 0, fontSize: 13.5 }}>
            Includes Arduino CLI, ESP32 Arduino Core, Xtensa compiler toolchain, and essential robotics libraries out of the box.
          </p>
        </div>
        <div className="card">
          <Usb size={22} color="var(--primary)" />
          <h3 style={{ margin: '10px 0 6px' }}>Auto USB & 1-Click Upload</h3>
          <p className="muted" style={{ margin: 0, fontSize: 13.5 }}>
            Automatically detects ESP32 DevKit V1 / WROOM-32 over USB, compiles locally, and flashes with live progress.
          </p>
        </div>
        <div className="card">
          <Terminal size={22} color="var(--primary)" />
          <h3 style={{ margin: '10px 0 6px' }}>Built-in Serial Monitor</h3>
          <p className="muted" style={{ margin: 0, fontSize: 13.5 }}>
            View <code>Serial.println()</code> output at 115200 baud, with automatic port release before every upload.
          </p>
        </div>
      </div>

      {/* Supported Boards & Installation Steps */}
      <div className="grid-2">
        <div className="card">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <CheckCircle2 size={18} color="var(--success)" /> Installation Instructions
          </h2>
          <ol style={{ margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.8 }}>
            <li>Click <strong>Download for Windows (.exe)</strong> above.</li>
            <li>Run <code>EdTechra-ESP32-Studio-Setup.exe</code> and follow the setup wizard.</li>
            <li>Open <strong>EdTechra ESP32 Studio</strong> from your Desktop or Start Menu shortcut.</li>
            <li>Connect your ESP32 board via USB and click <strong>UPLOAD TO ESP32</strong>!</li>
            <li>
              From this website, click <strong>Open in EdTechra ESP32 Studio</strong> on any project to send its code directly to the desktop app.
            </li>
          </ol>
        </div>

        <div className="card">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Cpu size={18} color="var(--primary)" /> Supported ESP32 Boards
          </h2>
          <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.8 }}>
            <li><strong>ESP32 DevKit V1</strong> (30-pin / 38-pin) — Primary tested target</li>
            <li><strong>ESP32-WROOM-32</strong> / NodeMCU-32S</li>
            <li>ESP32-S3, ESP32-C3, and ESP32-S2 Dev Modules (selectable in toolbar)</li>
          </ul>
          <div style={{ marginTop: 14, padding: 12, borderRadius: 10, background: 'var(--bg)', fontSize: 13 }}>
            <ShieldCheck size={15} color="var(--primary)" style={{ verticalAlign: 'middle', marginRight: 6 }} />
            <strong>Security:</strong> Projects and libraries are saved safely in your user profile folder, separate from Program Files.
          </div>
        </div>
      </div>

      {/* Troubleshooting */}
      <div className="card">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <Wrench size={18} color="var(--warning)" /> Troubleshooting USB Drivers on Windows
        </h2>
        <p className="muted" style={{ margin: '0 0 12px', fontSize: 13.5 }}>
          Windows 10/11 installs most USB-to-Serial drivers automatically, but some clone ESP32 boards need a one-time driver install if no COM port appears:
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <a
            href="https://www.silabs.com/developers/usb-to-uart-bridge-vcp-drivers?tab=downloads"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <ExternalLink size={14} /> CP210x Driver (Silicon Labs)
          </a>
          <a
            href="https://www.wch-ic.com/downloads/CH341SER_EXE.html"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <ExternalLink size={14} /> CH340 / CH341 Driver (WCH)
          </a>
        </div>
      </div>
    </div>
  );
};
