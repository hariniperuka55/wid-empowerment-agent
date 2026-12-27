import { useState } from 'react'
import { ShieldCheck, ArrowRight } from 'lucide-react'

const content = {
    en: {
        title: 'Your privacy matters',
        description: 'Sakhi uses your information to provide personalised assistance.',
        points: [
            'Find government schemes suited to you.',
            'Create personalised financial plans.',
            'Provide guidance in your preferred language.'
        ],
        agree: 'I agree to share my profile details for these purposes.',
        continue: 'Accept and continue',
        decline: 'Not now'
    },

    te: {
        title: 'మీ గోప్యత ముఖ్యం',
        description: 'మీకు వ్యక్తిగత సహాయం అందించడానికి సఖి మీ వివరాలను ఉపయోగిస్తుంది.',
        points: [
            'మీకు అనువైన ప్రభుత్వ పథకాలను కనుగొనడం.',
            'వ్యక్తిగత ఆర్థిక ప్రణాళికలను రూపొందించడం.',
            'మీకు నచ్చిన భాషలో మార్గదర్శనం అందించడం.'
        ],
        agree: 'ఈ ప్రయోజనాల కోసం నా వివరాలను పంచుకోవడానికి అంగీకరిస్తున్నాను.',
        continue: 'అంగీకరించి కొనసాగండి',
        decline: 'ఇప్పుడు కాదు'
    },

    hi: {
        title: 'आपकी गोपनीयता महत्वपूर्ण है',
        description: 'सखी आपकी जानकारी का उपयोग व्यक्तिगत सहायता देने के लिए करती है।',
        points: [
            'आपके लिए उपयुक्त सरकारी योजनाएँ खोजना।',
            'व्यक्तिगत वित्तीय योजनाएँ बनाना।',
            'आपकी पसंदीदा भाषा में मार्गदर्शन देना।'
        ],
        agree: 'मैं इन उद्देश्यों के लिए अपनी जानकारी साझा करने के लिए सहमत हूँ।',
        continue: 'स्वीकार करें और आगे बढ़ें',
        decline: 'अभी नहीं'
    }
}

export default function Consent({ lang, onAccept, close }) {
    const [agreed, setAgreed] = useState(false)
    const c = content[lang] || content.en

    return (
        <div className="consent-box">

            <div className="consent-icon" aria-hidden="true">
                <ShieldCheck size={26} strokeWidth={2} />
            </div>

            <h2 id="sl-title">{c.title}</h2>

            <p>{c.description}</p>

            <ul>
                {c.points.map((point, index) => (
                    <li key={index}>{point}</li>
                ))}
            </ul>

            <label className="consent-check">
                <input
                    type="checkbox"
                    checked={agreed}
                    onChange={e => setAgreed(e.target.checked)}
                />
                <span>{c.agree}</span>
            </label>

            <button
                type="button"
                className="solid"
                disabled={!agreed}
                onClick={onAccept}
            >
                {c.continue}
                <ArrowRight size={19} />
            </button>

            <button type="button" className="consent-decline" onClick={close}>
                {c.decline}
            </button>

        </div>
    )
}