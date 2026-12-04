import React, { useState } from 'react';
import { Download, Monitor } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { downloadInoFallback, openInDesktopStudio } from '../services/desktopBridge';

interface OpenInDesktopButtonProps {
  projectName: string;
  code: string;
  instructions?: string;
  compact?: boolean;
}

export const OpenInDesktopButton: React.FC<OpenInDesktopButtonProps> = ({
  projectName,
  code,
  instructions,
  compact = false,
}) => {
  const { setTab } = useStudio();
  const [status, setStatus] = useState<'idle' | 'sent' | 'protocol' | 'not-installed'>('idle');

  const handleClick = async () => {
    const res = await openInDesktopStudio({
      name: projectName,
      code,
      instructions,
    });
    if (res.method === 'bridge') {
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 3500);
    } else if (res.method === 'protocol') {
      setStatus('protocol');
      setTimeout(() => setStatus('not-installed'), 2200);
    } else {
      setStatus('not-installed');
    }
  };

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 6 }}>
      <button
        type="button"
        className={`btn ${compact ? 'btn-secondary btn-sm' : 'btn-primary btn-sm'}`}
        onClick={handleClick}
        title="Open this project in EdTechra ESP32 Studio on Windows"
      >
        <Monitor size={14} />
        {status === 'sent' ? 'Opened in Desktop Studio ✓' : 'Open in EdTechra ESP32 Studio'}
      </button>

      {status === 'not-installed' && (
        <div
          style={{
            fontSize: 12,
            padding: '8px 10px',
            borderRadius: 8,
            background: '#EFF6FF',
            border: '1px solid var(--primary-border)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <span>Desktop app not open?</span>
          <button type="button" className="btn btn-primary btn-sm" style={{ padding: '3px 8px', fontSize: 11.5 }} onClick={() => setTab('desktop')}>
            <Download size={12} /> Download Desktop IDE
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ padding: '3px 8px', fontSize: 11.5 }}
            onClick={() => downloadInoFallback(projectName, code)}
          >
            Save .ino File
          </button>
        </div>
      )}
    </div>
  );
};
