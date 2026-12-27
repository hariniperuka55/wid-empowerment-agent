import { Link, useNavigate } from 'react-router-dom'
import { LogOut, Trash2 } from 'lucide-react'
import AppLayout from '../components/AppLayout'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useAuth } from '../context/AuthContext'
import { useAppData } from '../context/AppDataContext'
import { useNotifications } from '../context/NotificationContext'

export default function SettingsPage() {
  const { lang, setLang, textSize, setTextSize, reducedMotion, setReducedMotion, languages, t, formatDate } = useTranslation()
  const { isAuthenticated, consentAccepted, consentTimestamp, setConsent, logout, deleteDemoAccount } = useAuth()
  const { clearChat, resetAllDemoData } = useAppData()
  const { confirm, notify } = useNotifications()
  const navigate = useNavigate()
  useDocumentTitle('titles.settings')

  const handleClearChat = async () => {
    const ok = await confirm({
      title: t('chat.clearTitle'),
      message: t('chat.clearMessage'),
      confirmLabel: t('chat.clearChat'),
      tone: 'danger',
    })
    if (!ok) return
    clearChat()
    notify(t('settings.chatCleared'), 'info')
  }

  const handleWithdraw = async () => {
    const ok = await confirm({
      title: t('settings.revokeConsent'),
      message: t('settings.withdrawWarning'),
      confirmLabel: t('settings.revokeConsent'),
      tone: 'danger',
    })
    if (!ok) return
    try {
      await setConsent(false)
    } catch {
      notify(t('errors.server'), 'error')
      return
    }
    resetAllDemoData()
    logout()
    navigate('/', { replace: true })
    notify(t('auth.logoutSuccess'), 'info')
  }

  const handleDeleteDemo = async () => {
    const ok = await confirm({
      title: t('settings.deleteTitle'),
      message: t('settings.deleteMessage'),
      confirmLabel: t('settings.deleteAccount'),
      tone: 'danger',
    })
    if (!ok) return
    try {
      await deleteDemoAccount()
    } catch {
      notify(t('errors.server'), 'error')
      return
    }
    resetAllDemoData()
    notify(t('settings.deleteSuccess'), 'success')
    navigate('/', { replace: true })
  }

  const handleLogout = async () => {
    const ok = await confirm({
      title: t('auth.logoutTitle'),
      message: t('auth.logoutMessage'),
      confirmLabel: t('nav.logout'),
      tone: 'danger',
    })
    if (!ok) return
    resetAllDemoData()
    logout()
    notify(t('auth.logoutSuccess'), 'info')
    navigate('/', { replace: true })
  }

  return (
    <AppLayout title={t('settings.title')}>
      <div className="sakhi-page-header">
        <h1>{t('settings.title')}</h1>
        <p>{t('settings.subtitle')}</p>
      </div>

      <section className="sakhi-panel-card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', marginBottom: '14px' }}>
          {t('settings.appearance')}
        </h2>
        <div className="sakhi-field-grid">
          <div className="sakhi-field">
            <label htmlFor="st-lang">{t('common.language')}</label>
            <select id="st-lang" value={lang} onChange={e => { setLang(e.target.value); notify(t('settings.savedPrefs'), 'success') }}>
              {languages.map(l => <option key={l.code} value={l.code}>{l.nativeLabel}</option>)}
            </select>
          </div>
          <div className="sakhi-field">
            <label htmlFor="st-size">{t('settings.textSize')}</label>
            <select id="st-size" value={textSize} onChange={e => { setTextSize(e.target.value); notify(t('settings.savedPrefs'), 'success') }}>
              {['normal', 'large', 'xlarge'].map(sz => (
                <option key={sz} value={sz}>{t(`settings.textSizes.${sz}`)}</option>
              ))}
            </select>
          </div>
          <div className="sakhi-field">
            <label htmlFor="st-motion">{t('settings.reducedMotion')}</label>
            <select id="st-motion" value={reducedMotion} onChange={e => { setReducedMotion(e.target.value); notify(t('settings.savedPrefs'), 'success') }}>
              {['system', 'on', 'off'].map(opt => (
                <option key={opt} value={opt}>{t(`settings.motionOptions.${opt}`)}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="sakhi-panel-card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', marginBottom: '10px' }}>
          {t('settings.privacySection')}
        </h2>
        <p style={{ color: 'var(--ink-muted)', fontSize: '14.5px', marginBottom: '14px' }}>
          {t('settings.privacyInfo')}
        </p>
        {isAuthenticated && <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <span className={`sakhi-badge ${consentAccepted ? 'sakhi-badge--sage' : 'sakhi-badge--cream'}`}>
            {t('settings.consentStatus')}: {consentAccepted ? t('consent.granted') : t('consent.revoked')}
            {consentTimestamp ? ` · ${formatDate(consentTimestamp)}` : ''}
          </span>
          <button
            type="button"
            className="sakhi-btn-ghost"
            onClick={handleWithdraw}
          >
            {consentAccepted ? t('settings.revokeConsent') : t('settings.grantConsent')}
          </button>
        </div>}
      </section>

      <section className="sakhi-panel-card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', marginBottom: '14px' }}>
          {t('settings.sessionSection')}
        </h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="sakhi-btn-ghost" onClick={handleClearChat}>
            <Trash2 size={15} aria-hidden="true" /> {t('settings.clearHistory')}
          </button>
          {isAuthenticated && (
            <button type="button" className="sakhi-btn-ghost" onClick={handleLogout}>
              <LogOut size={15} aria-hidden="true" /> {t('nav.logout')}
            </button>
          )}
          {isAuthenticated && <button type="button" className="sakhi-btn-danger" onClick={handleDeleteDemo}>
            <Trash2 size={15} aria-hidden="true" /> {t('settings.deleteAccount')}
          </button>}
        </div>
      </section>

      <section className="sakhi-panel-card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', marginBottom: '10px' }}>
          {t('settings.legalLinks')}
        </h2>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link to="/privacy" className="sakhi-btn-ghost">{t('nav.privacy')}</Link>
          <Link to="/terms" className="sakhi-btn-ghost">{t('nav.terms')}</Link>
        </div>
      </section>
    </AppLayout>
  )
}
