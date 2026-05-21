import React from 'react';
import { Panel, SectionLabel, LangSelect, Btn } from './UI';
import { LANGUAGES } from '../constants';
import { useSpeechToText } from '../hooks/useSpeech';
import OutputPanel from './OutputPanel';

export default function SpeechMode({ srcLang, setSrcLang, tgtLang, setTgtLang, onTranslate, translation, loading, error, retrying }) {
  const srcInfo = LANGUAGES.find(l => l.code === srcLang);
  const { listening, transcript, error: sttError, isSupported, start, stop, setTranscript } = useSpeechToText();

  const handleMic = () => {
    if (listening) { stop(); return; }
    start(srcInfo?.speech ?? 'vi-VN');
  };

  return (
    <div style={{ animation: 'fadeIn .2s ease' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>

        {/* Left: mic input */}
        <Panel>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <SectionLabel>Giọng nói đầu vào</SectionLabel>
            <LangSelect value={srcLang} onChange={setSrcLang} langs={LANGUAGES} />
          </div>

          {!isSupported && (
            <div style={{ color: 'var(--coral)', fontSize: 13, marginBottom: 10 }}>
              ⚠ Trình duyệt không hỗ trợ. Dùng Chrome hoặc Edge.
            </div>
          )}

          {/* Mic button */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 0' }}>
            <button
              onClick={handleMic}
              disabled={!isSupported}
              style={{
                width: 80, height: 80, borderRadius: '50%', border: 'none',
                background: listening ? 'var(--coral)' : 'var(--accent)',
                color: '#fff', fontSize: 32, cursor: 'pointer',
                boxShadow: listening ? '0 0 0 12px rgba(220,38,38,.2)' : '0 0 0 0px transparent',
                transition: 'all .3s',
                animation: listening ? 'pulse 1.5s infinite' : 'none',
              }}
            >
              🎙️
            </button>
            <div style={{ marginTop: 12, fontSize: 13, color: 'var(--text2)', fontWeight: 600 }}>
              {listening ? '🔴 Đang nghe... (click để dừng)' : 'Click để nói'}
            </div>
            {sttError && <div style={{ color: 'var(--coral)', fontSize: 12, marginTop: 6 }}>{sttError}</div>}
          </div>

          {/* Transcript editable */}
          <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 4, fontWeight: 700, textTransform: 'uppercase' }}>
            Văn bản nhận dạng — có thể chỉnh sửa:
          </div>
          <textarea
            value={transcript}
            onChange={e => setTranscript(e.target.value)}
            placeholder="Nói vào mic, văn bản sẽ xuất hiện ở đây..."
            style={{
              width: '100%', border: '0.5px solid var(--border2)', outline: 'none',
              borderRadius: 8, resize: 'none', fontSize: 14, lineHeight: 1.6,
              minHeight: 90, padding: '8px', color: 'var(--text)', background: 'var(--surface2)',
            }}
          />
        </Panel>

        {/* Right: output with TTS built into OutputPanel */}
        <OutputPanel
          translation={translation} loading={loading} error={error} retrying={retrying}
          tgtLang={tgtLang} onTgtLangChange={setTgtLang}
        />
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <Btn
          onClick={() => onTranslate(transcript, srcLang, tgtLang)}
          disabled={loading || !transcript.trim()}
        >
          {loading ? 'Đang dịch...' : '⇄ Dịch giọng nói'}
        </Btn>
        <Btn variant="ghost" onClick={() => setTranscript('')} disabled={!transcript}>
          ✕ Xóa
        </Btn>
      </div>
    </div>
  );
}
