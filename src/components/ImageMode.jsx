import React, { useState, useRef, useCallback } from 'react';
import Tesseract from 'tesseract.js';
import { Panel, SectionLabel, LangSelect, Btn } from './UI';
import { LANGUAGES } from '../constants';
import OutputPanel from './OutputPanel';

export default function ImageMode({ srcLang, setSrcLang, tgtLang, setTgtLang, onTranslate, translation, loading, error, retrying }) {
  const [image, setImage]         = useState(null);       // base64 preview
  const [ocrText, setOcrText]     = useState('');
  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [cameraOn, setCameraOn]   = useState(false);
  const [captured, setCaptured]   = useState(false);

  const fileRef   = useRef();
  const videoRef  = useRef();
  const canvasRef = useRef();
  const streamRef = useRef();

  // ── Upload file ──────────────────────────────────────────────────────────
  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      setImage(e.target.result);
      setCaptured(false);
      runOCR(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  }, []);

  // ── Camera ───────────────────────────────────────────────────────────────
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      videoRef.current.play();
      setCameraOn(true);
      setCaptured(false);
      setImage(null);
      setOcrText('');
    } catch {
      alert('Không thể truy cập camera. Kiểm tra quyền truy cập.');
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    setCameraOn(false);
  };

  const capturePhoto = () => {
    const video  = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width  = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL('image/jpeg');
    setImage(dataUrl);
    setCaptured(true);
    stopCamera();
    runOCR(dataUrl);
  };

  // ── OCR ──────────────────────────────────────────────────────────────────
  const runOCR = async (src) => {
    setOcrLoading(true);
    setOcrProgress(0);
    setOcrText('');
    try {
      const result = await Tesseract.recognize(src, 'eng+vie+chi_sim+jpn+kor+fra+deu+spa+ara+rus', {
        logger: m => { if (m.status === 'recognizing text') setOcrProgress(Math.round(m.progress * 100)); },
      });
      setOcrText(result.data.text.trim());
    } catch {
      setOcrText('');
      alert('OCR thất bại, thử ảnh rõ hơn.');
    } finally {
      setOcrLoading(false);
      setOcrProgress(0);
    }
  };

  return (
    <div style={{ animation: 'fadeIn .2s ease' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>

        {/* Left: image input */}
        <Panel>
          <SectionLabel>Ảnh chứa văn bản</SectionLabel>

          {/* Upload drop zone */}
          {!cameraOn && !image && (
            <div
              onClick={() => fileRef.current.click()}
              onDrop={handleDrop}
              onDragOver={e => e.preventDefault()}
              style={{
                border: '2px dashed var(--border2)', borderRadius: 10,
                padding: '32px 16px', textAlign: 'center', cursor: 'pointer',
                color: 'var(--text3)', fontSize: 14, marginBottom: 10,
                transition: 'border-color .15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border2)')}
            >
              <div style={{ fontSize: 32, marginBottom: 8 }}>📁</div>
              <div>Kéo thả ảnh vào đây hoặc <span style={{ color: 'var(--accent)', fontWeight: 600 }}>click để chọn</span></div>
              <div style={{ fontSize: 12, marginTop: 4 }}>JPG, PNG, WEBP...</div>
            </div>
          )}

          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }}
            onChange={e => handleFile(e.target.files[0])} />

          {/* Camera preview */}
          {cameraOn && (
            <div style={{ marginBottom: 10, borderRadius: 10, overflow: 'hidden', position: 'relative' }}>
              <video ref={videoRef} style={{ width: '100%', borderRadius: 10, display: 'block' }} />
              <Btn onClick={capturePhoto} style={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)' }} variant="accent">
                📸 Chụp
              </Btn>
            </div>
          )}
          <canvas ref={canvasRef} style={{ display: 'none' }} />

          {/* Image preview */}
          {image && (
            <div style={{ marginBottom: 10, borderRadius: 10, overflow: 'hidden' }}>
              <img src={image} alt="preview" style={{ width: '100%', maxHeight: 220, objectFit: 'contain', borderRadius: 10, background: 'var(--surface2)' }} />
            </div>
          )}

          {/* Camera toggle */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
            {!cameraOn
              ? <Btn small variant="ghost" onClick={startCamera}>📷 Mở Camera</Btn>
              : <Btn small variant="danger" onClick={stopCamera}>✕ Đóng Camera</Btn>
            }
            {image && <Btn small variant="ghost" onClick={() => { setImage(null); setOcrText(''); setCaptured(false); }}>🗑 Xóa ảnh</Btn>}
          </div>

          {/* OCR progress */}
          {ocrLoading && (
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 4 }}>Đang nhận dạng chữ... {ocrProgress}%</div>
              <div style={{ height: 4, background: 'var(--surface2)', borderRadius: 99 }}>
                <div style={{ height: '100%', width: `${ocrProgress}%`, background: 'var(--accent)', borderRadius: 99, transition: 'width .3s' }} />
              </div>
            </div>
          )}

          {/* OCR result editable */}
          {ocrText && (
            <>
              <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 4, fontWeight: 700, textTransform: 'uppercase' }}>
                Văn bản nhận dạng được — có thể chỉnh sửa:
              </div>
              <textarea
                value={ocrText}
                onChange={e => setOcrText(e.target.value)}
                style={{
                  width: '100%', border: '0.5px solid var(--border2)', outline: 'none',
                  borderRadius: 8, resize: 'none', fontSize: 13, lineHeight: 1.6,
                  minHeight: 80, padding: '8px', color: 'var(--text)', background: 'var(--surface2)',
                }}
              />
            </>
          )}
        </Panel>

        {/* Right: output */}
        <div>
          <div style={{ marginBottom: 10 }}>
            <SectionLabel>Dịch sang</SectionLabel>
            <LangSelect value={tgtLang} onChange={setTgtLang} langs={LANGUAGES} />
          </div>
          <OutputPanel
            translation={translation} loading={loading} error={error} retrying={retrying}
            tgtLang={tgtLang} onTgtLangChange={setTgtLang}
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <LangSelect value={srcLang} onChange={setSrcLang} langs={LANGUAGES} />
        <span style={{ fontSize: 13, color: 'var(--text3)' }}>→</span>
        <Btn
          onClick={() => onTranslate(ocrText, srcLang, tgtLang)}
          disabled={loading || !ocrText.trim() || ocrLoading}
        >
          {loading ? 'Đang dịch...' : '⇄ Dịch văn bản từ ảnh'}
        </Btn>
      </div>
    </div>
  );
}
