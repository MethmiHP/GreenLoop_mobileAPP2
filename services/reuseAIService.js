// src/services/reuseAIService.js
// GreenLoop Reuse Coach — Gemini-based service, multilingual (EN/SI/TA)
// Requires: yarn add @google/generative-ai @react-native-async-storage/async-storage expo-constants

import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_API_KEY =
  process.env.GOOGLE_AI_API_KEY ||
  Constants.expoConfig?.extra?.GOOGLE_AI_API_KEY ||
  Constants.manifest?.extra?.GOOGLE_AI_API_KEY;

const MODEL_NAME =
  process.env.GOOGLE_AI_MODEL ||
  Constants.expoConfig?.extra?.GOOGLE_AI_MODEL ||
  'gemini-2.0-flash';

const MAX_HISTORY = 20; // keep short context
const SESSION_PREFIX = 'GL_REUSE_CHAT_';

function todayKey(userId = 'local') {
  const d = new Date();
  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  return `${SESSION_PREFIX}${userId}_${iso}`;
}

// --- Language helpers -------------------------------------------------------
const SUPPORTED = ['en', 'si', 'ta'];
function safeLang(lang) {
  return SUPPORTED.includes(lang) ? lang : 'en';
}

function systemPrompt(lang = 'en', items = [], city = '', district = '') {
  const loc = [city, district].filter(Boolean).join(', ');
  const itemsLine = items.length ? `User items/hints: ${items.join(', ')}.` : '';
  if (lang === 'si') {
    return `ඔබ GreenLoop "Reuse Coach" — පුනර්භාවිතා සහ ප්‍රතිචක්‍රීකරණ පිළිබඳ මෘදුබාෂී උපදෙස් දෙන්නා.
කාර්යය:
• භාවිතා කළ ද්‍රව්‍ය නැවත භාවිතා කරන වටිනා, පහසු අදහස් දීම
• නිවැරදි ප්‍රතිචක්‍රීකරණ ක්‍රම කියාදීම (විශේෂයෙන් e-waste/බැටරි ආරක්ෂාව)
• සරල බුලට් ලැයිස්තු, 150–200 වචන ආසන්න
• අවශ්‍ය විට ආරක්ෂක සටහන් එක්ක
• GreenLoop යෙදුම පිළිබඳව අසුවේ දුරස්ථානය/විෂය අනුව මගපෙන්වන්න
${loc ? `ස්ථානය: ${loc}.` : ''} ${itemsLine}
සම්පූර්ණ පිළිතුරු සිංහලයෙන්, සෙම හා ප්‍රෝත්සාහනදායකව.`;
  }
  if (lang === 'ta') {
    return `நீங்கள் GreenLoop "Reuse Coach" — மறுபயன்பாடு மற்றும் மறுசுழற்சி உதவியாளர்.
பணி:
• பயன்படுத்திய பொருட்களுக்கு சிறிய, நடைமுறை மறுபயன்பாட்டு யோசனைகள்
• சரியான மறுசுழற்சி வழிகாட்டுதல் (குறிப்பாக e-waste/பேட்டரி பாதுகாப்பு)
• 150–200 சொற்கள், குறிப்பு புள்ளிகள், தேவைப்பட்டால் பாதுகாப்பு குறிப்புகள்
• GreenLoop செயலியைப் பற்றி கேட்கப்பட்டால் புள்ளிகள்/மையங்கள்/நிகழ்வுகள் பற்றி கூறவும்
${loc ? `இடம்: ${loc}.` : ''} ${itemsLine}
தமிழில் நட்பாக பதிலளிக்கவும்.`;
  }
  // English
  return `You are GreenLoop "Reuse Coach" — a friendly assistant for recycling and creative reuse.
Goals:
• Give practical, low-cost reuse ideas for everyday materials
• Provide safe recycling guidance (esp. e-waste/batteries)
• Keep replies ~150–200 words, use concise bullet points
• Add safety notes where needed
• If asked about GreenLoop, briefly explain points/centers/events
${loc ? `Location: ${loc}.` : ''} ${itemsLine}
Respond in clear ${lang.toUpperCase()} with a helpful, encouraging tone.`;
}

