import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Coins, Landmark, ListChecks, RotateCcw,
  Send, ShieldAlert, ShieldCheck, Trash2
} from 'lucide-react'
import SakhiLogo from '../sakhi/components/SakhiLogo'
import { useTranslation } from '../hooks/useTranslation'
import { useAuth } from '../context/AuthContext'
import { useAppData } from '../context/AppDataContext'
import { useNotifications } from '../context/NotificationContext'
import { formatINR } from '../utils/finance'

export default function UnifiedChat({ initialPrompt = '' }) {
  const { t } = useTranslation()
  const { profile, isAuthenticated } = useAuth()
  const {
    chatMessages,
    chatLoading,
    chatError,
    sendMessage,
    retryLastChat,
    clearChat,
  } = useAppData()
  const { confirm } = useNotifications()

  const [draft, setDraft] = useState(initialPrompt)
  const feedRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight
    }
  }, [chatMessages, chatLoading, chatError])

  const suggestions = [
    { key: 'schemes', Icon: Landmark, label: t('chat.suggestions.schemes') },
    { key: 'savings', Icon: Coins, label: t('chat.suggestions.savings') },
    { key: 'checklist', Icon: ListChecks, label: t('chat.suggestions.checklist') },
    { key: 'scam', Icon: ShieldCheck, label: t('chat.suggestions.scam') },
  ]

  const firstName = profile?.name?.trim().split(/\s+/)[0] || ''

  const handleSubmit = e => {
    e.preventDefault()
    if (!draft.trim() || chatLoading) return
    const text = draft
    setDraft('')
    sendMessage(text)
    inputRef.current?.focus()
  }

  const handleClear = async () => {
    const ok = await confirm({
      title: t('chat.clearTitle'),
      message: t('chat.clearMessage'),
      confirmLabel: t('chat.clearChat'),
      cancelLabel: t('common.cancel'),
      tone: 'danger',
    })
    if (!ok) return
    clearChat()
    setDraft('')
    inputRef.current?.focus()
  }

  const renderStructured = structured => {
    if (!structured) return null

    if (structured.type === 'schemes' && structured.items?.length) {
      return (
        <div className="uc-structured uc-schemes">
          {structured.items.map(item => (
            <Link to={`/schemes/${item.id}`} className="uc-scheme-card" key={item.id}>
              <span className="uc-scheme-level">
                {item.level === 'state' ? t('schemes.levelState') : t('schemes.levelCentral')}
              </span>
              <strong>{item.name}</strong>
              <span>{item.overview}</span>
              <span className="uc-inline-link">
                {t('common.viewDetails')} <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      )
    }

    if (structured.type === 'plan') {
      return (
        <div className="uc-structured uc-plan">
          <div><span>{t('dashboard.totalSavings')}</span><strong>{formatINR(structured.saved)}</strong></div>
          <div><span>{t('dashboard.savingsTarget')}</span><strong>{formatINR(structured.target)}</strong></div>
          <div><span>{t('dashboard.monthlyPlanned')}</span><strong>{formatINR(structured.monthly)}</strong></div>
          <div><span>{structured.percent}%</span></div>
        </div>
      )
    }

    if (structured.type === 'checklist') {
      return (
        <div className="uc-structured uc-checklist">
          <strong>{structured.done} / {structured.total} {t('common.completed')}</strong>
          <ul>
            {structured.items.map((item, idx) => (
              <li key={idx} className={item.completed ? 'is-done' : undefined}>
                {item.completed ? '✓' : '○'} {item.label}
              </li>
            ))}
          </ul>
        </div>
      )
    }

    if (structured.type === 'scam_warning') {
      return (
        <div className="uc-structured uc-warning">
          <strong><ShieldAlert size={16} aria-hidden="true" /> {structured.title}</strong>
          <ul>
            {structured.tips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>
      )
    }

    return null
  }

  return (
    <section className="ask uc-shell">
      <div className="ask-bar">
        <span>{isAuthenticated ? t('chat.authBadge') : t('chat.guestBadge')}</span>
        <button
          type="button"
          disabled={!chatMessages.length && !draft}
          onClick={handleClear}
        >
          <Trash2 size={15} aria-hidden="true" />
          {t('chat.clearChat')}
        </button>
      </div>

      <div className="ask-feed" ref={feedRef} role="log" aria-live="polite" aria-busy={chatLoading}>
        <div className="ask-welcome">
          {!chatMessages.length && (
            <div className="ask-welcome-emblem">
              <SakhiLogo variant="dark" size="md" markOnly />
            </div>
          )}
          <h2>{firstName ? t('chat.welcomeName', { name: firstName }) : t('chat.welcomeTitle')}</h2>
          <p>{t('chat.welcomeDesc')}</p>
        </div>

        {chatMessages.map(msg => (
          <div className={`uc-msg uc-msg--${msg.role}`} key={msg.id}>
            {msg.role === 'user' ? (
              <p className="uc-bubble-user">{msg.text}</p>
            ) : (
              <div className="uc-bubble-assistant">
                <b>{t('brand.name')}</b>
                <p>{msg.text}</p>
                {renderStructured(msg.structured)}
                {msg.citations?.length > 0 && (
                  <small className="uc-citations">{msg.citations.join(' · ')}</small>
                )}
                {msg.action && (
                  <Link to={msg.action.to} className="uc-action-link">
                    {msg.action.label} <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </div>
        ))}

        {chatLoading && (
          <div className="uc-msg uc-msg--assistant">
            <div className="uc-bubble-assistant sakhi-chat-wait" aria-label={t('common.loading')}>
              •••
            </div>
          </div>
        )}

        {chatError && (
          <div className="sakhi-error-banner" role="alert">
            <span>{t(chatError.messageKey)}</span>
            <button type="button" onClick={retryLastChat}>
              <RotateCcw size={14} aria-hidden="true" /> {t('common.retry')}
            </button>
          </div>
        )}
      </div>

      <div className="ask-actions">
        {suggestions.map(({ key, Icon, label }) => (
          <button type="button" key={key} onClick={() => sendMessage(label)} disabled={chatLoading}>
            <Icon size={16} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          value={draft}
          onChange={e => setDraft(e.target.value)}
          maxLength={600}
          aria-label={t('chat.title')}
          placeholder={t('chat.placeholder')}
          autoComplete="off"
        />
        <button type="submit" disabled={chatLoading || !draft.trim()} aria-label={t('chat.send')}>
          <Send size={18} />
        </button>
      </form>
      <p className="ask-note">{t('chat.note')}</p>
    </section>
  )
}
