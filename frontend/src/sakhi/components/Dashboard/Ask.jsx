import { useState, useEffect, useRef } from 'react'
import { Landmark, Coins, ShieldCheck, ListChecks, ArrowRight, Send, Trash2 } from 'lucide-react'
import { catalog, recommendations } from './catalog'
import { containsSensitiveInfo, privacyNotice } from '../Chat/demo'
import SakhiLogo from '../SakhiLogo'
import './ask.css'

function classify(text) {
  if (/scam|fraud|otp|loan|\bpin\b|password|మోస|రుణ|ఓటీపీ|లోన్|లొన్|धोख|लोन|ऋण|ओटीपी/i.test(text)) return 'check'
  if (/checklist|task|జాబితా|పనులు|सूची|काम/i.test(text)) return 'list'
  if (/scheme|business|scholar|education|farm|skill|training|పథక|వ్యాపార|చదువు|వ్యవసాయ|योजना|व्यापार|कारोबार|शिक्षा|खेती/i.test(text)) return 'schemes'
  if (/sav|budget|money|month|goal|పొదుపు|డబ్బు|నెల|బడ్జెట్|बचत|पैसे|बजट|महीन/i.test(text)) return 'plan'
  return 'other'
}

export default function Ask({ L, lang, profile, history, setHistory, go, money, budget, t, checker, rows, tasks, checklist }) {
  const [draft, setDraft] = useState('')
  const feed = useRef(null)
  const input = useRef(null)
  const topics = [
    ['schemes', Landmark, L('Find schemes for me', 'నా కోసం పథకాలు', 'मेरे लिए योजनाएँ'), t.schemes],
    ['plan', Coins, L('When will I reach my goal?', 'లక్ష్యానికి ఎంత సమయం?', 'लक्ष्य कब पूरा होगा?'), t.plan],
    ['check', ShieldCheck, L('Check a loan offer', 'రుణ ఆఫర్ తనిఖీ', 'लोन ऑफ़र जाँचें'), checker],
    ['list', ListChecks, L('What’s next?', 'తదుపరి ఏంటి?', 'अगला कदम क्या है?'), checklist]
  ]

  useEffect(() => {
    if (feed.current) {
      feed.current.scrollTop = feed.current.scrollHeight
    }
  }, [history])

  function reply(key) {
    if (key === 'check') {
      return L(
        'I can’t verify a lender. Use the five questions to look for warning signs.',
        'నేను రుణదాతను ధృవీకరించలేను. హెచ్చరికల కోసం ఐదు ప్రశ్నలు చూడండి.',
        'मैं ऋणदाता की पुष्टि नहीं कर सकती। चेतावनी के संकेतों के लिए पाँच सवाल देखें।'
      )
    }
    if (key === 'list') {
      const next = tasks.indexOf(false)
      return next < 0
        ? L('All three tasks are complete.', 'మూడు పనులూ పూర్తయ్యాయి.', 'तीनों काम पूरे हुए।')
        : L('Next on your checklist', 'తదుపరి పని', 'अगला काम') + ' · ' + rows[next]
    }
    if (key === 'schemes') {
      const items = catalog(L)
      const names = recommendations(profile)
        .map(id => items.find(item => item.id === id)?.name)
        .filter(Boolean)
        .map(name => '• ' + name)
        .join('\n')
      return L(
        'Two fictional examples from your profile. Open Schemes to compare them.',
        'మీ వివరాల ఆధారంగా రెండు నమూనాలు. పథకాలలో పోల్చండి.',
        'आपकी प्रोफ़ाइल पर आधारित दो काल्पनिक उदाहरण। योजनाओं में तुलना करें।'
      ) + (names ? '\n' + names : '')
    }
    if (key === 'plan') {
      const [saved, target] = money
      const left = target - saved
      const [income, expenses, monthly] = budget.map(Number)
      if (left < 0) {
        const extra = '₹' + Math.abs(left).toLocaleString('en-IN')
        return L(
          `Your savings goal is already exceeded by ${extra}!`,
          `మీ పొదుపు లక్ష్యం ${extra} అదనంగా పూర్తయింది!`,
          `आपका बचत लक्ष्य ${extra} अधिक पूरा हो चुका है!`
        )
      }
      if (left === 0) {
        return L('Your savings target is complete.', 'పొదుపు లక్ష్యం పూర్తయింది.', 'आपका बचत लक्ष्य पूरा हुआ।')
      }
      if (!budget.every(v => /^\d{1,9}$/.test(v))) {
        return L(
          'Review the monthly amounts in Money planner before estimating a date.',
          'ముందుగా ఆర్థిక ప్రణాళికలో నెల మొత్తాలు తనిఖీ చేయండి.',
          'पहले बजट प्लानर में मासिक राशि जाँचें।'
        )
      }
      if (expenses > income) {
        return L(
          'Expenses currently exceed income. Adjust your budget in Money planner.',
          'ఖర్చులు ఆదాయం కంటే ఎక్కువగా ఉన్నాయి. ఆర్థిక ప్రణాళికలో బడ్జెట్ మార్చండి.',
          'खर्च अभी आय से ज़्यादा है। बजट प्लानर में राशि बदलें।'
        )
      }
      if (monthly <= 0 || monthly > income - expenses) {
        return L(
          'Review the monthly savings amount in Money planner before estimating a date.',
          'ముందుగా ఆర్థిక ప్రణాళికలో నెల పొదుపు మొత్తం తనిఖీ చేయండి.',
          'पहले बजट प्लानर में मासिक बचत राशि जाँचें।'
        )
      }
      const amount = '₹' + left.toLocaleString('en-IN')
      const per = '₹' + monthly.toLocaleString('en-IN')
      const n = Math.ceil(left / monthly)
      return L(
        `You have ${amount} left to save. At ${per} a month, that takes ${n} ${n === 1 ? 'month' : 'months'}, without interest.`,
        `ఇంకా ${amount} పొదుపు చేయాలి. నెలకు ${per} చొప్పున వడ్డీ లేకుండా ${n} ${n === 1 ? 'నెల' : 'నెలలు'} పడుతుంది.`,
        `अभी ${amount} बचाने हैं। हर महीने ${per} बचाने पर बिना ब्याज के ${n} ${n === 1 ? 'महीना' : 'महीने'} लगेंगे।`
      )
    }
    return L(
      'I didn’t recognise that question. Choose a topic below to try this demo.',
      'ప్రశ్న అర్థం కాలేదు. కింద ఒక అంశం ఎంచుకోండి.',
      'सवाल समझ नहीं आया। नीचे कोई विषय चुनें।'
    )
  }

  function send(text, key) {
    const trimmed = text.trim()
    if (!trimmed) return
    const hidden = containsSensitiveInfo(trimmed)
    const resolvedKey = hidden ? 'check' : (key ?? classify(trimmed))
    const question = hidden ? (privacyNotice[lang] || privacyNotice.en) : trimmed
    setHistory(prev => [...prev, { question, key: resolvedKey, answer: reply(resolvedKey) }])
    setDraft('')
    input.current?.focus()
  }

  const clear = L('Clear chat', 'చాట్ తొలగించండి', 'चैट मिटाएँ')
  const confirmClear = L('Clear this conversation?', 'ఈ సంభాషణను తొలగించాలా?', 'क्या यह बातचीत मिटाएँ?')
  const firstName = profile.name.trim().split(/\s+/)[0] || ''

  return (
    <section className="ask">
      <div className="ask-bar">
        <span>{L('Guided demo', 'నమూనా చాట్', 'डेमो चैट')}</span>
        <button
          type="button"
          disabled={!history.length && !draft}
          onClick={() => {
            if (window.confirm(confirmClear)) {
              setHistory([])
              setDraft('')
              input.current?.focus()
            }
          }}
        >
          <Trash2 size={16} />
          {clear}
        </button>
      </div>
      <div className="ask-feed" ref={feed} role="log" aria-live="polite">
        <div className="ask-welcome">
          {!history.length && (
            <div className="ask-welcome-emblem">
              <SakhiLogo variant="dark" size="md" markOnly />
            </div>
          )}
          <h2>{L('Hello', 'నమస్తే', 'नमस्ते')}{firstName ? `, ${firstName}` : ''}!</h2>
          <p>
            {L(
              'Choose a topic or ask about your dashboard.',
              'ఒక అంశం ఎంచుకోండి లేదా మీ డాష్‌బోర్డ్ గురించి అడగండి.',
              'कोई विषय चुनें या अपने डैशबोर्ड के बारे में पूछें।'
            )}
          </p>
        </div>
        {history.map(({ question, key, answer }, n) => {
          const matchedTopic = topics.find(row => row[0] === key)
          return (
            <div className="ask-turn" key={n}>
              <p>{question}</p>
              <div>
                <b>Sakhi</b>
                <p>{answer}</p>
                {key !== 'other' && matchedTopic && (
                  <button type="button" data-tool={key} onClick={() => go(key)}>
                    {matchedTopic[3]}
                    <ArrowRight size={18} />
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
      <div className="ask-actions">
        {topics.map(([key, Icon, label]) => (
          <button type="button" key={key} onClick={() => send(label, key)}>
            <Icon size={17} />
            {label}
          </button>
        ))}
      </div>
      <form onSubmit={e => { e.preventDefault(); send(draft) }}>
        <input
          value={draft}
          ref={input}
          onChange={e => setDraft(e.target.value)}
          maxLength={400}
          aria-label={t.chat}
          placeholder={L('Ask Sakhi…', 'సఖిని అడగండి…', 'सखी से पूछें…')}
          autoComplete="off"
        />
        <button type="submit" disabled={!draft.trim()} aria-label={L('Send', 'పంపండి', 'भेजें')}>
          <Send size={19} />
        </button>
      </form>
      <p className="ask-note">
        {L(
          'Sample replies only. Never enter PINs, OTPs or account details.',
          'నమూనా సమాధానాలు మాత్రమే. PIN, OTP లేదా ఖాతా వివరాలు ఇవ్వకండి.',
          'केवल डेमो जवाब। PIN, OTP या खाते की जानकारी न दें।'
        )}
      </p>
    </section>
  )
}
