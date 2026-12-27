import Planner from './Planner'
import Schemes from './Schemes'
import SakhiLogo from '../SakhiLogo'
import { useState, useRef, useEffect } from 'react'
import {
  House, Landmark, Coins, ListChecks, MessageCircle, ShieldCheck,
  UserRound, LogOut, PanelLeft, Globe, Pencil, GraduationCap, Store,
  Sprout, ChevronRight, X, ArrowUpRight, PiggyBank, Target, Wallet, TrendingUp
} from 'lucide-react'
import Start from './Start'
import Profile from './Profile'
import Ask from './Ask'
import ScamChecker from './ScamChecker'
import { describe } from './fields'
import { getCopy, languages } from '../../copy'
import './dashboard.css'

const rupees = n => '₹' + Number(n).toLocaleString('en-IN')

function Modal({ children, exit, className, label, labelledBy, lang }) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const previous = document.body.style.overflow
    node.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      if (node.open) node.close()
      document.body.style.overflow = previous
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className={className}
      lang={lang}
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={labelledBy}
      onCancel={e => {
        e.preventDefault()
        e.stopPropagation()
        exit()
      }}
    >
      {children}
    </dialog>
  )
}

function EditSavingsForm({ L, saved, target, onSave }) {
  const [nextTarget, setNextTarget] = useState(String(target))
  const [nextSaved, setNextSaved] = useState(String(saved))
  const [error, setError] = useState('')

  const trimmedTarget = nextTarget.trim()
  const trimmedSaved = nextSaved.trim()
  const parsedTarget = Number(trimmedTarget)
  const parsedSaved = Number(trimmedSaved)
  const validPreview =
    trimmedTarget !== '' &&
    trimmedSaved !== '' &&
    Number.isFinite(parsedTarget) &&
    Number.isFinite(parsedSaved) &&
    parsedTarget >= 1 &&
    parsedSaved >= 0 &&
    parsedTarget <= 999999999 &&
    parsedSaved <= 999999999
  const willExceed = validPreview && parsedSaved > parsedTarget

  function handleSubmit(e) {
    e.preventDefault()
    if (!trimmedTarget || !trimmedSaved) {
      setError(L('Enter both amounts.', 'రెండు మొత్తాలను నమోదు చేయండి.', 'दोनों राशियाँ दर्ज करें।'))
      return
    }
    if (!Number.isFinite(parsedTarget) || parsedTarget < 1 || parsedTarget > 999999999 || !Number.isInteger(parsedTarget)) {
      setError(L('Target must be a whole rupee amount of ₹1 or more.', 'లక్ష్యం ₹1 లేదా అంతకంటే ఎక్కువ పూర్ణ రూపాయల్లో ఉండాలి.', 'लक्ष्य ₹1 या उससे अधिक पूरे रुपये में होना चाहिए।'))
      return
    }
    if (!Number.isFinite(parsedSaved) || parsedSaved < 0 || parsedSaved > 999999999 || !Number.isInteger(parsedSaved)) {
      setError(L('Saved amount must be ₹0 or more in whole rupees.', 'పొదుపు మొత్తం ₹0 లేదా అంతకంటే ఎక్కువ పూర్ణ రూపాయల్లో ఉండాలి.', 'बचत राशि ₹0 या उससे अधिक पूरे रुपये में होनी चाहिए।'))
      return
    }
    setError('')
    onSave([parsedSaved, parsedTarget])
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>
        {L('Target', 'లక్ష్యం', 'लक्ष्य')} (₹)
        <input
          name="target"
          type="number"
          min="1"
          max="999999999"
          step="1"
          inputMode="numeric"
          value={nextTarget}
          onChange={e => {
            setNextTarget(e.target.value)
            if (error) setError('')
          }}
        />
      </label>
      <label>
        {L('Saved', 'పొదుపు', 'बचत')} (₹)
        <input
          name="saved"
          type="number"
          min="0"
          max="999999999"
          step="1"
          inputMode="numeric"
          value={nextSaved}
          onChange={e => {
            setNextSaved(e.target.value)
            if (error) setError('')
          }}
        />
      </label>
      {willExceed && (
        <p className="sd-form-note" role="status">
          {L(
            `This exceeds your target by ${rupees(parsedSaved - parsedTarget)}.`,
            `ఇది మీ లక్ష్యం కంటే ${rupees(parsedSaved - parsedTarget)} ఎక్కువ.`,
            `यह आपके लक्ष्य से ${rupees(parsedSaved - parsedTarget)} अधिक है।`
          )}
        </p>
      )}
      {error && <p className="sd-form-error" role="alert">{error}</p>}
      <button type="submit" className="solid">{L('Save', 'సేవ్', 'सहेजें')}</button>
    </form>
  )
}