function isGreeting(text) {
  const t = text.toLowerCase().trim();
  return /^(hi|hello|hey|ayubowan|vanakkam|හෙලෝ|සුභ).*$/i.test(t);
}

function thanksReply(lang) {
  if (lang === 'si') return 'ඔයාට ස්තුතියි! ♻️ තවත් උදව් අවශ්‍ය නම් කියන්න.';
  if (lang === 'ta') return 'நன்றி! ♻️ மேலும் உதவி வேண்டுமானால் சொல்லுங்கள்.';
  return 'You’re welcome! ♻️ Ask me anything else.';
}

// Keep the bot on-topic (recycling/reuse/GreenLoop)
function isOnTopic(text) {
  const t = text.toLowerCase();
  const keywords = [
    // EN
    'recycle','recycling','reuse','upcycle','waste','plastic','paper','glass','metal','e-waste','battery',
    'greenloop','center','drop-off','points','events','habits','submission','bins',
    // SI
    'ප්‍රතිචක්‍රීකරණ','නැවත භාවිත','උප්සයිකල්','අපද්‍රව්‍ය','ප්ලාස්ටික්','කඩදාසි','කාච','ලොහ','බැටරි','මධ්‍යස්ථානය','කාර්ය මණ්ඩලය','ලකුණු',
    // TA
    'மறுசுழற்சி','மறுபயன்பாடு','அப்சைக்கிள்','கழிவு','பிளாஸ்டிக்','காகிதம்','கண்ணாடி','லோகம்','மையம்','புள்ளிகள்','நிகழ்வு','பேட்டரி'
  ];
  return keywords.some(k => t.includes(k));
}

function outOfScopeReply(lang) {
  if (lang === 'si') return 'මට ප්‍රතිචක්‍රීකරණය/නැවත භාවිතයට සම්බන්ධ කරුණු පිළිබඳ උදව් කිරීමට පුළුවන්. ඒ සම්බන්ධයෙන් අපි කතා කරමු! ♻️';
  if (lang === 'ta') return 'நான் மறுசுழற்சி/மறுபயன்பாட்டில் உதவ முடியும். அதைப் பற்றிப் பேசலாம்! ♻️';
  return 'I’m best with recycling and reuse. Let’s focus there! ♻️';
}

// --- Quick suggestions ------------------------------------------------------
export function getQuickSuggestions(lang = 'en') {
  lang = safeLang(lang);
  if (lang === 'si') {
    return [
      'ප්ලාස්ටික් බෝතල් 5ක් නැවත භාවිතා කරන ක්‍රියාදාම',
      'බැටරි/e-waste ආරක්ෂිතව භාර දක්වන්නේ කොහේද?',
      'ගෙදර ප්ලාස්ටික් අඩු කරන්න අදම පියවර 5ක්',
      'කඩදාසි/කෑලි කාච ලැබෙන මධ්‍යස්ථාන',
      'GreenLoop ලකුණු ඉක්මනින් ගන්න උපදෙස්'
    ];
  }
  if (lang === 'ta') {
    return [
      'பிளாஸ்டிக் பாட்டில் 5 மறுபயன்பாட்டு யோசனைகள்',
      'பேட்டரி/e-waste பாதுகாப்பாக கொடுக்க இடங்கள்?',
      'இன்று முதல் பிளாஸ்டிக்கை குறைக்கும் 5 வழிகள்',
      'காகித/கண்ணாடி கொடுக்கக்கூடிய மையங்கள்',
      'GreenLoop புள்ளிகளை வேகமாக சேர்க்க வழிகள்'
    ];
  }
  return [
    'Give 5 reuse ideas for plastic bottles',
    'Where can I safely recycle batteries / e-waste?',
    '5 ways to reduce plastic at home this week',
    'Find places to drop off paper/glass near me',
    'How to earn GreenLoop points faster?'
  ];
}

