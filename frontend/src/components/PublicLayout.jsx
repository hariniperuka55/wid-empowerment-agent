import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ArrowUp, Globe, Menu, MessageCircle, X } from 'lucide-react'
import SakhiLogo from '../sakhi/components/SakhiLogo'
import { useTranslation } from '../hooks/useTranslation'
import { useAuth } from '../context/AuthContext'

export default function PublicLayout({ children, showBubble = true }) {
  const { lang, setLang, languages, t } = useTranslation()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [expanded, setExpanded] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!expanded) return
    const onKeyDown = e => {
      if (e.key === 'Escape') setExpanded(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [expanded])

  const navItems = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/schemes', label: t('nav.schemes') },
    { to: '/money-planner', label: t('nav.planner') },
    { to: '/about', label: t('nav.about') },
  ]

  const ctaTo = isAuthenticated ? '/dashboard' : '/login'
  const ctaLabel = isAuthenticated ? t('nav.dashboard') : t('nav.login')

  return (
    <div className="sakhi" lang={lang}>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-inner">
          <Link to="/" className="brand" onClick={() => setExpanded(false)} aria-label={t('brand.name')}>
            <SakhiLogo variant="dark" size="md" />
          </Link>

          <nav id="primary-nav" className={expanded ? 'expanded' : ''} aria-label={t('common.menu')}>
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setExpanded(false)}
                className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to={ctaTo}
              className="nav-mobile-login solid"
              onClick={() => setExpanded(false)}
            >
              {ctaLabel}
            </Link>
          </nav>

          <div className="header-controls">
            <label className="language">
              <Globe size={16} aria-hidden="true" />
              <select value={lang} aria-label={t('common.language')} onChange={e => setLang(e.target.value)}>
                {languages.map(item => (
                  <option key={item.code} value={item.code}>{item.nativeLabel}</option>
                ))}
              </select>
            </label>
            <Link to={ctaTo} className="solid header-login">
              {ctaLabel}
            </Link>
            <button
              type="button"
              className="menu"
              aria-expanded={expanded}
              aria-controls="primary-nav"
              aria-label={t('common.menu')}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {expanded && (
          <div className="nav-backdrop" aria-hidden="true" onClick={() => setExpanded(false)} />
        )}
      </header>

      <main>{children}</main>

      <footer className="sakhi-footer">
        <div className="section-shell">
          <div className="footer-grid">
            <div className="footer-brand">
              <SakhiLogo variant="light" size="lg" />
              <p className="footer-tagline">{t('brand.tagline')}</p>
              <p className="footer-privacy">{t('footer.privacy')}</p>
            </div>

            <div className="footer-column">
              <h3>{t('footer.quickLinks')}</h3>
              <Link to="/">{t('nav.home')}</Link>
              <Link to="/about">{t('nav.about')}</Link>
              <Link to="/#faq">{t('footer.faq')}</Link>
              <Link to="/privacy">{t('nav.privacy')}</Link>
              <Link to="/terms">{t('nav.terms')}</Link>
            </div>

            <div className="footer-column">
              <h3>{t('footer.services')}</h3>
              <Link to="/schemes">{t('nav.schemes')}</Link>
              <Link to="/money-planner">{t('nav.planner')}</Link>
              <Link to="/scam-checker">{t('nav.scamChecker')}</Link>
              <Link to="/ask-sakhi">{t('nav.askSakhi')}</Link>
            </div>

            <div className="footer-column">
              <h3>{t('footer.language')}</h3>
              {languages.map(item => (
                <button
                  type="button"
                  key={item.code}
                  className={lang === item.code ? 'is-active' : undefined}
                  aria-pressed={lang === item.code}
                  onClick={() => setLang(item.code)}
                >
                  {item.nativeLabel}
                </button>
              ))}
            </div>
          </div>

          <p className="footer-disclaimer">{t('footer.disclaimer')}</p>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} {t('brand.name')}. {t('footer.rights')}</p>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <ArrowUp size={16} aria-hidden="true" />
              {t('footer.backToTop')}
            </button>
          </div>
        </div>
      </footer>

      {showBubble && (
        <button
          type="button"
          className="bubble"
          aria-label={t('nav.askSakhi')}
          onClick={() => navigate('/ask-sakhi')}
        >
          <MessageCircle size={24} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
