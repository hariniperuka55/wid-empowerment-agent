const states = [
  ['Andhra Pradesh','ఆంధ్రప్రదేశ్','आंध्र प्रदेश'],['Arunachal Pradesh','అరుణాచల్ ప్రదేశ్','अरुणाचल प्रदेश'],
  ['Assam','అస్సాం','असम'],['Bihar','బిహార్','बिहार'],['Chhattisgarh','ఛత్తీస్‌గఢ్','छत्तीसगढ़'],
  ['Goa','గోవా','गोवा'],['Gujarat','గుజరాత్','गुजरात'],['Haryana','హరియాణా','हरियाणा'],
  ['Himachal Pradesh','హిమాచల్ ప్రదేశ్','हिमाचल प्रदेश'],['Jharkhand','ఝార్ఖండ్','झारखंड'],
  ['Karnataka','కర్ణాటక','कर्नाटक'],['Kerala','కేరళ','केरल'],['Madhya Pradesh','మధ్యప్రదేశ్','मध्य प्रदेश'],
  ['Maharashtra','మహారాష్ట్ర','महाराष्ट्र'],['Manipur','మణిపూర్','मणिपुर'],['Meghalaya','మేఘాలయ','मेघालय'],
  ['Mizoram','మిజోరం','मिज़ोरम'],['Nagaland','నాగాలాండ్','नागालैंड'],['Odisha','ఒడిశా','ओडिशा'],
  ['Punjab','పంజాబ్','पंजाब'],['Rajasthan','రాజస్థాన్','राजस्थान'],['Sikkim','సిక్కిం','सिक्किम'],
  ['Tamil Nadu','తమిళనాడు','तमिलनाडु'],['Telangana','తెలంగాణ','तेलंगाना'],['Tripura','త్రిపుర','त्रिपुरा'],
  ['Uttar Pradesh','ఉత్తరప్రదేశ్','उत्तर प्रदेश'],['Uttarakhand','ఉత్తరాఖండ్','उत्तराखंड'],
  ['West Bengal','పశ్చిమ బెంగాల్','पश्चिम बंगाल'],
  ['Andaman and Nicobar Islands','అండమాన్ నికోబార్ దీవులు','अंडमान और निकोबार द्वीपसमूह'],
  ['Chandigarh','చండీగఢ్','चंडीगढ़'],['Dadra and Nagar Haveli and Daman and Diu','దాద్రా నగర్ హవేలీ, దమన్ దీవ్','दादरा और नगर हवेली और दमन और दीव'],
  ['Delhi','ఢిల్లీ','दिल्ली'],['Jammu and Kashmir','జమ్మూ కశ్మీర్','जम्मू और कश्मीर'],
  ['Ladakh','లడఖ్','लद्दाख'],['Lakshadweep','లక్షద్వీప్','लक्षद्वीप'],['Puducherry','పుదుచ్చేరి','पुदुचेरी']
]
const skip = ['Prefer not to say','చెప్పదలచుకోలేదు','बताना नहीं चाहती']
const other = ['Other','ఇతర','अन्य']
const income = ['₹0 – ₹9,999','₹10,000 – ₹24,999','₹25,000 – ₹49,999','₹50,000+'].map(x => [x,x,x])
export const groups = [
  [
    ['name',['Preferred name','మీ పేరు','आपका नाम']],
    ['age',['Age in years','వయస్సు (సంవత్సరాలు)','उम्र (वर्षों में)']],
    ['state',['State or union territory','రాష్ట్రం లేదా కేంద్రపాలిత ప్రాంతం','राज्य या केंद्र शासित प्रदेश'],states]
  ],
  [
    ['job',['Occupation','వృత్తి','पेशा'],[
      ['Student','విద్యార్థిని','छात्रा'],['Homemaker','గృహిణి','गृहिणी'],['Employed','ఉద్యోగిని','नौकरी'],
      ['Self-employed','స్వయం ఉపాధి','स्वरोज़गार'],['Farmer','రైతు','किसान'],['Looking for work','పని కోసం వెతుకుతున్నాను','काम की तलाश'],other,skip]],
    ['income',['Monthly household income','నెలవారీ కుటుంబ ఆదాయం','परिवार की मासिक आय'],[...income,skip]],
    ['bank',['Do you have a bank account?','మీకు బ్యాంకు ఖాతా ఉందా?','क्या आपका बैंक खाता है?'],[['Yes','ఉంది','हाँ'],['No','లేదు','नहीं'],skip]]
  ],
  [
    ['goal',['What would you like to do first?','ముందుగా మీరు ఏం చేయాలనుకుంటున్నారు?','आप पहले क्या करना चाहती हैं?'],[
      ['Start a business','వ్యాపారం ప్రారంభించాలి','कारोबार शुरू करना'],['Build my savings','పొదుపు పెంచుకోవాలి','बचत बढ़ाना'],
      ['Find government schemes','ప్రభుత్వ పథకాలు వెతకాలి','सरकारी योजनाएँ ढूँढना'],['Learn a new skill','కొత్త నైపుణ్యం నేర్చుకోవాలి','नया कौशल सीखना'],other]]
  ]
]
export const words = [
 ['About you','మీ గురించి','आपके बारे में'],['Work and income','పని, ఆదాయం','काम और आय'],['Your goals','మీ లక్ష్యాలు','आपके लक्ष्य'],['Review your profile','మీ వివరాలు సరిచూసుకోండి','अपनी जानकारी जाँचें'],
 ['Select','ఎంచుకోండి','चुनें'],['Back','వెనక్కి','पीछे'],['Next','తదుపరి','आगे'],['Review','సరిచూడండి','जाँचें'],['Open dashboard','డ్యాష్‌బోర్డ్ తెరవండి','डैशबोर्ड खोलें'],
 ['Demo only. Use sample details. Nothing is saved.','ఇది డెమో మాత్రమే. నమూనా వివరాలు వాడండి. వివరాలు సేవ్ కావు.','यह डेमो है। उदाहरण की जानकारी भरें। कुछ भी सेव नहीं होगा।'],
 ['Edit','మార్చండి','बदलें']
]

