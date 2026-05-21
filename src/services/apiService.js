import { ANTHROPIC_KEY } from '../constants';

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL    = 'llama-3.3-70b-versatile'; // model mạnh nhất của Groq, miễn phí

async function callGroq(systemPrompt, userPrompt) {
  const res = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${ANTHROPIC_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.3,
      max_tokens: 1000,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user',   content: userPrompt   },
      ],
    }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || `Groq API lỗi ${res.status}`);
  return data.choices?.[0]?.message?.content?.trim() ?? '';
}

// ── Dịch thuật ────────────────────────────────────────────────────────────────
export async function translateText(text, srcLangName, tgtLangName) {
  return callGroq(
    `You are an expert multilingual translator supporting 200+ languages. Respond with ONLY the translated text, no explanation, no quotes.`,
    `Translate from ${srcLangName} to ${tgtLangName}:\n\n${text}`
  );
}

// ── Phân tích NLP ─────────────────────────────────────────────────────────────
export async function analyzeWithClaude(text, srcLangName, translation) {
  try {
    const raw = await callGroq(
      `You are an NLP analysis system. Respond ONLY with valid JSON, no markdown, no explanation.
Format: {"sentiment":"positive|neutral|negative","sentiment_score":0.95,"domain":"general|technical|legal|medical|casual|news|academic","entities":["entity1"],"key_phrases":["phrase1"],"formality":"formal|informal|neutral","complexity":"simple|medium|complex"}`,
      `Analyze this ${srcLangName} text:\n"${text}"\n\nTranslation: "${translation}"`
    );
    return JSON.parse(raw.replace(/```json|```/g, '').trim());
  } catch {
    return fallbackAnalysis(text);
  }
}

function fallbackAnalysis(text) {
  const words = text.trim().split(/\s+/);
  return {
    sentiment: 'neutral', sentiment_score: 0.5, domain: 'general',
    entities: [], key_phrases: words.slice(0, 3),
    formality: 'neutral',
    complexity: words.length > 30 ? 'complex' : words.length > 10 ? 'medium' : 'simple',
  };
}