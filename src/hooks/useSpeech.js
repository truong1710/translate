import { useState, useRef, useCallback } from 'react';

// ── Speech-to-Text ────────────────────────────────────────────────────────────
export function useSpeechToText() {
  const [listening, setListening]   = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError]           = useState(null);
  const recRef = useRef(null);

  const isSupported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;

  const start = useCallback((langCode) => {
    if (!isSupported) { setError('Trình duyệt không hỗ trợ nhận diện giọng nói'); return; }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRecognition();
    rec.lang = langCode || 'vi-VN';
    rec.continuous = false;
    rec.interimResults = true;

    rec.onstart  = () => { setListening(true); setError(null); };
    rec.onend    = () => setListening(false);
    rec.onerror  = (e) => { setError(`Lỗi: ${e.error}`); setListening(false); };
    rec.onresult = (e) => {
      const t = Array.from(e.results).map(r => r[0].transcript).join('');
      setTranscript(t);
    };

    recRef.current = rec;
    rec.start();
  }, [isSupported]);

  const stop = useCallback(() => {
    recRef.current?.stop();
    setListening(false);
  }, []);

  const clear = useCallback(() => setTranscript(''), []);

  return { listening, transcript, error, isSupported, start, stop, clear, setTranscript };
}

// ── Text-to-Speech ────────────────────────────────────────────────────────────
export function useTextToSpeech() {
  const [speaking, setSpeaking] = useState(false);

  const isSupported = 'speechSynthesis' in window;

  const speak = useCallback((text, langCode) => {
    if (!isSupported || !text) return;
    window.speechSynthesis.cancel();
    const utt  = new SpeechSynthesisUtterance(text);
    utt.lang   = langCode || 'vi-VN';
    utt.rate   = 0.95;
    utt.pitch  = 1;

    // Chọn giọng phù hợp ngôn ngữ nếu có
    const voices = window.speechSynthesis.getVoices();
    const match  = voices.find(v => v.lang.startsWith(langCode?.split('-')[0] ?? 'vi'));
    if (match) utt.voice = match;

    utt.onstart = () => setSpeaking(true);
    utt.onend   = () => setSpeaking(false);
    utt.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utt);
  }, [isSupported]);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  return { speaking, isSupported, speak, stop };
}
