// Shared privacy filter for Sakhi chat surfaces.
// Protects OTPs, PINs, CVVs, card/Aadhaar/account numbers, PAN, IFSC, and phone numbers
// while allowing legitimate financial amounts (e.g., ₹50000, 50000 rupees, Rs 100000).

const SENSITIVE_KEYWORD_NUMBER =
  /(?:otp|m?pin|cvv|cvc|pass(?:word|code)|card\s*(?:no|number|#)?|acc(?:ount)?\s*(?:no|number|#)?|a\/c(?:\s*no)?|ifsc|aadha?r|pan\s*(?:no|number)?|ఓటీపీ|పిన్|పాస్‌?వర్డ్|ఖాతా|ఆధార్|కార్డు|ओटीपी|पिन|पासवर्ड|खाता|आधार|कार्ड)\s*(?:is|no|num(?:ber)?|code|[:#=-])?\s*(?:is\s*)?(?:\d[\s-]*){3,}/i

const CARD_OR_GROUPED_SENSITIVE =
  /(?<![₹\d])(?:\d[\s-]){3,}\d{3,}(?!\d)|(?<!\d)\d{4}[\s-]\d{4}[\s-]\d{4}(?:[\s-]\d{4})?(?!\d)/

const PAN_PATTERN = /\b[A-Z]{5}\d{4}[A-Z]\b/i
const IFSC_PATTERN = /\b[A-Z]{4}0[A-Z0-9]{6}\b/i

const CURRENCY_CONTEXT_BEFORE = /(?:₹|rs\.?|inr|rupees?)\s*$/i
const CURRENCY_CONTEXT_AFTER =
  /^\s*(?:rs\.?|inr|rupees?|\/-|per\s+month|a\s+month|monthly|రూపాయలు|రూ\.|रुपये|रुपए|₹)/i

export function containsSensitiveInfo(text) {
  if (!text) return false
  if (PAN_PATTERN.test(text) || IFSC_PATTERN.test(text)) return true
  if (SENSITIVE_KEYWORD_NUMBER.test(text)) return true
  if (CARD_OR_GROUPED_SENSITIVE.test(text)) return true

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
