import React from 'react';
import { Badge } from './UI';

const BADGES = [
  { label: 'NLLB-200', color: 'accent' },
  { label: 'mBERT', color: 'teal' },
  { label: 'XLM-R', color: 'purple' },
  { label: 'MarianMT', color: 'orange' },
  { label: 'Claude API', color: 'coral' },
  { label: 'Tesseract OCR', color: 'green' },
  { label: 'Web Speech API', color: 'teal' },
];

export default function Header({ theme, onToggleTheme }) {
  return (
    <div style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.3px', marginBottom: 3 }}>
            🌐 Multilingual NLP Translator
          </h1>
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>
            200 ngôn ngữ · OCR ảnh · Nhận diện giọng nói · Phân tích NLP
          </p>
        </div>
        <button
          onClick={onToggleTheme}
          style={{
            background: 'var(--surface2)', border: '0.5px solid var(--border)',
            borderRadius: 99, padding: '6px 14px', fontSize: 15,
            cursor: 'pointer', color: 'var(--text2)',
          }}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {BADGES.map(b => <Badge key={b.label} color={b.color}>{b.label}</Badge>)}
      </div>
    </div>
  );
}
