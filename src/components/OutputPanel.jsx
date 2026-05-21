import React, { useState } from 'react';
import { Panel, SectionLabel, LangSelect, LoadingDots, Btn } from './UI';
import { LANGUAGES } from '../constants';
import { useTextToSpeech } from '../hooks/useSpeech';

export default function OutputPanel({ translation, loading, error, retrying, tgtLang, onTgtLangChange }) {
  const [copied, setCopied] = useState(false);
  const { speaking, speak, stop } = useTextToSpeech();

  const tgtInfo = LANGUAGES.find(l => l.code === tgtLang);

  const handleCopy = () => {
    if (!translation) return;
    navigator.clipboard.writeText(translation).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const handleSpeak = () => {
    if (speaking) { stop(); return; }
    speak(translation, tgtInfo?.speech ?? 'vi-VN');
  };

  return (
    <Panel>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <SectionLabel>Ngôn ngữ đích</SectionLabel>
        <LangSelect value={tgtLang} onChange={onTgtLangChange} langs={LANGUAGES} />
      </div>

      <div style={{
        fontSize: 14, lineHeight: 1.75, minHeight: 140,
        color: 'var(--text)', whiteSpace: 'pre-wrap',
        animation: translation ? 'fadeIn .3s ease' : 'none',
      }}>
        {loading && (
          <div style={{ color: 'var(--text3)' }}>
            <LoadingDots />
            {retrying && <span style={{ marginLeft: 10, fontSize: 12 }}>Model đang load, đang thử lại...</span>}
          </div>
        )}
        {!loading && error && <span style={{ color: 'var(--coral)', fontSize: 13 }}>⚠ {error}</span>}
        {!loading && !error && translation}
        {!loading && !error && !translation && (
          <span style={{ color: 'var(--text3)' }}>Bản dịch sẽ hiển thị ở đây...</span>
        )}
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginTop: 10, paddingTop: 10, borderTop: '0.5px solid var(--border)',
      }}>
        <span style={{ fontSize: 12, color: 'var(--text3)' }}>
          {translation ? `${translation.length} ký tự` : '—'}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          {translation && (
            <Btn small variant="ghost" onClick={handleSpeak}>
              {speaking ? '⏹ Dừng' : '🔊 Đọc'}
            </Btn>
          )}
          <Btn small variant="ghost" onClick={handleCopy} disabled={!translation}>
            {copied ? '✓ Đã sao chép' : '⎘ Sao chép'}
          </Btn>
        </div>
      </div>
    </Panel>
  );
}
