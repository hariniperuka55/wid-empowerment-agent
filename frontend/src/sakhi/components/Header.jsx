import { useState } from 'react'
import { Globe, Menu, X } from 'lucide-react'
import { languages } from '../copy'

export default function Header({ t, lang, setLang, open }) {
  const [expanded, setExpanded] = useState(false)
  function navigate(key) {
    setExpanded(false)
    if (key === 'home') window.scrollTo(0, 0)
    else open(key)
  }
  return <header>
    <button className="brand" onClick={() => navigate('home')}>
      <span aria-hidden="true"><i/><i/><i/></span>Sakhi
    </button>
    <nav className={expanded ? 'expanded' : ''}>
      {['home', 'schemes', 'plan', 'about'].map(key =>
        <button key={key} onClick={() => navigate(key)}>{t[key]}</button>)}
    </nav>
    <label className="language"><Globe size={18}/>
      <select value={lang} aria-label={t.language} onChange={e => setLang(e.target.value)}>
        {Object.entries(languages).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
      </select>
    </label>
    <button className="solid" onClick={() => navigate('login')}>{t.login}</button>
    <button className="menu" aria-expanded={expanded} aria-label={t.menu} onClick={() => setExpanded(!expanded)}>
      {expanded ? <X/> : <Menu/>}
    </button>
  </header>
}
