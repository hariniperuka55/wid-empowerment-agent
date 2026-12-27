import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  House, Landmark, Coins, ListChecks, MessageCircle, ShieldCheck,
  UserRound, Settings, LogOut, PanelLeft, Globe, X
} from 'lucide-react'
import SakhiLogo from '../sakhi/components/SakhiLogo'
import { useTranslation } from '../hooks/useTranslation'
import { useAuth } from '../context/AuthContext'
import { useAppData } from '../context/AppDataContext'
import { useNotifications } from '../context/NotificationContext'

export default function AppLayout({ title, children, isChat = false }) {
  const { lang, setLang, languages, t } = useTranslation()
  const { profile, isAuthenticated, logout } = useAuth()
  const { resetAllDemoData } = useAppData()
  const { confirm, notify } = useNotifications()
  const navigate = useNavigate()

  const toggleBtnRef = useRef(null)
  const drawerCloseRef = useRef(null)

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 860px)').matches : false
  )
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? !window.matchMedia('(max-width: 860px)').matches : true
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)')
    const onChange = e => {
      setIsMobile(e.matches)
      setSidebarOpen(!e.matches)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!isMobile || !sidebarOpen) return
    drawerCloseRef.current?.focus()
    const onKeyDown = e => {
      if (e.key === 'Escape') {
        setSidebarOpen(false)
        toggleBtnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMobile, sidebarOpen])

  const closeDrawer = () => {
    if (!isMobile) return
    setSidebarOpen(false)
    toggleBtnRef.current?.focus()
  }

  const handleLogout = async () => {
    const ok = await confirm({
      title: t('auth.logoutTitle'),
      message: t('auth.logoutMessage'),
      confirmLabel: t('nav.logout'),
      cancelLabel: t('common.cancel'),
      tone: 'danger',
    })
    if (!ok) return
    resetAllDemoData()
    logout()
    notify(t('auth.logoutSuccess'), 'info')
    navigate('/', { replace: true })
  }

  const mainNav = [
    ...(isAuthenticated ? [{ to: '/dashboard', label: t('nav.dashboard'), Icon: House }] : [{ to: '/', label: t('nav.home'), Icon: House }]),
    { to: '/schemes', label: t('nav.schemes'), Icon: Landmark },
    { to: '/money-planner', label: t('nav.planner'), Icon: Coins },
    { to: '/checklist', label: t('nav.checklist'), Icon: ListChecks },
    { to: '/ask-sakhi', label: t('nav.askSakhi'), Icon: MessageCircle },
    { to: '/scam-checker', label: t('nav.scamChecker'), Icon: ShieldCheck },
  ]

  const firstName = profile?.name?.trim().split(/\s+/)[0] || ''
  const avatarInitial = firstName ? firstName[0].toUpperCase() : 'G'

  return (
    <div className="sakhi" lang={lang}>
      <div className={`sd-shell${sidebarOpen ? ' is-nav-open' : ' is-nav-collapsed'}`}>
        {isMobile && sidebarOpen && (
          <div className="sd-backdrop" aria-hidden="true" onClick={closeDrawer} />
        )}

        <aside id="dashboard-sidebar" aria-label={t('nav.workspace')}>
          <div className="sd-brand-row">
            <Link to={isAuthenticated ? '/dashboard' : '/'} className="sd-brand" onClick={closeDrawer}>
              <SakhiLogo variant="light" size="md" />
            </Link>
            {isMobile && (
              <button
                ref={drawerCloseRef}
                type="button"
                className="sd-drawer-close"
                aria-label={t('common.close')}
                onClick={closeDrawer}
              >
                <X size={20} />
              </button>
            )}
          </div>

          <nav className="sd-nav-group" aria-label={t('nav.workspace')}>
            {mainNav.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/' || to === '/dashboard'}
                onClick={closeDrawer}
                className={({ isActive }) => `sd-nav-link${isActive ? ' is-active' : ''}`}
              >
                <Icon size={19} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="sd-nav-divider" aria-hidden="true" />

          <div className="sd-nav-group sd-nav-bottom">
            {isAuthenticated && (
              <NavLink
                to="/profile"
                onClick={closeDrawer}
                className={({ isActive }) => `sd-nav-link${isActive ? ' is-active' : ''}`}
              >
                <UserRound size={19} aria-hidden="true" />
                <span>{t('nav.profile')}</span>
              </NavLink>
            )}
            <NavLink
              to="/settings"
              onClick={closeDrawer}
              className={({ isActive }) => `sd-nav-link${isActive ? ' is-active' : ''}`}
            >
              <Settings size={19} aria-hidden="true" />
              <span>{t('nav.settings')}</span>
            </NavLink>
            {isAuthenticated ? (
              <button type="button" className="sd-nav-link" onClick={handleLogout}>
                <LogOut size={19} aria-hidden="true" />
                <span>{t('nav.logout')}</span>
              </button>
            ) : (
              <Link to="/login" className="sd-nav-link" onClick={closeDrawer}>
                <UserRound size={19} aria-hidden="true" />
                <span>{t('nav.login')}</span>
              </Link>
            )}
          </div>
        </aside>

        <div className={`sd-main${isChat ? ' is-chat' : ''}`}>
          <header className="sd-top">
            <button
              ref={toggleBtnRef}
              type="button"
              className="sd-icon-btn"
              aria-label={t('common.menu')}
              aria-expanded={sidebarOpen}
              aria-controls="dashboard-sidebar"
              onClick={() => setSidebarOpen(prev => !prev)}
            >
              <PanelLeft size={20} />
            </button>
            <strong className="sd-page-title">{title}</strong>
            <span className="sd-demo-pill">{t('common.demoData')}</span>
            <label className="sd-lang">
              <Globe size={15} aria-hidden="true" />
              <select value={lang} onChange={e => setLang(e.target.value)} aria-label={t('common.language')}>
                {languages.map(item => (
                  <option key={item.code} value={item.code}>{item.nativeLabel}</option>
                ))}
              </select>
            </label>
            <Link
              to={isAuthenticated ? '/profile' : '/login'}
              className="sd-avatar"
              aria-label={isAuthenticated ? t('nav.profile') : t('nav.login')}
              title={isAuthenticated ? t('nav.profile') : t('nav.login')}
            >
              {avatarInitial}
            </Link>
          </header>

          <main className={`sd-content${isChat ? ' is-chat' : ''}`}>
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
