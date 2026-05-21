// NLLB-200 language codes (flores200 format)
export const LANGUAGES = [
  { code: 'vie_Latn', name: 'Tiếng Việt',        flag: '🇻🇳', speech: 'vi-VN' },
  { code: 'eng_Latn', name: 'English',            flag: '🇬🇧', speech: 'en-US' },
  { code: 'zho_Hans', name: '中文 (简体)',         flag: '🇨🇳', speech: 'zh-CN' },
  { code: 'zho_Hant', name: '中文 (繁體)',         flag: '🇹🇼', speech: 'zh-TW' },
  { code: 'jpn_Jpan', name: '日本語',             flag: '🇯🇵', speech: 'ja-JP' },
  { code: 'kor_Hang', name: '한국어',             flag: '🇰🇷', speech: 'ko-KR' },
  { code: 'fra_Latn', name: 'Français',           flag: '🇫🇷', speech: 'fr-FR' },
  { code: 'deu_Latn', name: 'Deutsch',            flag: '🇩🇪', speech: 'de-DE' },
  { code: 'spa_Latn', name: 'Español',            flag: '🇪🇸', speech: 'es-ES' },
  { code: 'arb_Arab', name: 'العربية',            flag: '🇸🇦', speech: 'ar-SA' },
  { code: 'rus_Cyrl', name: 'Русский',            flag: '🇷🇺', speech: 'ru-RU' },
  { code: 'por_Latn', name: 'Português',          flag: '🇧🇷', speech: 'pt-BR' },
  { code: 'tha_Thai', name: 'ภาษาไทย',           flag: '🇹🇭', speech: 'th-TH' },
  { code: 'hin_Deva', name: 'हिन्दी',             flag: '🇮🇳', speech: 'hi-IN' },
  { code: 'ind_Latn', name: 'Bahasa Indonesia',   flag: '🇮🇩', speech: 'id-ID' },
  { code: 'nld_Latn', name: 'Nederlands',         flag: '🇳🇱', speech: 'nl-NL' },
  { code: 'ita_Latn', name: 'Italiano',           flag: '🇮🇹', speech: 'it-IT' },
  { code: 'tur_Latn', name: 'Türkçe',             flag: '🇹🇷', speech: 'tr-TR' },
  { code: 'pol_Latn', name: 'Polski',             flag: '🇵🇱', speech: 'pl-PL' },
  { code: 'ukr_Cyrl', name: 'Українська',         flag: '🇺🇦', speech: 'uk-UA' },
  { code: 'swe_Latn', name: 'Svenska',            flag: '🇸🇪', speech: 'sv-SE' },
  { code: 'nor_Latn', name: 'Norsk',              flag: '🇳🇴', speech: 'no-NO' },
  { code: 'dan_Latn', name: 'Dansk',              flag: '🇩🇰', speech: 'da-DK' },
  { code: 'fin_Latn', name: 'Suomi',              flag: '🇫🇮', speech: 'fi-FI' },
  { code: 'ell_Grek', name: 'Ελληνικά',           flag: '🇬🇷', speech: 'el-GR' },
  { code: 'ces_Latn', name: 'Čeština',            flag: '🇨🇿', speech: 'cs-CZ' },
  { code: 'ron_Latn', name: 'Română',             flag: '🇷🇴', speech: 'ro-RO' },
  { code: 'hun_Latn', name: 'Magyar',             flag: '🇭🇺', speech: 'hu-HU' },
  { code: 'bul_Cyrl', name: 'Български',          flag: '🇧🇬', speech: 'bg-BG' },
  { code: 'hrv_Latn', name: 'Hrvatski',           flag: '🇭🇷', speech: 'hr-HR' },
  { code: 'slk_Latn', name: 'Slovenčina',         flag: '🇸🇰', speech: 'sk-SK' },
  { code: 'cat_Latn', name: 'Català',             flag: '🏴', speech: 'ca-ES' },
  { code: 'heb_Hebr', name: 'עברית',              flag: '🇮🇱', speech: 'he-IL' },
  { code: 'ben_Beng', name: 'বাংলা',              flag: '🇧🇩', speech: 'bn-BD' },
  { code: 'urd_Arab', name: 'اردو',               flag: '🇵🇰', speech: 'ur-PK' },
  { code: 'fas_Arab', name: 'فارسی',              flag: '🇮🇷', speech: 'fa-IR' },
  { code: 'msa_Latn', name: 'Bahasa Melayu',      flag: '🇲🇾', speech: 'ms-MY' },
  { code: 'tgl_Latn', name: 'Filipino',           flag: '🇵🇭', speech: 'fil-PH' },
  { code: 'swh_Latn', name: 'Kiswahili',          flag: '🇰🇪', speech: 'sw-KE' },
  { code: 'amh_Ethi', name: 'አማርኛ',              flag: '🇪🇹', speech: 'am-ET' },
  { code: 'hau_Latn', name: 'Hausa',              flag: '🇳🇬', speech: 'ha-NG' },
  { code: 'yor_Latn', name: 'Yorùbá',             flag: '🇳🇬', speech: 'yo-NG' },
  { code: 'zul_Latn', name: 'isiZulu',            flag: '🇿🇦', speech: 'zu-ZA' },
  { code: 'afr_Latn', name: 'Afrikaans',          flag: '🇿🇦', speech: 'af-ZA' },
  { code: 'tam_Taml', name: 'தமிழ்',             flag: '🇮🇳', speech: 'ta-IN' },
  { code: 'tel_Telu', name: 'తెలుగు',             flag: '🇮🇳', speech: 'te-IN' },
  { code: 'mar_Deva', name: 'मराठी',              flag: '🇮🇳', speech: 'mr-IN' },
  { code: 'guj_Gujr', name: 'ગુજરાતી',           flag: '🇮🇳', speech: 'gu-IN' },
  { code: 'kan_Knda', name: 'ಕನ್ನಡ',              flag: '🇮🇳', speech: 'kn-IN' },
  { code: 'mal_Mlym', name: 'മലയാളം',             flag: '🇮🇳', speech: 'ml-IN' },
];

export const MODES = [
  { id: 'translate', label: 'Dịch văn bản',   icon: '⇄' },
  { id: 'image',     label: 'Ảnh / Camera',   icon: '📷' },
  { id: 'speech',    label: 'Giọng nói',       icon: '🎙️' },
  { id: 'analyze',   label: 'Phân tích NLP',  icon: '📊' },
];

export const EXAMPLES = [
  { text: 'Artificial intelligence is transforming the world of technology.', lang: 'eng_Latn' },
  { text: 'Trí tuệ nhân tạo đang cách mạng hóa cách con người tương tác với công nghệ.', lang: 'vie_Latn' },
  { text: '机器学习算法可以从大量数据中自动学习。', lang: 'zho_Hans' },
  { text: 'La technologie de traduction automatique aide les gens à communiquer.', lang: 'fra_Latn' },
  { text: 'Die natürliche Sprachverarbeitung ermöglicht Computern menschliche Sprache zu verstehen.', lang: 'deu_Latn' },
  { text: 'الذكاء الاصطناعي يغير العالم بشكل جذري.', lang: 'arb_Arab' },
];

// ⚠️ Thay bằng keys thật của bạn
// HuggingFace không cần nữa
export const ANTHROPIC_KEY   = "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";  // console.anthropic.com



export const getLang   = (code) => LANGUAGES.find(l => l.code === code);
