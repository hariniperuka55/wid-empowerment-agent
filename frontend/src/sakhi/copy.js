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
  findDesc: [
    'Explore government schemes suited to your work, education and family goals.',
    'మీ పని, చదువు, కుటుంబ లక్ష్యాలకు తగిన ప్రభుత్వ పథకాలను తెలుసుకోండి.',
    'अपने काम, शिक्षा और परिवार के लक्ष्यों के अनुसार सरकारी योजनाएँ खोजें।'
  ],
  save: ['Plan my savings', 'పొదుపు ప్రణాళిక', 'बचत की योजना'],
  saveDesc: [
    'Set a target, check your monthly surplus and map out a clear savings timeline.',
    'లక్ష్యాన్ని పెట్టుకుని, నెలవారీ పొదుపు మరియు స్పష్టమైన సమయ ప్రణాళిక చూడండి.',
    'लक्ष्य तय करें, मासिक बचत जाँचें और साफ़ समय-सीमा बनाएँ।'
  ],
  check: ['Check a loan offer', 'రుణ ఆఫర్ తనిఖీ', 'लोन ऑफ़र जाँचें'],
  checkDesc: [
    'Spot common warning signs before sharing details, fees or sensitive codes.',
    'వివరాలు, ఫీజులు లేదా ఓటీపీ పంచుకునే ముందు హెచ్చరిక సంకేతాలను గుర్తించండి.',
    'जानकारी, फ़ीस या कोड देने से पहले धोखाधड़ी के संकेतों की पहचान करें।'
  ],
  helpSubtitle: [
    'Clear guidance for everyday financial decisions',
    'రోజువారీ ఆర్థిక నిర్ణయాలకు స్పష్టమైన మార్గదర్శనం',
    'रोज़मर्रा के आर्थिक फ़ैसलों के लिए साफ़ मार्गदर्शन'
  ],
  ctaEyebrow: ['Get started', 'ప్రారంభించండి', 'शुरुआत करें'],
  ctaTitle: [
    'Build your next chapter with clarity.',
    'మీ తదుపరి అడుగును స్పష్టతతో వేయండి.',
    'स्पष्टता के साथ अपना अगला कदम बढ़ाएँ।'
  ],
  ctaDesc: [
    'Create a demo profile to explore personalised schemes, savings tools and financial safety checklists in your language.',
    'మీ భాషలో వ్యక్తిగత పథకాలు, పొదుపు సాధనాలు మరియు ఆర్థిక భద్రతా తనిఖీలను చూడటానికి డెమో ప్రొఫైల్ రూపొందించండి.',
    'अपनी भाषा में योजनाएँ, बचत प्लानर और वित्तीय सुरक्षा जाँच देखने के लिए डेमो प्रोफ़ाइल बनाएँ।'
  ],
  ctaPrimary: ['Start your journey', 'మీ ప్రయాణం ప్రారంభించండి', 'अपनी शुरुआत करें'],
  privacyNote: [
    'Your privacy comes first. Demo mode stores no personal or banking details.',
    'మీ గోప్యతకు ప్రథమ ప్రాధాన్యం. డెమోలో వ్యక్తిగత లేదా బ్యాంకు వివరాలు సేవ్ కావు.',
    'आपकी गोपनीयता सबसे पहले है। डेमो में कोई निजी या बैंक जानकारी सेव नहीं होती।'
  ],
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
