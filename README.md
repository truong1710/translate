# 🌐 Multilingual NLP Translator v2

Phiên bản 2 — không cần backend, chạy hoàn toàn trên trình duyệt.

## Tính năng
| Tính năng | Công nghệ |
|-----------|-----------|
| Dịch 200 ngôn ngữ | NLLB-200 (Meta) qua HuggingFace API |
| OCR nhận dạng chữ từ ảnh | Tesseract.js (offline, chạy trong browser) |
| Chụp ảnh trực tiếp từ camera | Web Camera API |
| Nói vào mic → văn bản | Web Speech API (SpeechRecognition) |
| Đọc kết quả dịch | Web Speech API (SpeechSynthesis) |
| Phân tích NLP nâng cao | Claude API (Anthropic) |
| Dark mode | CSS Variables + localStorage |

## Cài đặt

### Bước 1 — Thêm API keys vào src/constants.js
```js
export const HF_TOKEN      = 'hf_...';       // huggingface.co/settings/tokens (miễn phí)
export const ANTHROPIC_KEY = 'sk-ant-...';   // console.anthropic.com (tùy chọn)
```

### Bước 2 — Cài và chạy
```bash
npm install
npm start
```
Mở http://localhost:3000

## Lưu ý
- **HuggingFace token**: Đăng ký tại huggingface.co → Settings → Tokens → New token (Read). Miễn phí.
- **NLLB-200**: Lần đầu gọi API model sẽ load ~30-60s. Lần sau nhanh hơn. App tự retry.
- **Web Speech API**: Chỉ hoạt động trên Chrome / Edge. Firefox không hỗ trợ SpeechRecognition.
- **Camera**: Cần HTTPS hoặc localhost để truy cập camera.
- **Tesseract OCR**: Chạy offline trong browser, hỗ trợ 10 ngôn ngữ (en, vi, zh, ja, ko, fr, de, es, ar, ru).
- **Claude API**: Tùy chọn — nếu không có key vẫn dùng được, chỉ mất tính năng NLP Analysis nâng cao.

## Cấu trúc
```
src/
├── App.jsx                    # Component chính
├── constants.js               # API keys, danh sách 50 ngôn ngữ, NLLB codes
├── index.js / index.css
├── services/
│   └── apiService.js          # HuggingFace NLLB + Claude API
├── hooks/
│   ├── useTranslator.js       # Logic dịch + retry
│   ├── useSpeech.js           # STT + TTS
│   └── useTheme.js            # Dark mode
└── components/
    ├── Header.jsx
    ├── ModeSelector.jsx
    ├── UI.jsx                 # Btn, Badge, Panel, LangSelect...
    ├── OutputPanel.jsx        # Panel kết quả + nút đọc/sao chép
    ├── TextMode.jsx           # Chế độ dịch văn bản
    ├── ImageMode.jsx          # Upload ảnh + Camera + OCR
    ├── SpeechMode.jsx         # Mic input + hiển thị transcript
    └── AnalyzeMode.jsx        # Dịch + phân tích NLP đầy đủ
```
