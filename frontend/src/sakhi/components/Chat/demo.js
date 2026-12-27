// Local demo only. Replace this function when the team agrees on its API.
const SENSITIVE_KEYWORD_NUMBER =
  /(?:otp|m?pin|cvv|cvc|pass(?:word|code)|card\s*(?:no|number|#)?|acc(?:ount)?\s*(?:no|number|#)?|a\/c(?:\s*no)?|ifsc|aadha?r|pan\s*(?:no|number)?|ఓటీపీ|పిన్|పాస్‌?వర్డ్|ఖాతా|ఆధార్|కార్డు|ओटीपी|पिन|पासवर्ड|खाता|आधार|कार्ड)\s*(?:is|no|num(?:ber)?|code|[:#=-])?\s*(?:is\s*)?(?:\d[\s-]*){3,}/i

const CARD_OR_GROUPED_SENSITIVE = /(?<![₹\d])(?:\d[\s-]){3,}\d{3,}(?!\d)|(?<!\d)\d{4}[\s-]\d{4}[\s-]\d{4}(?:[\s-]\d{4})?(?!\d)/

const PAN_PATTERN = /\b[A-Z]{5}\d{4}[A-Z]\b/i
const IFSC_PATTERN = /\b[A-Z]{4}0[A-Z0-9]{6}\b/i

const CURRENCY_CONTEXT_BEFORE = /(?:₹|rs\.?|inr|rupees?)\s*$/i
const CURRENCY_CONTEXT_AFTER = /^\s*(?:rs\.?|inr|rupees?|\/-|per\s+month|a\s+month|monthly|రూపాయలు|రూ\.|रुपये|रुपए|₹)/i

export function containsSensitiveInfo(text) {
  if (!text) return false
  if (PAN_PATTERN.test(text) || IFSC_PATTERN.test(text)) return true
  if (SENSITIVE_KEYWORD_NUMBER.test(text)) return true
  if (CARD_OR_GROUPED_SENSITIVE.test(text)) return true

  // Check long unbroken digit sequences (9-19 digits: phone/account/Aadhaar/card)
  // while permitting financial amounts explicitly tagged with currency.
  const longDigits = /\b\d{9,19}\b/g
  let match
  while ((match = longDigits.exec(text)) !== null) {
    const before = text.slice(Math.max(0, match.index - 12), match.index)
    const after = text.slice(match.index + match[0].length, match.index + match[0].length + 14)
    if (CURRENCY_CONTEXT_BEFORE.test(before) || CURRENCY_CONTEXT_AFTER.test(after)) {
      continue
    }
    return true
  }

  return false
}

export function replyTo(text, lang) {
  const topic = /sav|budget|money|పొదుపు|बचत/i.test(text) ? 0 :
    /loan|scam|రుణ|లొన్|లోన్|लोन|ऋण/i.test(text) ? 1 :
    /scheme|business|పథక|వ్యాపార|योजना|कारोबार/i.test(text) ? 2 : 3
  const replies = {
    en: ['Try the Money planner on the home page. Enter a monthly amount and the number of months to see the total.', 'Loan verification is unavailable in this demo. Please leave out account numbers and one-time codes.', 'The demo has two example topics, starting a business and skills training. Live scheme matching isn’t connected yet.', 'I can show sample replies about schemes, savings or loans. Which would you like to explore?'],
    te: ['హోమ్‌లో ఆర్థిక ప్రణాళిక తెరవండి. నెలవారీ పొదుపు, నెలల సంఖ్య ఇస్తే మొత్తం చూడవచ్చు.', 'ఈ డెమోలో రుణ ఆఫర్‌ను తనిఖీ చేయలేము. ఖాతా నంబర్ లేదా ఓటీపీ ఇవ్వకండి.', 'వ్యాపారం ప్రారంభించడం, నైపుణ్య శిక్షణ నమూనా అంశాలు. పథకాల ఎంపిక ఇంకా అందుబాటులో లేదు.', 'పథకాలు, పొదుపు లేదా రుణాల గురించి నమూనా జవాబులు చూడవచ్చు. ఏది కావాలి?'],
    hi: ['होम पर बजट प्लानर खोलें। कुल बचत देखने के लिए मासिक राशि और महीनों की संख्या भरें।', 'इस डेमो में लोन ऑफ़र की जाँच उपलब्ध नहीं है। खाता नंबर या ओटीपी न लिखें।', 'कारोबार शुरू करना और कौशल प्रशिक्षण दो उदाहरण हैं। योजना मिलान अभी उपलब्ध नहीं है।', 'मैं योजनाओं, बचत या लोन के बारे में नमूना जवाब दिखा सकती हूँ। आप क्या देखना चाहेंगी?']
  }
  return (replies[lang] || replies.en)[topic]
}

export const privacyNotice = {
  en: 'Message hidden for privacy. Never enter OTPs, PINs, card numbers, or account details.',
  te: 'గోప్యత కోసం సందేశం దాచబడింది. OTP, PIN, కార్డు లేదా ఖాతా వివరాలు ఇవ్వకండి.',
  hi: 'गोपनीयता के लिए संदेश छिपाया गया। OTP, PIN, कार्ड या खाते की जानकारी न दें।'
}

export const labels = {
  en: ['What’s on your mind?', 'Back to home', 'Clear chat', 'Clear this conversation?', 'Send', 'Demo · Sample replies only', 'Ask Sakhi…'],
  te: ['ఏం తెలుసుకోవాలనుకుంటున్నారు?', 'హోమ్‌కు తిరిగి వెళ్ళండి', 'చాట్ తొలగించండి', 'ఈ సంభాషణను తొలగించాలా?', 'పంపండి', 'డెమో · నమూనా జవాబులు మాత్రమే', 'సఖిని అడగండి…'],
  hi: ['आप क्या जानना चाहती हैं?', 'होम पर जाएँ', 'चैट हटाएँ', 'यह बातचीत हटाएँ?', 'भेजें', 'डेमो · केवल नमूना जवाब', 'सखी से पूछें…']
}
