// Local demo only. Replace this function when the team agrees on its API.
export function replyTo(text, lang) {
  const topic = /sav|budget|money|పొదుపు|बचत/i.test(text) ? 0 :
    /loan|scam|రుణ|లొన్|लोन|ऋण/i.test(text) ? 1 :
    /scheme|business|పథక|వ్యాపార|योजना|कारोबार/i.test(text) ? 2 : 3
  const replies = {
    en: ['Try the Money planner on the home page. Enter a monthly amount and the number of months to see the total.', 'Loan verification is unavailable in this demo. Please leave out account numbers and one-time codes.', 'The demo has two example topics, starting a business and skills training. Live scheme matching isn’t connected yet.', 'I can show sample replies about schemes, savings or loans. Which would you like to explore?'],
    te: ['హోమ్‌లో ఆర్థిక ప్రణాళిక తెరవండి. నెలవారీ పొదుపు, నెలల సంఖ్య ఇస్తే మొత్తం చూడవచ్చు.', 'ఈ డెమోలో రుణ ఆఫర్‌ను తనిఖీ చేయలేము. ఖాతా నంబర్ లేదా ఓటీపీ ఇవ్వకండి.', 'వ్యాపారం ప్రారంభించడం, నైపుణ్య శిక్షణ నమూనా అంశాలు. పథకాల ఎంపిక ఇంకా అందుబాటులో లేదు.', 'పథకాలు, పొదుపు లేదా రుణాల గురించి నమూనా జవాబులు చూడవచ్చు. ఏది కావాలి?'],
    hi: ['होम पर बजट प्लानर खोलें। कुल बचत देखने के लिए मासिक राशि और महीनों की संख्या भरें।', 'इस डेमो में लोन ऑफ़र की जाँच उपलब्ध नहीं है। खाता नंबर या ओटीपी न लिखें।', 'कारोबार शुरू करना और कौशल प्रशिक्षण दो उदाहरण हैं। योजना मिलान अभी उपलब्ध नहीं है।', 'मैं योजनाओं, बचत या लोन के बारे में नमूना जवाब दिखा सकती हूँ। आप क्या देखना चाहेंगी?']
  }
  return replies[lang][topic]
}

export const labels = {
  en: ['What’s on your mind?', 'Back to home', 'Clear chat', 'Clear this conversation?', 'Send', 'Demo · Sample replies only', 'Ask Sakhi…'],
  te: ['ఏం తెలుసుకోవాలనుకుంటున్నారు?', 'హోమ్‌కు తిరిగి వెళ్ళండి', 'చాట్ తొలగించండి', 'ఈ సంభాషణను తొలగించాలా?', 'పంపండి', 'డెమో · నమూనా జవాబులు మాత్రమే', 'సఖిని అడగండి…'],
  hi: ['आप क्या जानना चाहती हैं?', 'होम पर जाएँ', 'चैट हटाएँ', 'यह बातचीत हटाएँ?', 'भेजें', 'डेमो · केवल नमूना जवाब', 'सखी से पूछें…']
}
