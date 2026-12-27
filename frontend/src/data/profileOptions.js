// Stable internal IDs independent of display language.
export const INDIAN_STATES = [
  { id: 'andhra-pradesh', en: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్', hi: 'आंध्र प्रदेश' },
  { id: 'arunachal-pradesh', en: 'Arunachal Pradesh', te: 'అరుణాచల్ ప్రదేశ్', hi: 'अरुणाचल प्रदेश' },
  { id: 'assam', en: 'Assam', te: 'అస్సాం', hi: 'असम' },
  { id: 'bihar', en: 'Bihar', te: 'బిహార్', hi: 'बिहार' },
  { id: 'chhattisgarh', en: 'Chhattisgarh', te: 'ఛత్తీస్‌గఢ్', hi: 'छत्तीसगढ़' },
  { id: 'goa', en: 'Goa', te: 'గోవా', hi: 'गोवा' },
  { id: 'gujarat', en: 'Gujarat', te: 'గుజరాత్', hi: 'गुजरात' },
  { id: 'haryana', en: 'Haryana', te: 'హరియాణా', hi: 'हरियाणा' },
  { id: 'himachal-pradesh', en: 'Himachal Pradesh', te: 'హిమాచల్ ప్రదేశ్', hi: 'हिमाचल प्रदेश' },
  { id: 'jharkhand', en: 'Jharkhand', te: 'ఝార్ఖండ్', hi: 'झारखंड' },
  { id: 'karnataka', en: 'Karnataka', te: 'కర్ణాటక', hi: 'कर्नाटक' },
  { id: 'kerala', en: 'Kerala', te: 'కేరళ', hi: 'केरल' },
  { id: 'madhya-pradesh', en: 'Madhya Pradesh', te: 'మధ్యప్రదేశ్', hi: 'मध्य प्रदेश' },
  { id: 'maharashtra', en: 'Maharashtra', te: 'మహారాష్ట్ర', hi: 'महाराष्ट्र' },
  { id: 'manipur', en: 'Manipur', te: 'మణిపూర్', hi: 'मणिपुर' },
  { id: 'meghalaya', en: 'Meghalaya', te: 'మేఘాలయ', hi: 'मेघालय' },
  { id: 'mizoram', en: 'Mizoram', te: 'మిజోరం', hi: 'मिज़ोरम' },
  { id: 'nagaland', en: 'Nagaland', te: 'నాగాలాండ్', hi: 'नागालैंड' },
  { id: 'odisha', en: 'Odisha', te: 'ఒడిశా', hi: 'ओडिशा' },
  { id: 'punjab', en: 'Punjab', te: 'పంజాబ్', hi: 'पंजाब' },
  { id: 'rajasthan', en: 'Rajasthan', te: 'రాజస్థాన్', hi: 'राजस्थान' },
  { id: 'sikkim', en: 'Sikkim', te: 'సిక్కిం', hi: 'सिक्किम' },
  { id: 'tamil-nadu', en: 'Tamil Nadu', te: 'తమిళనాడు', hi: 'तमिलनाडु' },
  { id: 'telangana', en: 'Telangana', te: 'తెలంగాణ', hi: 'తెలంగాణ' },
  { id: 'tripura', en: 'Tripura', te: 'త్రిపుర', hi: 'त्रिपुरा' },
  { id: 'uttar-pradesh', en: 'Uttar Pradesh', te: 'ఉత్తరప్రదేశ్', hi: 'उत्तर प्रदेश' },
  { id: 'uttarakhand', en: 'Uttarakhand', te: 'उत्तराखंड', hi: 'उत्तराखंड' },
  { id: 'west-bengal', en: 'West Bengal', te: 'పశ్చిమ బెంగాల్', hi: 'पश्चिम बंगाल' },
  { id: 'andaman-nicobar', en: 'Andaman and Nicobar Islands', te: 'అండమాన్ నికోబార్ దీవులు', hi: 'अंडमान और निकोबार द्वीपसमूह' },
  { id: 'chandigarh', en: 'Chandigarh', te: 'చండీగఢ్', hi: 'चंडीगढ़' },
  { id: 'dadra-daman-diu', en: 'Dadra and Nagar Haveli and Daman and Diu', te: 'దాద్రా నగర్ హవేలీ, దమన్ దీవ్', hi: 'दादरा और नगर हवेली और दमन और दीव' },
  { id: 'delhi', en: 'Delhi', te: 'ఢిల్లీ', hi: 'दिल्ली' },
  { id: 'jammu-kashmir', en: 'Jammu and Kashmir', te: 'జమ్మూ కశ్మీర్', hi: 'जम्मू और कश्मीर' },
  { id: 'ladakh', en: 'Ladakh', te: 'లడఖ్', hi: 'लद्दाख' },
  { id: 'lakshadweep', en: 'Lakshadweep', te: 'లక్షద్వీప్', hi: 'लक्षद्वीप' },
  { id: 'puducherry', en: 'Puducherry', te: 'పుదుచ్చేరి', hi: 'पुदुचेरी' },
]

export const OCCUPATION_IDS = [
  'software-it',
  'healthcare',
  'salaried',
  'entrepreneur',
  'business-owner',
  'freelancer',
  'student',
  'homemaker',
  'farmer',
  'self-employed',
  'daily-wage',
  'looking-for-work',
  'retired',
  'custom',
]

export const GOAL_IDS = [
  'start-business',
  'expand-business',
  'build-savings',
  'emergency-fund',
  'find-schemes',
  'learn-skill',
  'fund-education',
  'retirement',
  'farm-equipment',
  'custom',
]

export const INCOME_IDS = ['0-9999', '10000-24999', '25000-49999', '50000-plus', 'skip']
export const BANK_IDS = ['yes', 'no', 'skip']

export function getStateLabel(stateId, lang = 'en') {
  const match = INDIAN_STATES.find(s => s.id === stateId)
  return match?.[lang] || match?.en || stateId || ''
}

export function getOccupationLabel(profile, t) {
  if (!profile?.occupation) return ''
  if (profile.occupation === 'custom') return profile.customOccupation || t('options.other')
  return t(`options.occupations.${profile.occupation}`)
}

export function getGoalLabel(profile, t) {
  if (!profile?.goal) return ''
  if (profile.goal === 'custom') return profile.customGoal || t('options.other')
  return t(`options.goals.${profile.goal}`)
}

export function getIncomeLabel(incomeId, t) {
  if (!incomeId) return ''
  return t(`options.income.${incomeId}`)
}

export function getBankLabel(bankId, t) {
  if (!bankId) return ''
  return t(`options.bank.${bankId}`)
}

export function calculateProfileCompletion(profile) {
  if (!profile) return 0
  const checks = [
    Boolean(profile.name?.trim()),
    Boolean(profile.age),
    Boolean(profile.state),
    Boolean(profile.occupation && (profile.occupation !== 'custom' || profile.customOccupation?.trim())),
    Boolean(profile.income),
    Boolean(profile.bank),
    Boolean(profile.goal && (profile.goal !== 'custom' || profile.customGoal?.trim())),
  ]
  return Math.round((checks.filter(Boolean).length / checks.length) * 100)
}
