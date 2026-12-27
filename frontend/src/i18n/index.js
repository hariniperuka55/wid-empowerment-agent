import en from './en.json'
import te from './te.json'
import hi from './hi.json'

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English', locale: 'en-IN' },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు', locale: 'te-IN' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', locale: 'hi-IN' },
]

export const dictionaries = { en, te, hi }

export const DEFAULT_LANGUAGE = 'en'

function getByPath(obj, path) {
  if (!obj || !path) return undefined
  return path.split('.').reduce((acc, part) => (acc && Object.prototype.hasOwnProperty.call(acc, part) ? acc[part] : undefined), obj)
}

function interpolate(template, params) {
  if (typeof template !== 'string' || !params) return template
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    Object.prototype.hasOwnProperty.call(params, key) ? String(params[key]) : `{${key}}`
  )
}

const warnedMissing = new Set()

export function translate(lang, key, params) {
  const activeDict = dictionaries[lang] || dictionaries[DEFAULT_LANGUAGE]
  let value = getByPath(activeDict, key)

  if (value === undefined || value === '') {
    value = getByPath(dictionaries[DEFAULT_LANGUAGE], key)
    if (import.meta?.env?.DEV && value !== undefined && !warnedMissing.has(`${lang}:${key}`)) {
      warnedMissing.add(`${lang}:${key}`)
      console.warn(`[i18n] Missing translation "${key}" for "${lang}", falling back to "en".`)
    }
  }

  if (value === undefined) {
    if (import.meta?.env?.DEV && !warnedMissing.has(`missing:${key}`)) {
      warnedMissing.add(`missing:${key}`)
      console.warn(`[i18n] Unknown translation key "${key}".`)
    }
    return key
  }

  return typeof value === 'string' ? interpolate(value, params) : value
}

export function pluralize(lang, count, baseKey) {
  const suffix = Number(count) === 1 ? 'one' : 'other'
  return translate(lang, `${baseKey}_${suffix}`, { count })
}

export function getLocale(lang) {
  return SUPPORTED_LANGUAGES.find(item => item.code === lang)?.locale || 'en-IN'
}

export function formatLocalizedDate(value, lang = DEFAULT_LANGUAGE, options) {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return String(value || '')
  return date.toLocaleDateString(
    getLocale(lang),
    options || { day: 'numeric', month: 'short', year: 'numeric' }
  )
}
