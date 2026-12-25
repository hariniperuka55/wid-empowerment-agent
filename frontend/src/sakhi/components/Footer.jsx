import { ArrowUp, Leaf } from 'lucide-react'

const content = {
    en: {
        tagline: 'Your financial companion.',
        links: 'Quick Links',
        services: 'Services',
        language: 'Language',
        faq: 'FAQs',
        top: 'Back to top',
        rights: 'All rights reserved.',
        disclaimer: 'For informational purposes only. Verify scheme details with official sources.'
    },

    te: {
        tagline: 'మీ ఆర్థిక సహచరి.',
        links: 'త్వరిత లింకులు',
        services: 'సేవలు',
        language: 'భాష',
        faq: 'తరచుగా అడిగే ప్రశ్నలు',
        top: 'పైకి వెళ్ళండి',
        rights: 'అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.',
        disclaimer: 'సమాచారం కోసం మాత్రమే. పథకాల వివరాలను అధికారిక వనరులతో ధృవీకరించండి.'
    },

    hi: {
        tagline: 'आपकी आर्थिक साथी।',
        links: 'त्वरित लिंक',
        services: 'सेवाएँ',
        language: 'भाषा',
        faq: 'सामान्य प्रश्न',
        top: 'ऊपर जाएँ',
        rights: 'सर्वाधिकार सुरक्षित।',
        disclaimer: 'केवल जानकारी के लिए। योजनाओं की जानकारी आधिकारिक स्रोतों से जाँचें।'
    }
}

export default function Footer({ t, lang, setLang, open, onScrollFaq }) {

    const f = content[lang] || content.en

    function scrollTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    function scrollFAQ() {
        if (onScrollFaq) onScrollFaq()
    }

    return (
        <footer className="sakhi-footer">

            <div className="footer-grid">

                <div className="footer-brand">
                    <h2>
                        <Leaf size={35} />
                        Sakhi
                    </h2>
                    <p>{f.tagline}</p>
                </div>

                <div className="footer-column">
                    <h3>{f.links}</h3>

                    <button type="button" onClick={scrollTop}>
                        {t.home}
                    </button>

                    <button type="button" onClick={() => open('about')}>
                        {t.about}
                    </button>

                    <button type="button" onClick={scrollFAQ}>
                        {f.faq}
                    </button>
                </div>

                <div className="footer-column">
                    <h3>{f.services}</h3>

                    <button type="button" onClick={() => open('schemes')}>
                        {t.schemes}
                    </button>

                    <button type="button" onClick={() => open('plan')}>
                        {t.plan}
                    </button>

                    <button type="button" onClick={() => open('chat')}>
                        {t.chat}
                    </button>
                </div>

                <div className="footer-column">
                    <h3>{f.language}</h3>

                    <button type="button" onClick={() => setLang('en')}>
                        English
                    </button>

                    <button type="button" onClick={() => setLang('te')}>
                        తెలుగు
                    </button>

                    <button type="button" onClick={() => setLang('hi')}>
                        हिन्दी
                    </button>
                </div>

            </div>

            <p className="footer-disclaimer">
                {f.disclaimer}
            </p>

            <div className="footer-bottom">

                <p>
                    © {new Date().getFullYear()} Sakhi. {f.rights}
                </p>

                <button type="button" onClick={scrollTop}>
                    <ArrowUp size={18} />
                    {f.top}
                </button>

            </div>

        </footer>
    )
}