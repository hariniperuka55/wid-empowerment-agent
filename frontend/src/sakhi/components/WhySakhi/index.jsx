import { Check, ArrowRight } from 'lucide-react'
import artwork from './women.webp'
import './why.css'

const copy = {
  en: {
    heading: 'Why choose Sakhi?',
    intro: 'Built as a calm, clear financial companion for women across every stage of work and life.',
    points: [
      'Personalised financial guidance tailored to your goals',
      'Government scheme discovery in simple language',
      'Support in English, Telugu and Hindi',
      'Practical financial awareness & scam checks',
      'Privacy and full control over what you share'
    ],
    rolesTitle: 'Designed for women from every background',
    roles: [
      'Software engineers',
      'Entrepreneurs',
      'Business owners',
      'Students',
      'Farmers',
      'Healthcare professionals',
      'Homemakers',
      'Freelancers'
    ],
    cta: 'Ask Sakhi'
  },
  te: {
    heading: 'సఖిని ఎందుకు ఎంచుకోవాలి?',
    intro: 'పని, జీవితంలోని ప్రతి దశలో మహిళలకు స్పష్టమైన ఆర్థిక సహచరిగా రూపొందించబడింది.',
    points: [
      'మీ లక్ష్యాలకు తగిన వ్యక్తిగత ఆర్థిక మార్గదర్శనం',
      'సులభమైన భాషలో ప్రభుత్వ పథకాల సమాచారం',
      'ఇంగ్లీష్, తెలుగు మరియు హిందీ భాషల్లో సహాయం',
      'ఆర్థిక అవగాహన మరియు మోసాల తనిఖీ',
      'మీ గోప్యత మరియు పంచుకునే వివరాలపై పూర్తి నియంత్రణ'
    ],
    rolesTitle: 'ప్రతి నేపథ్యంలోని మహిళల కోసం',
    roles: [
      'సాఫ్ట్‌వేర్ ఇంజనీర్లు',
      'వ్యవస్థాపకులు',
      'వ్యాపార యజమానులు',
      'విద్యార్థినులు',
      'రైతులు',
      'ఆరోగ్య నిపుణులు',
      'గృహిణులు',
      'ఫ్రీలాన్సర్లు'
    ],
    cta: 'సఖిని అడగండి'
  },
  hi: {
    heading: 'सखी क्यों चुनें?',
    intro: 'काम और जीवन के हर चरण में महिलाओं के लिए एक शांत, स्पष्ट वित्तीय साथी।',
    points: [
      'आपके लक्ष्यों के अनुसार व्यक्तिगत वित्तीय मार्गदर्शन',
      'सरल भाषा में सरकारी योजनाओं की खोज',
      'अंग्रेज़ी, तेलुगु और हिन्दी में सहायता',
      'वित्तीय जागरूकता और धोखाधड़ी जाँच',
      'आपकी गोपनीयता और जानकारी पर पूरा नियंत्रण'
    ],
    rolesTitle: 'हर पृष्ठभूमि की महिलाओं के लिए',
    roles: [
      'सॉफ्टवेयर इंजीनियर',
      'उद्यमी',
      'व्यवसाय मालिक',
      'छात्राएँ',
      'किसान',
      'स्वास्थ्य पेशेवर',
      'गृहिणियाँ',
      'फ्रीलांसर'
    ],
    cta: 'सखी से पूछें'
  }
}

export default function WhySakhi({ lang, onAsk }) {
  const content = copy[lang] || copy.en
  return (
    <section className="why-sakhi" aria-labelledby="why-heading">
      <div className="why-inner">
        <figure className="why-media">
          <img
            src={artwork}
            alt={content.rolesTitle}
            loading="lazy"
            width="1122"
            height="1402"
          />
        </figure>
        <div className="why-copy">
          <h2 id="why-heading">{content.heading}</h2>
          <p className="why-intro">{content.intro}</p>
          <ul className="why-list">
            {content.points.map(text => (
              <li key={text}>
                <span className="why-check" aria-hidden="true">
                  <Check size={15} strokeWidth={3} />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <div className="why-roles">
            <span className="why-roles-label">{content.rolesTitle}</span>
            <ul aria-label={content.rolesTitle}>
              {content.roles.map(role => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </div>
          <button className="solid why-cta" type="button" onClick={onAsk}>
            {content.cta} <ArrowRight aria-hidden="true" size={19} />
          </button>
        </div>
      </div>
    </section>
  )
}