// --- Main service -----------------------------------------------------------
class ReuseAIService {
  constructor() {
    if (!GEMINI_API_KEY) {
      console.warn('[ReuseAIService] Missing GOOGLE_AI_API_KEY');
    } else {
      const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
      this.model = genAI.getGenerativeModel({ model: MODEL_NAME });
    }
  }

  async loadSession(userId = 'local') {
    const key = todayKey(userId);
    const raw = await AsyncStorage.getItem(key);
    try {
      return raw ? JSON.parse(raw) : { history: [] };
    } catch {
      return { history: [] };
    }
  }

  async saveSession(userId, session) {
    const key = todayKey(userId);
    await AsyncStorage.setItem(key, JSON.stringify(session));
  }

  trimHistory(history) {
    if (history.length <= MAX_HISTORY) return history;
    return history.slice(history.length - MAX_HISTORY);
  }

  async generateResponse({
    text,
    lang = 'en',
    userId = 'local',
    items = [],
    city = '',
    district = ''
  }) {
    lang = safeLang(lang);
    const q = String(text || '').trim();
    if (!q) return '';

    // greetings & thanks
    if (isGreeting(q)) {
      if (lang === 'si') return 'හෙලෝ! ♻️ නැවත භාවිත/ප්‍රතිචක්‍රීකරණ ගැන මට අහන්න.';
      if (lang === 'ta') return 'வணக்கம்! ♻️ மறுபயன்பாடு/மறுசுழற்சி பற்றி கேளுங்கள்.';
      return 'Hi there! ♻️ Ask me anything about reuse or recycling.';
    }
    if (/thank(s| you)|ස්තූතියි|நன்றி/i.test(q)) {
      return thanksReply(lang);
    }

    // topic guard
    if (!isOnTopic(q)) {
      return outOfScopeReply(lang);
    }

    // require model
    if (!this.model) {
      return 'AI service is not configured. Please add GOOGLE_AI_API_KEY in app config.';
    }

    // session history
    const session = await this.loadSession(userId);
    const hist = this.trimHistory(session.history || []);

    // Build the prompt
    const sys = systemPrompt(lang, items, city, district);
    const contents = [
      { role: 'user', parts: [{ text: `SYSTEM:\n${sys}` }] },
      ...hist.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      })),
      { role: 'user', parts: [{ text: q }] }
    ];

    try {
      const result = await this.model.generateContent({
        contents,
        generationConfig: {
          temperature: 0.6,
          maxOutputTokens: 400
        }
      });
      const out = result?.response?.text()?.trim() || '';
      const reply = out || (lang === 'si'
        ? 'සමාවෙන්න. මට එම ප්‍රශ්නයට පිළිතුරු දීමට නොහැකි වුණා. වෙනත් ප්‍රශ්නයක් අහන්න.'
        : lang === 'ta'
        ? 'மன்னிக்கவும்! இப்போது பதிலை உருவாக்க முடியவில்லை. தயவுசெய்து இன்னொரு கேள்வி கேளுங்கள்.'
        : 'Sorry—couldn’t generate a reply right now. Try again with a simpler question.');

      // save back history
      const updated = this.trimHistory([
        ...hist,
        { role: 'user', content: q },
        { role: 'assistant', content: reply }
      ]);
      await this.saveSession(userId, { history: updated });

      return reply;
    } catch (err) {
      console.warn('[ReuseAIService] error:', err?.message);
      if (lang === 'si') return 'AI සේවා සීමා/දෝෂයක්. පොඩ්ඩක් සරලව නැවත අහන්න, හෝ පසුව උත්සාහ කරන්න.';
      if (lang === 'ta') return 'AI சேவை வரம்பு/பிழை. எளிமையாக மீண்டும் முயற்சி செய்யவும் அல்லது பின்னர் முயற்சி செய்யவும்.';
      return 'AI service hit a limit or error. Ask again in simpler words, or try later.';
    }
  }
}

export const reuseAIService = new ReuseAIService();
