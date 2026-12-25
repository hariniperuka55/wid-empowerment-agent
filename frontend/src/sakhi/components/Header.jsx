import { useEffect, useState } from 'react'
import { Globe, Menu, X } from 'lucide-react'
import { languages } from '../copy'

export default function Header({ t, lang, setLang, open, activePage }) {
  const [expanded, setExpanded] = useState(false)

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
    <header>
      <button type="button" className="brand" onClick={() => navigate('home')}>
        <span aria-hidden="true"><i /><i /><i /></span>Sakhi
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
      </nav>
      <label className="language">
        <Globe size={18} aria-hidden="true" />
        <select value={lang} aria-label={t.language} onChange={e => setLang(e.target.value)}>
          {Object.entries(languages).map(([code, name]) => (
            <option key={code} value={code}>{name}</option>
          ))}
        </select>
      </label>
      <button type="button" className="solid" onClick={() => navigate('login')}>{t.login}</button>
      <button
        type="button"
        className="menu"
        aria-expanded={expanded}
        aria-controls="primary-nav"
        aria-label={t.menu}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? <X /> : <Menu />}
      </button>
    </header>
  )
}
