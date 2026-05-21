import { useState, useCallback } from 'react';
import { translateText, analyzeWithClaude } from '../services/apiService';
import { getLang } from '../constants';

export function useTranslator() {
  const [translation, setTranslation] = useState('');
  const [analysis, setAnalysis]       = useState(null);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState(null);

  const translate = useCallback(async (text, srcLang, tgtLang, withAnalysis = false) => {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setTranslation('');
    setAnalysis(null);

    try {
      const srcName = getLang(srcLang)?.name ?? srcLang;
      const tgtName = getLang(tgtLang)?.name ?? tgtLang;

      const result = await translateText(text, srcName, tgtName);
      setTranslation(result);

      if (withAnalysis) {
        const nlp = await analyzeWithClaude(text, srcName, result);
        setAnalysis(nlp);
      }
    } catch (err) {
      setError(err.message || 'Lỗi kết nối API. Kiểm tra API key.');
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setTranslation(''); setAnalysis(null); setError(null);
  }, []);

  return { translation, analysis, loading, error, retrying: false, translate, reset };
}