export default function Login({ lang, setLang, close }) {
  const [profile, setProfile] = useState(null)
  if (!profile) return <Start lang={lang} close={close} finish={setProfile} />
  return <Board lang={lang} setLang={setLang} profile={profile} update={setProfile} close={close} />
}

function Board({ lang, setLang, profile, update, close }) {
  const mainRef = useRef(null)
  const toggleBtnRef = useRef(null)
  const drawerCloseRef = useRef(null)
  const [category, setCategory] = useState(null)
  const [history, setHistory] = useState([])
  const [bookmarks, setBookmarks] = useState([])
  const [page, open] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? !window.matchMedia('(max-width: 860px)').matches : true
  )
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 860px)').matches : false
  )
  const [budget, setBudget] = useState(['35000', '23000', '5000'])
  const [money, setMoney] = useState([20000, 50000])
  const [tasks, setTasks] = useState([true, false, false])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)')
    const onChange = e => {
      setIsMobile(e.matches)
      setSidebarOpen(!e.matches)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Focus management for mobile drawer
  useEffect(() => {
    if (!isMobile) return
    if (sidebarOpen) {
      drawerCloseRef.current?.focus()
    } else if (document.activeElement?.closest('#dashboard-sidebar')) {
      toggleBtnRef.current?.focus()
    }
  }, [isMobile, sidebarOpen])

  const closeMobileDrawer = () => {
    setSidebarOpen(false)
    if (isMobile) toggleBtnRef.current?.focus()
  }

  const [saved, target] = money
  const exceeded = target > 0 && saved > target
  const reached = target > 0 && saved === target
  const surplus = Math.max(0, saved - target)
  const remaining = Math.max(0, target - saved)
  const percent = target > 0 ? (saved >= target ? 100 : Math.min(99, Math.round((saved / target) * 100))) : 0
  const plannedMonthly = /^\d{1,9}$/.test(budget[2]) ? Number(budget[2]) : null

  const t = getCopy(lang)
  const i = ({ en: 0, te: 1, hi: 2 })[lang] ?? 0
  const L = (...labels) => labels[i] ?? labels[0]
  const goal = describe(profile, 'goal', i)
  const title = L('Dashboard', 'డాష్‌బోర్డ్', 'डैशबोर्ड')
  const logout = L('Log out', 'లాగ్ అవుట్', 'लॉग आउट')
  const me = L('My profile', 'నా వివరాలు', 'मेरी प्रोफ़ाइल')
  const checklist = L('My checklist', 'నా జాబితా', 'मेरी सूची')
  const savings = L('Savings goal', 'పొదుపు లక్ష్యం', 'बचत का लक्ष्य')
  const explore = L('Explore by interest', 'మీ ఆసక్తి ప్రకారం చూడండి', 'रुचि के अनुसार देखें')
  const ask = L('Ask Sakhi', 'సఖిని అడగండి', 'सखी से पूछें')
  const rows = [
    L('Set a savings goal', 'పొదుపు లక్ష్యం పెట్టుకోండి', 'बचत का लक्ष्य तय करें'),
    L('Review monthly expenses', 'నెల ఖర్చులు చూడండి', 'महीने के खर्च देखें'),
    L('Update savings progress', 'పొదుపు మొత్తం మార్చండి', 'बचत की राशि अपडेट करें')
  ]
  const doneCount = tasks.filter(Boolean).length
  const remainingTasks = rows.length - doneCount
  const taskPercent = Math.round((doneCount / rows.length) * 100)

  const topics = [
    [
      GraduationCap,
      L('Education & skills', 'చదువు, నైపుణ్యాలు', 'शिक्षा और कौशल'),
      L('Course fees, scholarships and learning support.', 'కోర్సు ఫీజులు, స్కాలర్‌షిప్‌లు, శిక్షణ సహాయం.', 'कोर्स फीस, छात्रवृत्ति और कौशल सहायता।'),
      'peach'
    ],
    [
      Store,
      L('Business support', 'వ్యాపార సహాయం', 'व्यापार सहायता'),
      L('Setup costs, capital and entrepreneurship schemes.', 'వ్యాపారం ప్రారంభం మరియు మూలధన సహాయ పథకాలు.', 'कारोबार शुरुआत और उद्यम सहायता योजनाएँ।'),
      'sage'
    ],
    [
      Sprout,
      L('Agriculture', 'వ్యవసాయం', 'खेती'),
      L('Seasonal needs for seeds, tools and equipment.', 'విత్తనాలు, పనిముట్లు మరియు పరికరాల సహాయం.', 'बीज, औज़ार और उपकरणों के लिए सहायता।'),
      'cream'
    ]
  ]
  const checker = L('Scam checker', 'మోసం తనిఖీ', 'धोखाधड़ी जाँच')
  const mainMenu = [
    [House, title, 'home'],
    [Landmark, t.schemes, 'schemes'],
    [Coins, t.plan, 'plan'],
    [ListChecks, checklist, 'list'],
    [MessageCircle, ask, 'chat'],
    [ShieldCheck, checker, 'check'],
  ]
  const accountMenu = [
    [UserRound, me, 'profile'],
    [LogOut, logout, 'logout']
  ]

  const activeNav =
    page === 'list' ? 'list'
      : page === 'profile' ? 'profile'
      : category === null ? 'home'
      : category === 'chat' ? 'chat'
      : category === 'check' ? 'check'
      : category === 'plan' ? 'plan'
      : 'schemes'

  const go = key => {
    if (isMobile) setSidebarOpen(false)
    if (key === 'chat' || key === 'check' || key === 'plan' || key === 'home' || key === 'schemes' || typeof key === 'number') {
      setCategory(['plan', 'check', 'chat'].includes(key) ? key : key === 'home' ? null : typeof key === 'number' ? key + 1 : 0)
      mainRef.current?.scrollTo(0, 0)
    } else {
      open(key)
    }
  }

  const dismiss = () => open(null)
  const list = (
    <div className="sd-tasks">
      <div className="sd-tasks-progress" aria-hidden="true">
        <span style={{ width: `${taskPercent}%` }} />
      </div>
      {rows.map((row, n) => (
        <label key={n} className={tasks[n] ? 'is-done' : undefined}>
          <input
            type="checkbox"
            checked={tasks[n]}
            onChange={() => setTasks(tasks.map((v, j) => (j === n ? !v : v)))}
          />
          <span>{row}</span>
        </label>
      ))}
    </div>
  )

  const heading = category === 'chat' ? ask : category === null ? title : category === 'check' ? checker : category === 'plan' ? t.plan : t.schemes
  const popup = ({ list: checklist, edit: savings, logout, profile: me })[page]
  const firstName = profile.name.trim().split(/\s+/)[0] || ''
  const avatarInitial = firstName ? firstName[0].toUpperCase() : '?'

  // SVG circular progress ring math (r = 52 -> circumference = 2 * pi * 52)
  const ringRadius = 52
  const ringCircumference = 2 * Math.PI * ringRadius
  const ringOffset = ringCircumference * (1 - percent / 100)

  const handleShellEscape = () => {
    if (isMobile && sidebarOpen) {
      closeMobileDrawer()
    } else {
      open('logout')
    }
  }

  return (
    <>
      <Modal
        lang={lang}
        label={heading}
        className={`sd${sidebarOpen ? ' is-nav-open' : ' is-nav-collapsed'}`}
        exit={handleShellEscape}
      >
        <div className="sd-wrap">
          {isMobile && sidebarOpen && (
            <div
              className="sd-backdrop"
              aria-hidden="true"
              onClick={closeMobileDrawer}
            />
          )}

          <aside id="dashboard-sidebar" aria-label={title}>
            <div className="sd-brand-row">
              <div className="sd-brand">
                <SakhiLogo variant="light" size="md" />
              </div>
              {isMobile && (
                <button
                  ref={drawerCloseRef}
                  type="button"
                  className="sd-drawer-close"
                  aria-label={t.close}
                  onClick={closeMobileDrawer}
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <nav className="sd-nav-group" aria-label={title}>
              {mainMenu.map(([Icon, label, key]) => {
                const isActive = activeNav === key
                return (
                  <button
                    type="button"
                    key={key}
                    data-action={key}
                    className={isActive ? 'is-active' : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => go(key)}
                  >
                    <Icon size={19} aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                )
              })}
            </nav>

            <div className="sd-nav-divider" aria-hidden="true" />

            <div className="sd-nav-group sd-nav-bottom">
              {accountMenu.map(([Icon, label, key]) => {
                const isActive = activeNav === key
                return (
                  <button
                    type="button"
                    key={key}
                    data-action={key}
                    className={isActive ? 'is-active' : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => go(key)}
                  >
                    <Icon size={19} aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                )
              })}
            </div>
          </aside>

          <div className={'sd-main' + (category === 'chat' ? ' is-chat' : '')} ref={mainRef}>
            <header className="sd-top">
              <button
                ref={toggleBtnRef}
                type="button"
                className="sd-icon-btn"
                aria-label={t.menu}
                aria-expanded={sidebarOpen}
                aria-controls="dashboard-sidebar"
                onClick={() => setSidebarOpen(prev => !prev)}
              >
                <PanelLeft size={20} />
              </button>
              <strong className="sd-page-title">{heading}</strong>
              <span className="sd-demo-pill">{L('Demo data', 'నమూనా డేటా', 'डेमो डेटा')}</span>
              <label className="sd-lang">
                <Globe size={15} aria-hidden="true" />
                <select value={lang} onChange={e => setLang(e.target.value)} aria-label={t.language}>
                  {Object.entries(languages).map(([key, value]) => (
                    <option key={key} value={key}>{value}</option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                className="sd-avatar"
                aria-label={me}
                title={me}
                onClick={() => go('profile')}
              >
                {avatarInitial}
              </button>
            </header>

            <div className={'sd-content' + (category === 'chat' ? ' is-chat' : '')}>
              {category === 'chat' ? (
                <Ask {...{ L, lang, profile, history, setHistory, go, money, budget, t, checker, rows, tasks, checklist }} />
              ) : category === 'check' ? (
                <ScamChecker L={L} />
              ) : category === 'plan' ? (
                <Planner L={L} goal={goal} money={money} budget={budget} setBudget={setBudget} edit={() => open('edit')} />
              ) : category !== null ? (
                <Schemes
                  key={category}
                  start={category}
                  i={i}
                  profile={profile}
                  saved={bookmarks}
                  setSaved={setBookmarks}
                  Modal={Modal}
                  lang={lang}
                  closeText={t.close}
                />
              ) : (
                <>
                  <section className="sd-banner">
                    <div className="sd-banner-copy">
                      <span className="sd-banner-kicker">{L('Your workspace', 'మీ డ్యాష్‌బోర్డ్', 'आपका कार्यक्षेत्र')}</span>
                      <h1>{L('Hello', 'నమస్తే', 'नमस्ते')}{firstName ? `, ${firstName}` : ''}!</h1>
                      <p>{L('Active goal', 'మీ లక్ష్యం', 'सक्रिय लक्ष्य')} · <strong>{goal}</strong></p>
                      <button type="button" className="solid" onClick={() => go('chat')}>
                        <MessageCircle size={18} aria-hidden="true" />
                        {ask}
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </button>
                    </div>
                  </section>

                  <section className="sd-kpi-grid" aria-label={L('Financial overview', 'ఆర్థిక సారాంశం', 'वित्तीय सारांश')}>
                    <article className="sd-kpi">
                      <span className="sd-kpi-icon sd-kpi-icon--peach" aria-hidden="true"><PiggyBank size={19} /></span>
                      <div>
                        <span className="sd-kpi-label">{L('Total savings', 'మొత్తం పొదుపు', 'कुल बचत')}</span>
                        <strong className="sd-kpi-value">{rupees(saved)}</strong>
                      </div>
                    </article>
                    <article className="sd-kpi">
                      <span className="sd-kpi-icon sd-kpi-icon--cream" aria-hidden="true"><Target size={19} /></span>
                      <div>
                        <span className="sd-kpi-label">{L('Savings target', 'పొదుపు లక్ష్యం', 'बचत लक्ष्य')}</span>
                        <strong className="sd-kpi-value">{rupees(target)}</strong>
                      </div>
                    </article>
                    <article className="sd-kpi">
                      <span className={`sd-kpi-icon ${exceeded || reached ? 'sd-kpi-icon--sage' : 'sd-kpi-icon--peach'}`} aria-hidden="true">
                        <Wallet size={19} />
                      </span>
                      <div>
                        <span className="sd-kpi-label">
                          {exceeded
                            ? L('Above target', 'లక్ష్యం కంటే అదనం', 'लक्ष्य से अधिक')
                            : L('Remaining', 'మిగిలిన మొత్తం', 'बाकी राशि')}
                        </span>
                        <strong className="sd-kpi-value">
                          {exceeded ? `+${rupees(surplus)}` : rupees(remaining)}
                        </strong>
                      </div>
                    </article>
                    <article className="sd-kpi">
                      <span className="sd-kpi-icon sd-kpi-icon--sage" aria-hidden="true"><TrendingUp size={19} /></span>
                      <div>
                        <span className="sd-kpi-label">{L('Monthly planned', 'నెలవారీ పొదుపు', 'मासिक योजना')}</span>
                        <strong className="sd-kpi-value">
                          {plannedMonthly !== null ? rupees(plannedMonthly) : '—'}
                        </strong>
                      </div>
                    </article>
                  </section>

                  <div className="sd-pair">
                    <section className="sd-card">
                      <div className="sd-title">
                        <span>{savings}</span>
                        <button type="button" className="sd-edit-btn" aria-label={L('Edit', 'మార్చండి', 'बदलें')} onClick={() => go('edit')}>
                          <Pencil size={15} aria-hidden="true" />
                          <span>{L('Edit', 'మార్చండి', 'बदलें')}</span>
                        </button>
                      </div>
                      <div className="sd-balance">
                        <div className="sd-ring-wrap" role="img" aria-label={`${percent}%`}>
                          <svg viewBox="0 0 128 128" className="sd-ring">
                            <circle className="sd-ring-track" cx="64" cy="64" r={ringRadius} />
                            <circle
                              className={`sd-ring-fill${exceeded || reached ? ' is-complete' : ''}`}
                              cx="64"
                              cy="64"
                              r={ringRadius}
                              strokeDasharray={ringCircumference}
                              strokeDashoffset={ringOffset}
                            />
                          </svg>
                          <b className="sd-ring-text">{percent}%</b>
                        </div>
                        <div className="sd-balance-info">
                          <strong>{goal}</strong>
                          <p>
                            {exceeded
                              ? L(
                                `Goal exceeded by ${rupees(surplus)}. You can raise your target or plan a new goal.`,
                                `లక్ష్యం ${rupees(surplus)} అదనంగా పూర్తయింది. కొత్త లక్ష్యం పెట్టుకోవచ్చు.`,
                                `लक्ष्य से ${rupees(surplus)} अधिक बचत हुई। आप नया लक्ष्य तय कर सकती हैं।`
                              )
                              : reached
                                ? L('Savings goal complete!', 'పొదుపు లక్ష్యం పూర్తయింది!', 'बचत लक्ष्य पूरा हुआ!')
                                : L(
                                  `${percent}% complete toward your target.`,
                                  `మీ లక్ష్యంలో ${percent}% పూర్తయింది.`,
                                  `आपके लक्ष्य का ${percent}% पूरा हुआ।`
                                )}
                          </p>
                          {(exceeded || reached) && (
                            <span className="sd-exceeded">
                              {exceeded
                                ? L(`+${rupees(surplus)} above target`, `+${rupees(surplus)} అదనం`, `+${rupees(surplus)} अधिक`)
                                : L('Completed', 'పూర్తయింది', 'पूरा हुआ')}
                            </span>
                          )}
                          <button type="button" className="sd-inline-link" onClick={() => go('plan')}>
                            {t.plan} <ChevronRight size={16} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </section>

                    <section className="sd-card">
                      <div className="sd-title">
                        <span>{checklist}</span>
                        <span className="sd-count-badge">
                          {remainingTasks === 0
                            ? L('All done', 'అన్నీ పూర్తయ్యాయి', 'सब पूरा')
                            : L(`${remainingTasks} left`, `${remainingTasks} మిగిలాయి`, `${remainingTasks} बाकी`)}
                        </span>
                      </div>
                      {list}
                    </section>
                  </div>

                  <div className="sd-section-label">{explore}</div>
                  <div className="sd-interests">
                    {topics.map(([Icon, label, desc, tone], n) => (
                      <button type="button" key={n} className={`sd-interest sd-interest--${tone}`} onClick={() => go(n)}>
                        <span className="sd-interest-icon" aria-hidden="true">
                          <Icon size={22} strokeWidth={1.75} />
                        </span>
                        <span className="sd-interest-body">
                          <strong>{label}</strong>
                          <span>{desc}</span>
                        </span>
                        <ChevronRight size={18} className="sd-interest-arrow" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Modal>

      {popup && (
        <Modal
          lang={lang}
          labelledBy={page === 'profile' ? 'sl-title' : 'sd-popup-title'}
          className={page === 'profile' ? 'sakhi-login sd-profile' : 'sd-popup'}
          exit={dismiss}
        >
          <button type="button" className="dismiss" aria-label={t.close} onClick={dismiss}><X size={20} /></button>
          {page === 'profile' ? (
            <div className="sl-body">
              <Profile
                initial={profile}
                lang={lang}
                close={dismiss}
                onAccept={v => {
                  update(v)
                  dismiss()
                }}
              />
            </div>
          ) : (
            <h2 id="sd-popup-title">{popup}</h2>
          )}
          {page === 'list' && list}
          {page === 'edit' && (
            <EditSavingsForm
              L={L}
              saved={saved}
              target={target}
              onSave={next => {
                setMoney(next)
                dismiss()
              }}
            />
          )}
          {page === 'logout' && (
            <>
              <p>
                {L(
                  'Logging out or refreshing clears this demo.',
                  'లాగ్ అవుట్ లేదా రిఫ్రెష్ చేస్తే వివరాలు తొలగిపోతాయి.',
                  'लॉग आउट या रिफ्रेश करने पर डेमो डेटा मिट जाएगा।'
                )}
              </p>
              <button type="button" className="solid" onClick={close}>{logout}</button>
            </>
          )}
        </Modal>
      )}
    </>
  )
}
