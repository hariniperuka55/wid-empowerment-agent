// Each row contains English, Telugu and Hindi in that order.
const rows = {
  howTitle: [
    'How Sakhi Works',
    'సఖి ఎలా పనిచేస్తుంది',
    'सखी कैसे काम करती है'
  ],

  howSubtitle: [
    'Three simple steps to get started',
    'ప్రారంభించడానికి మూడు సులభమైన దశలు',
    'शुरुआत करने के तीन आसान कदम'
  ],

  stepOne: [
    'Tell us about yourself',
    'మీ గురించి చెప్పండి',
    'अपने बारे में बताएं'
  ],

  stepOneDesc: [
    'Share your goals and financial needs in your own language.',
    'మీ లక్ష్యాలు మరియు ఆర్థిక అవసరాలను మీ భాషలో చెప్పండి.',
    'अपने लक्ष्य और आर्थिक जरूरतें अपनी भाषा में बताएं।'
  ],

  stepTwo: [
    'Discover your options',
    'మీ అవకాశాలను తెలుసుకోండి',
    'अपने विकल्प जानें'
  ],

  stepTwoDesc: [
    'Explore government schemes and financial plans suited to you.',
    'మీకు అనువైన ప్రభుత్వ పథకాలు మరియు ఆర్థిక ప్రణాళికలను తెలుసుకోండి.',
    'अपने लिए उपयुक्त सरकारी योजनाएँ और वित्तीय विकल्प जानें।'
  ],

  stepThree: [
    'Take the next step',
    'తదుపరి అడుగు వేయండి',
    'अगला कदम उठाएं'
  ],

  stepThreeDesc: [
    'Get a personalised checklist of documents and application steps.',
    'అవసరమైన పత్రాలు మరియు దరఖాస్తు దశల జాబితాను పొందండి.',
    'ज़रूरी दस्तावेज़ों और आवेदन के चरणों की सूची पाएं।'
  ],
  home: ['Home', 'హోమ్', 'होम'],
  schemes: ['Schemes', 'పథకాలు', 'योजनाएँ'],
  plan: ['Money planner', 'ఆర్థిక ప్రణాళిక', 'बजट प्लानर'],
  about: ['About', 'మా గురించి', 'परिचय'],
  login: ['Log in', 'లాగిన్', 'लॉग इन'],
  first: ['Your goals.', 'మీ లక్ష్యాలు.', 'आपके लक्ष्य।'],
  next: ['Your next step.', 'మీ తదుపరి అడుగు.', 'आपका अगला कदम।'],
  description: ['Find government schemes, plan your savings and get answers in your language.', 'ప్రభుత్వ పథకాలను కనుగొనండి, పొదుపు కోసం ప్రణాళిక వేసుకోండి. మీ భాషలోనే సమాధానాలు పొందండి.', 'सरकारी योजनाएँ खोजें, बचत की योजना बनाएँ और अपनी भाषा में जवाब पाएँ।'],
  explore: ['Explore schemes', 'పథకాలు చూడండి', 'योजनाएँ देखें'],
  chat: ['Ask Sakhi', 'సఖిని అడగండి', 'सखी से पूछें'],
  help: ['How can we help?', 'మీకు ఏ సహాయం కావాలి?', 'हम कैसे मदद करें?'],
  find: ['Find a scheme', 'పథకం వెతకండి', 'योजना खोजें'],
  save: ['Plan my savings', 'పొదుపు ప్రణాళిక', 'बचत की योजना'],
  check: ['Check a loan offer', 'రుణ ఆఫర్ తనిఖీ', 'लोन ऑफ़र जाँचें'],
  info: ['Sakhi helps women in India explore government schemes and plan their savings in English, Telugu and Hindi.', 'సఖి ద్వారా మహిళలు ఇంగ్లీష్, తెలుగు, హిందీలో ప్రభుత్వ పథకాల గురించి తెలుసుకోవచ్చు, పొదుపు ప్రణాళిక వేసుకోవచ్చు.', 'सखी की मदद से महिलाएँ अंग्रेज़ी, तेलुगु और हिन्दी में सरकारी योजनाएँ खोज सकती हैं और बचत की योजना बना सकती हैं।'],
  pending: ['Phone login is not connected yet. You can explore the site without signing in.', 'ఫోన్ లాగిన్ ఇంకా అందుబాటులో లేదు. లాగిన్ లేకుండా సైట్ చూడవచ్చు.', 'फ़ोन लॉग इन अभी उपलब्ध नहीं है। आप बिना लॉग इन किए साइट देख सकती हैं।'],
  demo: ['Preview only. Choose a topic to try a sample conversation.', 'ఇది నమూనా మాత్రమే. ఒక అంశాన్ని ఎంచుకోండి.', 'यह डेमो है। बातचीत के लिए एक विषय चुनें।'],
  topics: ['Sample topics only. Scheme matching is coming soon.', 'ఇవి నమూనా అంశాలు. పథకాల ఎంపిక త్వరలో అందుబాటులోకి వస్తుంది.', 'ये उदाहरण हैं। योजना मिलान जल्द उपलब्ध होगा।'],
  business: ['Starting a business', 'వ్యాపారం ప్రారంభించడం', 'कारोबार शुरू करना'],
  training: ['Skills and training', 'నైపుణ్యాలు, శిక్షణ', 'कौशल और प्रशिक्षण'],
  unavailable: ['This preview cannot verify a loan offer. Please don’t enter personal or banking details.', 'ఈ నమూనాలో రుణ ఆఫర్ తనిఖీ చేయలేము. వ్యక్తిగత లేదా బ్యాంకు వివరాలు ఇవ్వకండి.', 'इस डेमो में लोन ऑफ़र की जाँच उपलब्ध नहीं है। व्यक्तिगत या बैंक की जानकारी न दें।'],
  monthly: ['Monthly savings (₹)', 'నెలవారీ పొదుపు (₹)', 'मासिक बचत (₹)'],
  months: ['Number of months', 'నెలల సంఖ్య', 'महीनों की संख्या'],
  total: ['Total without interest', 'వడ్డీ లేకుండా మొత్తం', 'बिना ब्याज के कुल राशि'],
  close: ['Close', 'మూసివేయండి', 'बंद करें'],
  language: ['Language', 'భాష', 'भाषा'],
  menu: ['Menu', 'మెనూ', 'मेन्यू'],
  pageTitle: [
    'Sakhi | Your Financial Companion',
    'సఖి | మీ ఆర్థిక సహచరి',
    'सखी | आपकी आर्थिक साथी'
  ]
}
export const languages = { en: 'English', te: 'తెలుగు', hi: 'हिन्दी' }
export function getCopy(language) {
  const found = Object.keys(languages).indexOf(language)
  const index = found >= 0 ? found : 0
  return Object.fromEntries(Object.entries(rows).map(([key, values]) => [key, values[index] ?? values[0]]))
}
