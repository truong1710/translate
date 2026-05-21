import React from 'react';
import { MODES } from '../constants';

export default function ModeSelector({ mode, onChange }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginBottom: 14 }}>
      {MODES.map(m => {
        const active = mode === m.id;
        return (
          <button
            key={m.id}
            onClick={() => onChange(m.id)}
            style={{
              background: active ? 'var(--accent-bg)' : 'var(--surface2)',
              border: `1px solid ${active ? 'var(--accent)' : 'transparent'}`,
              borderRadius: 10, padding: '10px 8px',
              cursor: 'pointer', transition: 'all .15s', textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 18, marginBottom: 3 }}>{m.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: active ? 'var(--accent)' : 'var(--text)' }}>
              {m.label}
            </div>
          </button>
        );
      })}
    </div>
  );
}
