import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Coins, Landmark, MessageCircle, ShieldCheck } from 'lucide-react'
import Header from '../components/Header'
import Panel from '../components/Panel'
import { getCopy } from '../copy'
import '../home.css'
import HowItWorks from '../components/HowItWorks'
import WhySakhi from '../components/WhySakhi'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'
import Chat from '../components/Chat'
import Login from '../components/Dashboard'

const cards = [
  ['find', 'findDesc', 'schemes', Landmark, 'peach'],
  ['save', 'saveDesc', 'plan', Coins, 'cream'],
  ['check', 'checkDesc', 'check', ShieldCheck, 'sage'],
]

export default function Home() {
  const [lang, setLang] = useState('en')
  const [page, open] = useState(null)
  const faqRef = useRef(null)
  const t = getCopy(lang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.pageTitle
  }, [lang, t.pageTitle])

  const scrollToFaq = () => {
    faqRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="sakhi" lang={lang}>
      <Header t={t} lang={lang} setLang={setLang} open={open} activePage={page} />
      <main>
        <section className="hero">
          <div className="hero-inner">
            <h1>
              {t.first}
              <em>{t.next}</em>
            </h1>
            <p>{t.description}</p>
            <div className="actions">
              <button type="button" className="btn-hero-primary" onClick={() => open('schemes')}>
                {t.explore} <ArrowRight size={19} aria-hidden="true" />
              </button>
              <button type="button" className="btn-hero-secondary" onClick={() => open('chat')}>
                <MessageCircle size={19} aria-hidden="true" /> {t.chat}
              </button>
            </div>
          </div>
        </section>

        <section className="help" aria-labelledby="help-heading">
          <div className="section-shell">
            <div className="section-heading">
              <h2 id="help-heading">{t.help}</h2>
              <p>{t.helpSubtitle}</p>
            </div>
            <div className="cards">
              {cards.map(([titleKey, descKey, target, Icon, tone]) => (
                <button
                  type="button"
                  key={titleKey}
                  className={`service-card service-card--${tone}`}
                  onClick={() => open(target)}
                >
                  <span className="service-card-icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={1.75} />
                  </span>
                  <span className="service-card-title">{t[titleKey]}</span>
                  <span className="service-card-desc">{t[descKey]}</span>
                  <span className="service-card-link" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks t={t} />
        <WhySakhi lang={lang} onAsk={() => open('chat')} />
        <FAQ lang={lang} sectionRef={faqRef} />

        <section className="final-cta" aria-labelledby="final-cta-heading">
          <div className="section-shell">
            <div className="final-cta-card">
              <div className="final-cta-copy">
                <span className="final-cta-eyebrow">{t.ctaEyebrow}</span>
                <h2 id="final-cta-heading">{t.ctaTitle}</h2>
                <p>{t.ctaDesc}</p>
              </div>
              <div className="final-cta-actions">
                <button type="button" className="btn-hero-primary" onClick={() => open('login')}>
                  {t.ctaPrimary} <ArrowRight size={19} aria-hidden="true" />
                </button>
                <button type="button" className="btn-hero-secondary" onClick={() => open('chat')}>
                  <MessageCircle size={19} aria-hidden="true" /> {t.chat}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        t={t}
        lang={lang}
        setLang={setLang}
        open={open}
        onScrollFaq={scrollToFaq}
      />

      <button type="button" className="bubble" aria-label={t.chat} onClick={() => open('chat')}>
        <MessageCircle size={24} aria-hidden="true" />
      </button>

      <Chat
        visible={page === 'chat'}
        close={() => open(null)}
        lang={lang}
        setLang={setLang}
        t={t}
      />

      {page === 'login' && (
        <Login
          lang={lang}
          setLang={setLang}
          close={() => open(null)}
        />
      )}

      {page && page !== 'chat' && page !== 'login' && (
        <Panel
          t={t}
          lang={lang}
          page={page}
          open={open}
          close={() => open(null)}
        />
      )}
    </div>
  )
}