const jobs = groups[1][0][2]
jobs.splice(2,1,
 ['Software / IT professional','సాఫ్ట్‌వేర్ / ఐటీ నిపుణురాలు','सॉफ्टवेयर / आईटी पेशेवर'],
 ['Salaried employee','వేతన ఉద్యోగిని','वेतनभोगी कर्मचारी'],
 ['Entrepreneur','వ్యవస్థాపకురాలు','उद्यमी'],
 ['Business owner','వ్యాపార యజమాని','व्यवसाय की मालिक'],
 ['Freelancer','ఫ్రీలాన్సర్','फ्रीलांसर'],
 ['Daily wage worker','రోజువారీ కూలీ','दिहाड़ी कामगार'],
 ['Retired','పదవీ విరమణ చేశాను','सेवानिवृत्त'])
const goals = groups[2][0][2]
goals.splice(-1,1,
 ['Build an emergency fund','అత్యవసర నిధి ఏర్పాటు','आपातकालीन बचत'],
 ['Expand my business','వ్యాపారాన్ని విస్తరించాలి','कारोबार बढ़ाना'],
 ['Fund my education','చదువుకు డబ్బు కూడబెట్టాలి','पढ़ाई के लिए बचत'],
 ['Plan for retirement','పదవీ విరమణకు ప్రణాళిక','सेवानिवृत्ति की योजना'],
 ['Buy farming equipment','వ్యవసాయ పరికరాలు కొనాలి','खेती के उपकरण खरीदना'],
 ['Custom goal','నా సొంత లక్ష్యం','अपना लक्ष्य लिखें'])
export function describe(values,key,i) {
  if (key==='goal' && values.goal==='Custom goal') return values.custom || ''
  const item = groups.flat().find(row=>row[0]===key)?.[2]?.find(entry=>entry[0]===values[key])
  return item?.[i] ?? item?.[0] ?? values[key] ?? ''
}
