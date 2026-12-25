import { useState } from 'react'
import { Plus } from 'lucide-react'

const faqs = {
    en: [
        ['What is Sakhi?',
            'Sakhi is a digital companion designed to help women explore government schemes and financial opportunities.'],

        ['Is Sakhi free to use?',
            'The current demo is free to explore.'],

        ['Which languages does Sakhi support?',
            'Sakhi currently supports English, Telugu and Hindi.'],

        ['How does scheme matching work?',
            'Sakhi is designed to match your profile with scheme eligibility requirements. This feature is under development.'],

        ['Can Sakhi help me plan my savings?',
            'Yes. Use the money planner to calculate your savings over a selected number of months.']
    ],

    te: [
        ['సఖి అంటే ఏమిటి?',
            'సఖి మహిళలకు ప్రభుత్వ పథకాలు మరియు ఆర్థిక అవకాశాల గురించి తెలుసుకోవడంలో సహాయపడే డిజిటల్ సహాయకురాలు.'],

        ['సఖిని ఉచితంగా ఉపయోగించవచ్చా?',
            'ప్రస్తుత డెమోను ఉచితంగా ఉపయోగించవచ్చు.'],

        ['సఖి ఏ భాషల్లో అందుబాటులో ఉంది?',
            'సఖి ఇంగ్లీష్, తెలుగు మరియు హిందీ భాషల్లో అందుబాటులో ఉంది.'],

        ['పథకాల ఎంపిక ఎలా జరుగుతుంది?',
            'మీ వివరాల ఆధారంగా అర్హత ఉన్న పథకాలను గుర్తించే సదుపాయం అభివృద్ధిలో ఉంది.'],

        ['సఖి పొదుపు ప్రణాళికలో సహాయపడుతుందా?',
            'అవును. మనీ ప్లానర్ ద్వారా మీ పొదుపును లెక్కించవచ్చు.']
    ],

    hi: [
        ['सखी क्या है?',
            'सखी महिलाओं को सरकारी योजनाओं और आर्थिक अवसरों की जानकारी देने वाली डिजिटल सहायक है।'],

        ['क्या सखी का उपयोग मुफ्त है?',
            'वर्तमान डेमो मुफ्त है।'],

        ['सखी किन भाषाओं में उपलब्ध है?',
            'सखी अंग्रेज़ी, तेलुगु और हिन्दी में उपलब्ध है।'],

        ['योजनाओं का मिलान कैसे होता है?',
            'आपकी जानकारी के आधार पर पात्र योजनाओं को खोजने की सुविधा विकसित की जा रही है।'],

        ['क्या सखी बचत की योजना बनाने में मदद करती है?',
            'हाँ। मनी प्लानर से आप अपनी बचत की गणना कर सकती हैं।']
    ]
}

const headings = {
    en: 'Frequently Asked Questions',
    te: 'తరచుగా అడిగే ప్రశ్నలు',
    hi: 'अक्सर पूछे जाने वाले सवाल'
}

export default function FAQ({ lang, sectionRef }) {
    const [active, setActive] = useState(null)

    const questions = faqs[lang] || faqs.en

    function toggle(index) {
        setActive(active === index ? null : index)
    }

    return (
        <section className="faq-section" id="faq" ref={sectionRef}>

            <h2>{headings[lang] || headings.en}</h2>

            <div className="faq-container">

                {questions.map(([question, answer], index) => (

                    <div className="faq-item" key={index}>

                        <h3>
                            <button
                                type="button"
                                className="faq-question"
                                onClick={() => toggle(index)}
                                aria-expanded={active === index}
                                aria-controls={"faq-answer-" + index}
                            >
                                {question}

                                <Plus
                                    size={24}
                                    aria-hidden="true"
                                    className={active === index ? 'rotated' : ''}
                                />
                            </button>
                        </h3>

                        <div
                            id={"faq-answer-" + index}
                            className="faq-answer"
                            hidden={active !== index}
                        >
                            <p>{answer}</p>
                        </div>

                    </div>

                ))
                }

            </div >
        </section >
    )
}