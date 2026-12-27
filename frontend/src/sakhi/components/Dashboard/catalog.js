// Fictional records for the UI demo. Replace these with the agreed API response.
import {Laptop,Store,GraduationCap,Sprout,PiggyBank,ShieldPlus} from 'lucide-react'

export function catalog(L){
  return [
    [Laptop,1,L('Digital Skills Fellowship','డిజిటల్ నైపుణ్యాల ఫెలోషిప్','डिजिटल कौशल फेलोशिप'),
      L('Build practical software skills with a mentor.','మెంటర్‌తో సాఫ్ట్‌వేర్ నైపుణ్యాలు నేర్చుకోండి.','मार्गदर्शक के साथ सॉफ्टवेयर सीखें।'),
      L('Can you attend weekly training?','వారానికి ఒకసారి శిక్షణకు రాగలరా?','क्या आप साप्ताहिक प्रशिक्षण ले सकती हैं?'),
      L('Course details','కోర్సు వివరాలు','कोर्स की जानकारी')],
    [Store,2,L('Women in Business','వ్యాపారంలో మహిళలు','व्यवसाय में महिलाएँ'),
      L('Explore support for starting a small business.','చిన్న వ్యాపారం ప్రారంభించడానికి సహాయం పొందండి.','छोटा कारोबार शुरू करने के लिए सहायता खोजें।'),
      L('Do you run or plan to start a business?','మీరు వ్యాపారం చేస్తున్నారా లేదా ప్రారంభించాలనుకుంటున్నారా?','क्या आप कारोबार चलाती हैं या शुरू करना चाहती हैं?'),
      L('Business plan','వ్యాపార ప్రణాళిక','व्यापार योजना')],
    [GraduationCap,1,L('Higher Education Grant','ఉన్నత విద్య సహాయం','उच्च शिक्षा अनुदान'),
      L('Find help with college fees and study costs.','కాలేజీ ఫీజులు, చదువు ఖర్చులకు సహాయం.','कॉलेज की फीस और पढ़ाई के खर्च में मदद।'),
      L('Are you enrolled in college?','మీరు కాలేజీలో చదువుతున్నారా?','क्या आप कॉलेज में पढ़ती हैं?'),
      L('Admission letter','ప్రవేశ పత్రం','प्रवेश पत्र')],
    [Sprout,3,L('Farm Equipment Support','వ్యవసాయ పరికరాల సహాయం','कृषि उपकरण सहायता'),
      L('Explore support for farming tools.','వ్యవసాయ పరికరాలకు సహాయం పొందండి.','खेती के औज़ारों के लिए सहायता खोजें।'),
      L('Do you work on a farm?','మీరు వ్యవసాయం చేస్తారా?','क्या आप खेती करती हैं?'),
      L('Equipment quote','పరికరాల ధరల అంచనా','उपकरण का अनुमानित खर्च')],
    [PiggyBank,4,L('Savings Starter','పొదుపు ప్రారంభం','बचत की शुरुआत'),
      L('Learn how to build a savings habit.','పొదుపు చేయడం నేర్చుకోండి.','बचत की आदत बनाना सीखें।'),
      L('Would you like to join a budgeting class?','మీరు బడ్జెట్ తరగతిలో చేరాలనుకుంటున్నారా?','क्या आप बजट की कक्षा लेना चाहती हैं?'),
      L('Registration form','నమోదు ఫారం','पंजीकरण फ़ॉर्म')],
    [ShieldPlus,5,L('Family Health Cover','కుటుంబ ఆరోగ్య రక్షణ','परिवार स्वास्थ्य सुरक्षा'),
      L('Explore help with family healthcare costs.','కుటుంబ వైద్య ఖర్చులకు సహాయం.','परिवार के इलाज के खर्च में मदद।'),
      L('Are you looking for family coverage?','మీ కుటుంబానికి ఆరోగ్య బీమా కావాలా?','क्या आप परिवार के लिए स्वास्थ्य बीमा चाहती हैं?'),
      L('Household details','కుటుంబ వివరాలు','परिवार की जानकारी')]
  ].map(([Icon,category,name,benefit,question,document],id)=>({id,Icon,category,name,benefit,question,document}))
}

export function recommendations(profile){
  const job={'Software / IT professional':0,Student:2,Farmer:3,Entrepreneur:1,'Business owner':1,'Self-employed':1,Retired:5,'Looking for work':0}[profile.job]
  const goal=profile.goal==='Custom goal'?profile.custom:profile.goal
  const rules=[[/business|shop|వ్యాపార|दुकान|व्यापार|कारोबार/i,1],[/farm|వ్యవసాయ|खेती/i,3],[/skill|software|నైపుణ్య|कौशल/i,0],[/education|college|చదువు|पढ़ाई/i,2],[/health|ఆరోగ్య|स्वास्थ्य/i,5],[/sav|emergency|retire|పొదుపు|बचत/i,4]]
  const match=rules.find(([pattern])=>pattern.test(goal))?.[1]
  return [...new Set([job,match,4,0].filter(n=>n!==undefined))].slice(0,2)
}
