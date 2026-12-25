import {useState} from 'react'
import {ShieldCheck,RotateCcw,Phone,ExternalLink,AlertTriangle,Info} from 'lucide-react'
import './scam.css'

export default function ScamChecker({L}){
  const questions=[
    [L('Did they ask for your OTP, PIN or password?','మీ OTP, PIN లేదా పాస్‌వర్డ్ అడిగారా?','क्या उन्होंने आपका OTP, PIN या पासवर्ड माँगा?'),
     L('Never share these codes.','ఈ కోడ్‌లను ఎవరికీ చెప్పకండి.','ये कोड किसी को न दें।')],
    [L('Do they want a fee sent to a personal account before releasing the loan?','రుణం ఇవ్వడానికి ముందు వ్యక్తిగత ఖాతాకు ఫీజు పంపమన్నారా?','क्या लोन देने से पहले किसी निजी खाते में फीस माँगी गई?'),
     L('Do not transfer the fee.','ఫీజు పంపకండి.','फीस न भेजें।')],
    [L('Did they ask to see or control your screen?','మీ స్క్రీన్ చూడాలని లేదా నియంత్రించాలని అడిగారా?','क्या उन्होंने आपकी स्क्रीन देखने या नियंत्रित करने को कहा?'),
     L('Decline remote access.','రిమోట్ యాక్సెస్ ఇవ్వకండి.','रिमोट एक्सेस न दें।')],
    [L('Are they pressuring you to act immediately?','వెంటనే నిర్ణయం తీసుకోమని ఒత్తిడి చేస్తున్నారా?','क्या वे तुरंत फैसला लेने का दबाव डाल रहे हैं?'),
     L('Pause the conversation.','సంభాషణ ఆపండి.','बातचीत रोकें।')],
    [L('Did an unexpected message ask you to install a loan app from a link?','అనుకోకుండా వచ్చిన సందేశంలో లింక్ ద్వారా రుణ యాప్ ఇన్‌స్టాల్ చేయమన్నారా?','क्या अचानक आए संदेश में लिंक से लोन ऐप इंस्टॉल करने को कहा गया?'),
     L('Avoid the link and the download.','లింక్ తెరవకండి, డౌన్‌లోడ్ చేయకండి.','लिंक न खोलें और ऐप डाउनलोड न करें।')]
  ]
  const [answers,setAnswers]=useState({})
  const count=Object.keys(answers).length
  const flags=questions.filter((_,n)=>answers[n]===0)
  const uncertain=Object.values(answers).includes(2)
  const status=flags.length?'warning':count<questions.length?'pending':uncertain?'uncertain':'clear'
  const headings={
    pending:L('Your review','మీ సమీక్ష','आपकी समीक्षा'),
    warning:L('Pause before proceeding','ముందుకు వెళ్లే ముందు ఆగండి','आगे बढ़ने से पहले रुकें'),
    uncertain:L('More information needed','మరింత సమాచారం కావాలి','और जानकारी चाहिए'),
    clear:L('No listed signs reported','ఈ జాబితాలోని సంకేతాలు లేవు','सूची के संकेत नहीं मिले')
  }
  const choices=[L('Yes','అవును','हाँ'),L('No','కాదు','नहीं'),L('Not sure','తెలియదు','पता नहीं')]
  return <div className="risk">
    <div className="risk-intro">
      <ShieldCheck size={42}/>
      <div><h2>{L('Check a loan offer','రుణ ఆఫర్ తనిఖీ','लोन ऑफ़र जाँचें')}</h2>
      <p>{L('Answer five questions. No personal or bank details needed.','ఐదు ప్రశ్నలకు జవాబు ఇవ్వండి. వ్యక్తిగత లేదా బ్యాంకు వివరాలు అవసరం లేదు.','पाँच सवालों के जवाब दें। निजी या बैंक जानकारी की ज़रूरत नहीं है।')}</p></div>
    </div>
    <div className="risk-grid">
      <section>
        <div className="risk-row"><strong>{count} / {questions.length} · {L('Answered','జవాబులు','जवाब')}</strong>
          <button type="button" disabled={!count} onClick={()=>setAnswers({})}><RotateCcw size={16}/>{L('Start over','మళ్లీ మొదలు','फिर से शुरू करें')}</button></div>
        <progress value={count} max={questions.length} aria-label={L('Progress','పురోగతి','प्रगति')}/>
        {questions.map(([question,tip],n)=><fieldset key={n}>
          <legend>{n+1}. {question}</legend>
          <div className="risk-options">{choices.map((label,k)=><button type="button" key={k} aria-pressed={answers[n]===k}
            onClick={()=>setAnswers({...answers,[n]:k})}>{label}</button>)}</div>
          {answers[n]===0&&<strong className="risk-tip">{tip}</strong>}
        </fieldset>)}
      </section>
      <div>
        <section role="status" data-state={status}>
          <h3>{flags.length?<AlertTriangle/>:<Info/>}{headings[status]}</h3>
          {flags.length>0&&<ul>{flags.map(([,tip])=><li key={tip}>{tip}</li>)}</ul>}
          {status==='pending'&&<p>{L('Choose an answer for each question. Any warning signs will appear here.','ప్రతి ప్రశ్నకు జవాబు ఎంచుకోండి. హెచ్చరికలు ఇక్కడ కనిపిస్తాయి.','हर सवाल का जवाब चुनें। चेतावनियाँ यहाँ दिखेंगी।')}</p>}
          {status==='uncertain'&&<p>{L('Check the unanswered details before acting.','తెలియని వివరాలు ముందుగా నిర్ధారించుకోండి.','पहले अधूरी जानकारी की पुष्टि करें।')}</p>}
          <p>{L('This checklist cannot confirm an offer is safe. Contact the lender using the number on its official website.','ఈ తనిఖీ ఆఫర్ సురక్షితమని నిర్ధారించదు. రుణదాత అధికారిక వెబ్‌సైట్‌లోని నంబరుకు కాల్ చేయండి.','इस जाँच से ऑफ़र सुरक्षित होने की पुष्टि नहीं होती। ऋणदाता की आधिकारिक वेबसाइट पर दिए नंबर पर बात करें।')}</p>
        </section>
        <section className="risk-help">
          <h3>{L('Already sent money?','ఇప్పటికే డబ్బు పంపారా?','पैसे भेज दिए हैं?')}</h3>
          <p>{L('If you suspect fraud, contact your bank immediately. In India, report it by phone or online.','మోసం అనిపిస్తే వెంటనే మీ బ్యాంకును సంప్రదించండి. భారతదేశంలో ఫోన్ లేదా ఆన్‌లైన్ ద్వారా ఫిర్యాదు చేయండి.','धोखाधड़ी का शक हो तो तुरंत अपने बैंक से संपर्क करें। भारत में फ़ोन या ऑनलाइन रिपोर्ट करें।')}</p>
          <a href="tel:1930"><Phone size={17}/>{L('Call','కాల్ చేయండి','कॉल करें')} 1930</a>
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer"><ExternalLink size={17}/>cybercrime.gov.in</a>
        </section>
      </div>
    </div>
  </div>
}
