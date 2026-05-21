import React, { useState } from 'react';
import Header from './components/Header';
import ModeSelector from './components/ModeSelector';
import TextMode from './components/TextMode';
import ImageMode from './components/ImageMode';
import SpeechMode from './components/SpeechMode';
import AnalyzeMode from './components/AnalyzeMode';
import { useTranslator } from './hooks/useTranslator';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const [mode, setMode]       = useState('translate');
  const [srcLang, setSrcLang] = useState('eng_Latn');
  const [tgtLang, setTgtLang] = useState('vie_Latn');

  const { translation, analysis, loading, error, retrying, translate } = useTranslator();
  const { theme, toggle } = useTheme();

  const sharedProps = { srcLang, setSrcLang, tgtLang, setTgtLang, onTranslate: translate, translation, loading, error, retrying };

  const handleModeChange = (m) => { setMode(m); };

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: '2rem 1.25rem' }}>
      <Header theme={theme} onToggleTheme={toggle} />
      <ModeSelector mode={mode} onChange={handleModeChange} />

      {mode === 'translate' && <TextMode {...sharedProps} />}
      {mode === 'image'     && <ImageMode {...sharedProps} />}
      {mode === 'speech'    && <SpeechMode {...sharedProps} />}
      {mode === 'analyze'   && <AnalyzeMode {...sharedProps} analysis={analysis} />}
    </div>
  );
}
