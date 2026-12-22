import { Check, ArrowRight } from 'lucide-react'
import artwork from './women.webp'
import './why.css'

const copy = {
  en: ['Why choose Sakhi?', 'Guidance based on your goals', 'English, Telugu and Hindi', 'Links to official sources', 'Control over what you share', 'Ask Sakhi'],
  te: ['సఖిని ఎందుకు ఎంచుకోవాలి?', 'మీ లక్ష్యాలకు తగిన మార్గదర్శనం', 'ఇంగ్లీష్, తెలుగు, హిందీ భాషల్లో సహాయం', 'అధికారిక వెబ్‌సైట్లకు లింకులు', 'ఏ వివరాలు పంచుకోవాలో మీరే నిర్ణయించండి', 'సఖిని అడగండి'],
  hi: ['सखी क्यों चुनें?', 'आपके लक्ष्यों के अनुसार मार्गदर्शन', 'अंग्रेज़ी, तेलुगु और हिन्दी में मदद', 'आधिकारिक स्रोतों के लिंक', 'क्या साझा करना है, आप तय करें', 'सखी से पूछें']
}

export default function WhySakhi({ lang, onAsk }) {
  const words = copy[lang] || copy.en
  return (
    <section className="why-sakhi" aria-labelledby="why-heading">
      <img src={artwork} alt="" loading="lazy" width="1122" height="1402" />
      <div>
        <h2 id="why-heading">{words[0]}</h2>
        <ul>
          {words.slice(1,5).map(text => (
            <li key={text}><Check aria-hidden="true" strokeWidth={3} />{text}</li>
          ))}
        </ul>
        <button className="solid" type="button" onClick={onAsk}>
          {words[5]} <ArrowRight aria-hidden="true" size={21} />
        </button>
      </div>
    </section>
  )
}
