import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Landmark, Coins, ShieldCheck, ChevronRight, Send, Trash2 } from 'lucide-react'
import { languages } from '../../copy'
import SakhiLogo from '../SakhiLogo'
import { labels, replyTo, containsSensitiveInfo, privacyNotice } from './demo'
import './chat.css'

export default function Chat({ visible, close, lang, setLang, t }) {
  const dialog = useRef(null)
  const feed = useRef(null)
  const input = useRef(null)
  const lastFocused = useRef(null)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([])
  const [pending, setPending] = useState('')
  const [title, back, clear, confirmText, sendLabel, demo, placeholder] = labels[lang] || labels.en

  useEffect(() => {
    if (!visible) return
    const node = dialog.current
    if (!node) return
    lastFocused.current = document.activeElement
    const oldOverflow = document.body.style.overflow
    node.showModal()
    document.body.style.overflow = 'hidden'
    input.current?.focus()
    return () => {
      if (node.open) node.close()
      document.body.style.overflow = oldOverflow
      if (lastFocused.current && typeof lastFocused.current.focus === 'function') {
        lastFocused.current.focus()
      }
    }
  }, [visible])

  useEffect(() => {
    if (!pending) return
    const timer = setTimeout(() => {
      setMessages(list => [...list, { text: pending, mine: false }])
      setPending('')
    }, 650)
    return () => clearTimeout(timer)
  }, [pending])

  useEffect(() => {
    if (visible && messages.length && feed.current) {
      feed.current.scrollTop = feed.current.scrollHeight
    }
  }, [visible, messages, pending])

  function send(value) {
    const text = value.trim()
    if (!text || pending) return
    const hidden = containsSensitiveInfo(text)
    const displayText = hidden ? (privacyNotice[lang] || privacyNotice.en) : text
    setMessages(list => [...list, { text: displayText, mine: true }])
    setDraft('')
    setPending(hidden ? replyTo('loan scam otp', lang) : replyTo(text, lang))
    input.current?.focus()
  }

  function reset() {
    if (!window.confirm(confirmText)) return
    setPending('')
    setMessages([])
    setDraft('')
    input.current?.focus()
  }

  return (
    <dialog className="sakhi-chat" ref={dialog} aria-label={t.chat} onCancel={e => { e.preventDefault(); close() }} lang={lang}>
      <div className="sakhi-chat-top">
        <button type="button" aria-label={back} title={back} onClick={close}><ArrowLeft /></button>
        <div className="sakhi-chat-brand">
          <SakhiLogo variant="dark" size="sm" />
        </div>
        <select aria-label={t.language} value={lang} onChange={e => setLang(e.target.value)}>
          {Object.entries(languages).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
        <button type="button" aria-label={clear} title={clear} onClick={reset} disabled={!messages.length && !draft}>
          <Trash2 size={20} />
        </button>
      </div>
      <div className="sakhi-chat-feed" ref={feed}>
        {messages.length === 0 ? (
          <div className="sakhi-chat-intro">
            <div className="sakhi-chat-emblem">
              <SakhiLogo variant="dark" size="lg" markOnly />
            </div>
            <h2>{title}</h2>
            {[[t.find, Landmark], [t.save, Coins], [t.check, ShieldCheck]].map(([label, Icon]) => (
              <button type="button" key={label} onClick={() => send(label)}>
                <Icon />{label}<ChevronRight />
              </button>
            ))}
          </div>
        ) : (
          <div className="sakhi-chat-log" role="log" aria-live="polite" aria-busy={!!pending}>
            {messages.map((m, i) => (
              <p className={m.mine ? 'sakhi-chat-you' : 'sakhi-chat-answer'} key={i}>{m.text}</p>
            ))}
            {pending && <p className="sakhi-chat-answer sakhi-chat-wait" aria-label="Loading">•••</p>}
          </div>
        )}
      </div>
      <div className="sakhi-chat-end">
        <form onSubmit={e => { e.preventDefault(); send(draft) }}>
          <input
            ref={input}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            maxLength={1500}
            aria-label={t.chat}
            placeholder={placeholder}
            autoComplete="off"
          />
          <button type="submit" aria-label={sendLabel} disabled={!!pending || !draft.trim()}>
            <Send size={20} />
          </button>
        </form>
        <small>{demo}</small>
      </div>
    </dialog>
  )
}
