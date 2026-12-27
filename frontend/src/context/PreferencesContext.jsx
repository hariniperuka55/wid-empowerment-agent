import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, translate, formatLocalizedDate } from '../i18n'
import { formatINR } from '../utils/finance'

// ONLY safe UI preferences are persisted in localStorage.
// No personal, financial, authentication, or chat data is ever stored here.
const STORAGE_KEY = 'sakhi.prefs.v1'

function loadSafePreferences() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    const validLang = SUPPORTED_LANGUAGES.some(l => l.code === parsed?.lang) ? parsed.lang : DEFAULT_LANGUAGE
    const validTextSize = ['normal', 'large', 'xlarge'].includes(parsed?.textSize) ? parsed.textSize : 'normal'
    const validMotion = ['system', 'on', 'off'].includes(parsed?.reducedMotion) ? parsed.reducedMotion : 'system'
    return { lang: validLang, textSize: validTextSize, reducedMotion: validMotion }
  } catch {
    return null
  }
}

const PreferencesContext = createContext(null)

export function PreferencesProvider({ children }) {
  const [prefs, setPrefs] = useState(() => loadSafePreferences() || {
    lang: DEFAULT_LANGUAGE,
    textSize: 'normal',
    reducedMotion: 'system',
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
    } catch {
      // Ignore storage quota/private mode errors safely.
    }
  }, [prefs])

  useEffect(() => {
    document.documentElement.lang = prefs.lang
    document.documentElement.dataset.textSize = prefs.textSize
    document.documentElement.dataset.reducedMotion = prefs.reducedMotion
  }, [prefs])

  const setLang = useCallback(lang => {
    if (!SUPPORTED_LANGUAGES.some(l => l.code === lang)) return
    setPrefs(prev => ({ ...prev, lang }))
  }, [])

  const setTextSize = useCallback(textSize => {
    if (!['normal', 'large', 'xlarge'].includes(textSize)) return
    setPrefs(prev => ({ ...prev, textSize }))
  }, [])

  const setReducedMotion = useCallback(reducedMotion => {
    if (!['system', 'on', 'off'].includes(reducedMotion)) return
    setPrefs(prev => ({ ...prev, reducedMotion }))
  }, [])

  const t = useCallback((key, params) => translate(prefs.lang, key, params), [prefs.lang])
  const formatDate = useCallback((value, options) => formatLocalizedDate(value, prefs.lang, options), [prefs.lang])

  const value = useMemo(() => ({
    lang: prefs.lang,
    textSize: prefs.textSize,
    reducedMotion: prefs.reducedMotion,
    setLang,
    setTextSize,
    setReducedMotion,
    t,
    formatCurrency: formatINR,
    formatDate,
    languages: SUPPORTED_LANGUAGES,
  }), [prefs, setLang, setTextSize, setReducedMotion, t, formatDate])

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePreferences() {
  const ctx = useContext(PreferencesContext)
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider')
  return ctx
}
