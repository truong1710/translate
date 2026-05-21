import React from 'react';

export function Btn({ onClick, disabled, children, variant = 'primary', small, style }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: 6, border: 'none', borderRadius: 8, cursor: disabled ? 'default' : 'pointer',
    fontWeight: 600, transition: 'opacity .15s, background .15s',
    opacity: disabled ? 0.4 : 1, fontSize: small ? 12 : 14,
    padding: small ? '5px 12px' : '9px 20px',
    ...style,
  };
  const variants = {
    primary: { background: 'var(--text)', color: 'var(--bg)' },
    ghost:   { background: 'transparent', border: '0.5px solid var(--border2)', color: 'var(--text2)' },
    accent:  { background: 'var(--accent)', color: '#fff' },
    danger:  { background: 'var(--coral)', color: '#fff' },
    success: { background: 'var(--green)', color: '#fff' },
  };
  return (
    <button onClick={disabled ? undefined : onClick} style={{ ...base, ...variants[variant] }}>
      {children}
    </button>
  );
}

export function Badge({ children, color = 'accent' }) {
  const colors = {
    accent:  { background: 'var(--accent-bg)',  color: 'var(--accent)'  },
    teal:    { background: 'var(--teal-bg)',    color: 'var(--teal)'    },
    purple:  { background: 'var(--purple-bg)',  color: 'var(--purple)'  },
    coral:   { background: 'var(--coral-bg)',   color: 'var(--coral)'   },
    green:   { background: 'var(--green-bg)',   color: 'var(--green)'   },
    orange:  { background: 'var(--orange-bg)',  color: 'var(--orange)'  },
  };
  return (
    <span style={{
      fontSize: 11, fontWeight: 700, padding: '2px 9px',
      borderRadius: 99, letterSpacing: '0.02em', ...colors[color],
    }}>
      {children}
    </span>
  );
}

export function Panel({ children, style }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '0.5px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '1rem',
      boxShadow: 'var(--shadow)',
      ...style,
    }}>
      {children}
    </div>
  );
}

export function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 700, color: 'var(--text3)',
      textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10,
    }}>
      {children}
    </div>
  );
}

export function LoadingDots() {
  return (
    <span style={{ display: 'inline-flex', gap: 5, alignItems: 'center' }}>
      {[0,1,2].map(i => (
        <span key={i} style={{
          width: 6, height: 6, borderRadius: '50%',
          background: 'var(--text3)', display: 'inline-block',
          animation: `dot 1.2s ${i * 0.2}s infinite ease-in-out`,
        }} />
      ))}
    </span>
  );
}

export function LangSelect({ value, onChange, langs }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        fontSize: 13, fontWeight: 500, color: 'var(--text)',
        background: 'var(--surface2)', border: '0.5px solid var(--border2)',
        borderRadius: 8, padding: '5px 8px', cursor: 'pointer', outline: 'none',
        maxWidth: 200,
      }}
    >
      {langs.map(l => (
        <option key={l.code} value={l.code}>{l.flag} {l.name}</option>
      ))}
    </select>
  );
}
