import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Coins, Landmark, MessageCircle, HandCoins } from 'lucide-react'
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

const cards = [['find', 'schemes', Landmark], ['save', 'plan', Coins], ['check', 'check', HandCoins]]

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
          <h1>{t.first}<em>{t.next}</em></h1>
          <p>{t.description}</p>
          <div className="actions">
            <button type="button" onClick={() => open('schemes')}>{t.explore} <ArrowRight /></button>
            <button type="button" onClick={() => open('chat')}><MessageCircle /> {t.chat}</button>
          </div>
        </section>
        <section className="help">
          <h2>{t.help}</h2>
          <div className="cards">
            {cards.map(([label, target, Icon]) => (
              <button type="button" key={label} onClick={() => open(target)}>
                <Icon size={40} strokeWidth={1.5} />{t[label]}<ArrowRight size={21} />
              </button>
            ))}
          </div>
        </section>
        <HowItWorks t={t} />
        <WhySakhi lang={lang} onAsk={() => open('chat')} />
        <FAQ lang={lang} sectionRef={faqRef} />
      </main>
      <Footer
        t={t}
        lang={lang}
        setLang={setLang}
        open={open}
        onScrollFaq={scrollToFaq}
      />
      <button type="button" className="bubble" aria-label={t.chat} onClick={() => open('chat')}>
        <MessageCircle size={27} />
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
