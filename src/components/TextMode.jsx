import React from 'react';
import { Panel, SectionLabel, LangSelect, Btn } from './UI';
import { LANGUAGES, EXAMPLES } from '../constants';
import OutputPanel from './OutputPanel';

export default function TextMode({ srcLang, setSrcLang, tgtLang, setTgtLang, onTranslate, translation, loading, error, retrying }) {
  const [text, setText] = React.useState('');

  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === 'Enter') onTranslate(text, srcLang, tgtLang);
  };

  const handleExample = () => {
    const ex = EXAMPLES[Math.floor(Math.random() * EXAMPLES.length)];
    setText(ex.text);
    setSrcLang(ex.lang);
  };

  const handleSwap = () => {
    setSrcLang(tgtLang);
    setTgtLang(srcLang);
    if (translation) setText(translation);
  };

  return (
    <div style={{ animation: 'fadeIn .2s ease' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        {/* Source */}
        <Panel>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <SectionLabel>Ngôn ngữ nguồn</SectionLabel>
            <LangSelect value={srcLang} onChange={setSrcLang} langs={LANGUAGES} />
          </div>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Nhập văn bản cần dịch... (Ctrl+Enter để dịch)"
            style={{
              width: '100%', border: 'none', outline: 'none', resize: 'none',
              fontSize: 14, lineHeight: 1.75, minHeight: 140,
              color: 'var(--text)', background: 'transparent',
            }}
          />
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginTop: 10, paddingTop: 10, borderTop: '0.5px solid var(--border)',
          }}>
            <span style={{ fontSize: 12, color: 'var(--text3)' }}>{text.length} ký tự</span>
            <Btn small variant="ghost" onClick={() => setText('')}>✕ Xóa</Btn>
          </div>
        </Panel>

        {/* Output */}
        <OutputPanel
          translation={translation} loading={loading} error={error} retrying={retrying}
          tgtLang={tgtLang} onTgtLangChange={setTgtLang}
        />
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <Btn onClick={() => onTranslate(text, srcLang, tgtLang)} disabled={loading || !text.trim()}>
          {loading ? 'Đang dịch...' : '⇄ Dịch ngay'}
        </Btn>
        <button
          onClick={handleSwap}
          style={{
            background: 'var(--surface2)', border: '0.5px solid var(--border)',
            borderRadius: '50%', width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, cursor: 'pointer',
          }}
          title="Hoán đổi"
        >⇄</button>
        <Btn variant="ghost" onClick={handleExample}>✨ Ví dụ</Btn>
      </div>
    </div>
  );
}
