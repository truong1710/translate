import React from 'react';
import { Panel, SectionLabel, LangSelect, Btn, Badge } from './UI';
import { LANGUAGES, EXAMPLES } from '../constants';
import OutputPanel from './OutputPanel';

const sentimentColor = { positive: 'green', negative: 'coral', neutral: 'teal' };

function Metric({ label, value, color }) {
  return (
    <div style={{ background: 'var(--surface2)', borderRadius: 8, padding: '10px 12px' }}>
      <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 15, fontWeight: 700, color: color ?? 'var(--text)' }}>{value ?? '—'}</div>
    </div>
  );
}

export default function AnalyzeMode({ srcLang, setSrcLang, tgtLang, setTgtLang, onTranslate, translation, loading, error, retrying, analysis }) {
  const [text, setText] = React.useState('');

  const handleExample = () => {
    const ex = EXAMPLES[Math.floor(Math.random() * EXAMPLES.length)];
    setText(ex.text); setSrcLang(ex.lang);
  };

  return (
    <div style={{ animation: 'fadeIn .2s ease' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        <Panel>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <SectionLabel>Văn bản phân tích</SectionLabel>
            <LangSelect value={srcLang} onChange={setSrcLang} langs={LANGUAGES} />
          </div>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Nhập văn bản để dịch và phân tích NLP..."
            style={{
              width: '100%', border: 'none', outline: 'none', resize: 'none',
              fontSize: 14, lineHeight: 1.75, minHeight: 140,
              color: 'var(--text)', background: 'transparent',
            }}
          />
        </Panel>
        <OutputPanel
          translation={translation} loading={loading} error={error} retrying={retrying}
          tgtLang={tgtLang} onTgtLangChange={setTgtLang}
        />
      </div>

      {/* Analysis result */}
      {analysis && (
        <Panel style={{ marginBottom: 12, animation: 'fadeIn .3s ease' }}>
          <SectionLabel>Kết quả phân tích NLP</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginBottom: 12 }}>
            <Metric label="Sentiment" value={analysis.sentiment} color={`var(--${sentimentColor[analysis.sentiment] ?? 'text'})`} />
            <Metric label="Độ tin cậy" value={analysis.sentiment_score ? Math.round(analysis.sentiment_score * 100) + '%' : '—'} />
            <Metric label="Domain" value={analysis.domain} />
            <Metric label="Độ phức tạp" value={analysis.complexity} />
          </div>

          {analysis.key_phrases?.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 6 }}>Key Phrases</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {analysis.key_phrases.map((p, i) => <Badge key={i} color="accent">{p}</Badge>)}
              </div>
            </div>
          )}
          {analysis.entities?.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 6 }}>Entities</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {analysis.entities.map((e, i) => <Badge key={i} color="coral">{e}</Badge>)}
              </div>
            </div>
          )}
          {analysis.formality && (
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>
              Văn phong: <strong style={{ color: 'var(--text)' }}>{analysis.formality}</strong>
            </div>
          )}
        </Panel>
      )}

      <div style={{ display: 'flex', gap: 8 }}>
        <Btn onClick={() => onTranslate(text, srcLang, tgtLang, true)} disabled={loading || !text.trim()}>
          {loading ? 'Đang phân tích...' : '📊 Dịch & Phân tích NLP'}
        </Btn>
        <Btn variant="ghost" onClick={handleExample}>✨ Ví dụ</Btn>
      </div>
    </div>
  );
}
