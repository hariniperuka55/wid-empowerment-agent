import { useEffect, useState } from 'react'
import { Globe, Menu, X } from 'lucide-react'
import { languages } from '../copy'
import SakhiLogo from './SakhiLogo'

export default function Header({ t, lang, setLang, open, activePage }) {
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

  function navigate(key) {
    setExpanded(false)
    if (key === 'home') {
      open(null)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      open(key)
    }
  }

  const currentNav = !activePage ? 'home' : activePage

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner">
        <button type="button" className="brand" onClick={() => navigate('home')} aria-label="Sakhi Home">
          <SakhiLogo variant="dark" size="md" />
        </button>

        <nav id="primary-nav" className={expanded ? 'expanded' : ''} aria-label={t.menu}>
          {['home', 'schemes', 'plan', 'about'].map(key => (
            <button
              type="button"
              key={key}
              aria-current={currentNav === key ? 'page' : undefined}
              onClick={() => navigate(key)}
            >
              {t[key]}
            </button>
          ))}
          <button type="button" className="nav-mobile-login solid" onClick={() => navigate('login')}>
            {t.login}
          </button>
        </nav>

        <div className="header-controls">
          <label className="language">
            <Globe size={16} aria-hidden="true" />
            <select value={lang} aria-label={t.language} onChange={e => setLang(e.target.value)}>
              {Object.entries(languages).map(([code, name]) => (
                <option key={code} value={code}>{name}</option>
              ))}
            </select>
          </label>
          <button type="button" className="solid header-login" onClick={() => navigate('login')}>
            {t.login}
          </button>
          <button
            type="button"
            className="menu"
            aria-expanded={expanded}
            aria-controls="primary-nav"
            aria-label={t.menu}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {expanded && (
        <div
          className="nav-backdrop"
          aria-hidden="true"
          onClick={() => setExpanded(false)}
        />
      )}
    </header>
  )
}
