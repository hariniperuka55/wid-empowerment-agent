import { ArrowUp } from 'lucide-react'
import SakhiLogo from './SakhiLogo'

const content = {
  en: {
    tagline: 'Your financial companion.',
    links: 'Quick Links',
    services: 'Services',
    language: 'Language',
    faq: 'FAQs',
    top: 'Back to top',
    rights: 'All rights reserved.',
    privacy: 'Privacy: Demo mode uses sample data only and does not store personal or banking details.',
    disclaimer: 'For informational purposes only. Verify scheme eligibility and financial terms with official sources.'
  },
  te: {
    tagline: 'మీ ఆర్థిక సహచరి.',
    links: 'త్వరిత లింకులు',
    services: 'సేవలు',
    language: 'భాష',
    faq: 'తరచుగా అడిగే ప్రశ్నలు',
    top: 'పైకి వెళ్ళండి',
    rights: 'అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.',
    privacy: 'గోప్యత: డెమో మోడ్‌లో నమూనా వివరాలు మాత్రమే ఉపయోగిస్తాము. వ్యక్తిగత లేదా బ్యాంకు వివరాలు సేవ్ కావు.',
    disclaimer: 'సమాచారం కోసం మాత్రమే. పథకాల అర్హత మరియు ఆర్థిక నిబంధనలను అధికారిక వనరులతో ధృవీకరించండి.'
  },
  hi: {
    tagline: 'आपकी आर्थिक साथी।',
    links: 'त्वरित लिंक',
    services: 'सेवाएँ',
    language: 'भाषा',
    faq: 'सामान्य प्रश्न',
    top: 'ऊपर जाएँ',
    rights: 'सर्वाधिकार सुरक्षित।',
    privacy: 'गोपनीयता: डेमो मोड में केवल नमूना डेटा का उपयोग होता है। निजी या बैंक जानकारी सेव नहीं होती।',
    disclaimer: 'केवल जानकारी के लिए। योजनाओं की पात्रता और वित्तीय शर्तों को आधिकारिक स्रोतों से जाँचें।'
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
      <div className="section-shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <SakhiLogo variant="light" size="lg" />
            <p className="footer-tagline">{f.tagline}</p>
            <p className="footer-privacy">{f.privacy}</p>
          </div>

          <div className="footer-column">
            <h3>{f.links}</h3>
            <button type="button" onClick={scrollTop}>{t.home}</button>
            <button type="button" onClick={() => open('about')}>{t.about}</button>
            <button type="button" onClick={scrollFAQ}>{f.faq}</button>
          </div>

          <div className="footer-column">
            <h3>{f.services}</h3>
            <button type="button" onClick={() => open('schemes')}>{t.schemes}</button>
            <button type="button" onClick={() => open('plan')}>{t.plan}</button>
            <button type="button" onClick={() => open('check')}>{t.check}</button>
            <button type="button" onClick={() => open('chat')}>{t.chat}</button>
          </div>

          <div className="footer-column">
            <h3>{f.language}</h3>
            {[['en', 'English'], ['te', 'తెలుగు'], ['hi', 'हिन्दी']].map(([code, name]) => (
              <button
                type="button"
                key={code}
                className={lang === code ? 'is-active' : undefined}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <p className="footer-disclaimer">{f.disclaimer}</p>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sakhi. {f.rights}</p>
          <button type="button" onClick={scrollTop}>
            <ArrowUp size={16} aria-hidden="true" />
            {f.top}
          </button>
        </div>
      </div>
    </footer>
  )
}
