import {useState, useEffect, useRef} from 'react'
import {ArrowLeft, Landmark, Coins, ShieldCheck, ChevronRight, Send, Trash2} from 'lucide-react'
import {languages} from '../../copy'
import {labels, replyTo} from './demo'
import './chat.css'

export default function Chat({visible, close, lang, setLang, t}) {
  const dialog = useRef(null)
  const feed = useRef(null)
  const input = useRef(null)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([])
  const [pending, setPending] = useState('')
  const [title, back, clear, confirmText, sendLabel, demo, placeholder] = labels[lang]

  useEffect(() => {
    if (!visible) return
    const node = dialog.current
    const oldOverflow = document.body.style.overflow
    node.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      node.close()
      document.body.style.overflow = oldOverflow
    }
  }, [visible])

  useEffect(() => {
    if (!pending) return
    const timer = setTimeout(() => {
      setMessages(list => [...list, {text:pending, mine:false}])
      setPending('')
    }, 650)
    return () => clearTimeout(timer)
  }, [pending])

  useEffect(() => {
    if (visible && messages.length) feed.current.scrollTop = feed.current.scrollHeight
  }, [visible, messages, pending])

  function send(value) {
    const text = value.trim()
    if (!text || pending) return
    setMessages(list => [...list, {text, mine:true}])
    setDraft('')
    setPending(replyTo(text, lang))
    input.current.focus()
  }

  function reset() {
    if (!window.confirm(confirmText)) return
    setPending('')
    setMessages([])
    setDraft('')
  }

  return <dialog className="sc" ref={dialog} aria-label={t.chat} onCancel={close} lang={lang}>
    <div className="sc-top">
      <button type="button" aria-label={back} title={back} onClick={close}><ArrowLeft/></button>
      <strong>Sakhi</strong>
      <select aria-label={t.language} value={lang} onChange={e => setLang(e.target.value)}>
        {Object.entries(languages).map(([id,name]) => <option key={id} value={id}>{name}</option>)}
      </select>
      <button type="button" aria-label={clear} title={clear} onClick={reset} disabled={!messages.length && !draft}><Trash2 size={20}/></button>
    </div>
    <div className="sc-feed" ref={feed}>
      {messages.length === 0 ? <div className="sc-intro">
        <img src="/sakhi.svg" alt="" width="64" height="64"/>
        <h2>{title}</h2>
        {[[t.find, Landmark],[t.save, Coins],[t.check, ShieldCheck]].map(([label,Icon]) =>
          <button type="button" key={label} onClick={() => send(label)}>
            <Icon/>{label}<ChevronRight/>
          </button>)}
      </div> : <div className="sc-log" role="log" aria-live="polite">
        {messages.map((m,i) => <p className={m.mine ? 'sc-you' : 'sc-answer'} key={i}>{m.text}</p>)}
        {pending && <p className="sc-answer sc-wait">•••</p>}
      </div>}
    </div>
    <div className="sc-end">
      <form onSubmit={e => {e.preventDefault(); send(draft)}}>
        <input ref={input} value={draft} onChange={e => setDraft(e.target.value)} maxLength={1500} aria-label={t.chat} placeholder={placeholder} autoComplete="off"/>
        <button aria-label={sendLabel} disabled={!!pending || !draft.trim()}><Send size={20}/></button>
      </form>
      <small>{demo}</small>
    </div>
  </dialog>
}
