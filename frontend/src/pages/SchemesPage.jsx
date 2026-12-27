import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight, Bookmark, ChevronRight, GraduationCap, Laptop,
  PiggyBank, Search, ShieldPlus, SlidersHorizontal, Sprout, Store
} from 'lucide-react'
import AppLayout from '../components/AppLayout'
import { EmptyState, ErrorBanner, SkeletonCards } from '../components/Feedback'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useAuth } from '../context/AuthContext'
import { useAppData } from '../context/AppDataContext'
import { SCHEME_CATEGORIES, getSchemeText } from '../data/schemes'
import { getRecommendedSchemeIds } from '../data/mockEngine'
import { INDIAN_STATES } from '../data/profileOptions'
import { listSchemes } from '../services/schemesService'
import '../sakhi/components/Dashboard/schemes.css'

const ICON_MAP = { Laptop, Store, GraduationCap, Sprout, PiggyBank, ShieldPlus }

export default function SchemesPage() {
  const { lang, t } = useTranslation()
  const { profile, isAuthenticated } = useAuth()
  const { savedSchemeIds, toggleSaveScheme } = useAppData()
  const [searchParams, setSearchParams] = useSearchParams()
  useDocumentTitle('titles.schemes')

  const initialCat = SCHEME_CATEGORIES.includes(searchParams.get('category'))
    ? searchParams.get('category')
    : 'all'

  const [schemes, setSchemes] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [category, setCategory] = useState(initialCat)
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('all') // 'all' | 'central' | 'state'
  const [stateFilter, setStateFilter] = useState('all')
  const [onlySaved, setOnlySaved] = useState(false)
  const [onlyRecommended, setOnlyRecommended] = useState(false)
  const [sortBy, setSortBy] = useState('recommended')
  const [showFilters, setShowFilters] = useState(false)

  const load = async () => {
    setLoading(true)
    setLoadError(null)
    try {
      const data = await listSchemes()
      setSchemes(Array.isArray(data) ? data : [])
    } catch (err) {
      setLoadError(t(err?.message || 'errors.network'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    listSchemes()
      .then(data => {
        if (active) setSchemes(Array.isArray(data) ? data : [])
      })
      .catch(err => {
        if (active) setLoadError(t(err?.message || 'errors.network'))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [t])

  const recommendedIds = getRecommendedSchemeIds(profile)
  const recommendedItems = recommendedIds
    .map(id => schemes.find(s => s.id === id))
    .filter(Boolean)

  const normalizedQuery = query.trim().toLowerCase()
  const filtered = schemes
    .filter(s => {
      const st = getSchemeText(s, lang)
      if (category !== 'all' && s.category !== category) return false
      if (level !== 'all' && s.level !== level) return false
      if (stateFilter !== 'all' && s.level === 'state' && !s.states.includes(stateFilter)) return false
      if (onlySaved && !savedSchemeIds.includes(s.id)) return false
      if (onlyRecommended && !recommendedIds.includes(s.id)) return false
      if (normalizedQuery) {
        const hay = [st.name, st.overview, st.benefits, t(`schemes.categories.${s.category}`)].join(' ').toLowerCase()
        if (!hay.includes(normalizedQuery)) return false
      }
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'name') {
        return getSchemeText(a, lang).name.localeCompare(getSchemeText(b, lang).name, lang)
      }
      return Number(recommendedIds.includes(b.id)) - Number(recommendedIds.includes(a.id))
    })

  const clearAll = () => {
    setCategory('all')
    setQuery('')
    setLevel('all')
    setStateFilter('all')
    setOnlySaved(false)
    setOnlyRecommended(false)
    setSortBy('recommended')
    setSearchParams({})
  }

  const updateCategory = next => {
    setCategory(next)
    if (next === 'all') setSearchParams({})
    else setSearchParams({ category: next })
  }

  const renderBookmark = scheme => {
    const on = savedSchemeIds.includes(scheme.id)
    const st = getSchemeText(scheme, lang)
    return (
      <button
        type="button"
        className="sakhi-schemes-mark"
        aria-pressed={on}
        aria-label={`${on ? t('schemes.removeSave') : t('schemes.save')}: ${st.name}`}
        onClick={() => toggleSaveScheme(scheme.id)}
      >
        <Bookmark size={19} fill={on ? 'currentColor' : 'none'} />
      </button>
    )
  }

  return (
    <AppLayout title={t('schemes.title')}>
      <div className="sakhi-page-header">
        <span className="sakhi-demo-strip">{t('schemes.demoBanner')}</span>
        <h1>{t('schemes.title')}</h1>
        <p>{t('schemes.subtitle')}</p>
      </div>

      {loadError && <ErrorBanner message={loadError} onRetry={load} />}

      {loading ? (
        <SkeletonCards count={4} />
      ) : (
        <div className="sakhi-schemes">
          {!onlySaved && category === 'all' && !normalizedQuery && recommendedItems.length > 0 && (
            <>
              <div className="sd-title">{t('schemes.recommendedForYou')}</div>
              <div className="duo">
                {recommendedItems.map(scheme => {
                  const Icon = ICON_MAP[scheme.icon] || Laptop
                  const st = getSchemeText(scheme, lang)
                  return (
                    <section key={scheme.id}>
                      <div className="tag">
                        <Icon size={20} aria-hidden="true" />
                        <span>{t(`schemes.categories.${scheme.category}`)}</span>
                        <span className="sakhi-badge sakhi-badge--cream">
                          {scheme.level === 'state' ? t('schemes.levelState') : t('schemes.levelCentral')}
                        </span>
                        {renderBookmark(scheme)}
                      </div>
                      <h3>{st.name}</h3>
                      <p>{st.overview}</p>
                      <Link to={`/schemes/${scheme.id}`} className="view solid">
                        {t('common.viewDetails')} <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </section>
                  )
                })}
              </div>
            </>
          )}

          <div className="sd-title">
            <span>{onlySaved ? t('schemes.savedSchemes') : t('schemes.allSchemes')}</span>
            <button
              type="button"
              aria-pressed={onlySaved}
              onClick={() => setOnlySaved(!onlySaved)}
            >
              <Bookmark size={16} fill={onlySaved ? 'currentColor' : 'none'} aria-hidden="true" />
              {onlySaved ? t('common.all') : `${t('schemes.saved')}${savedSchemeIds.length ? ` (${savedSchemeIds.length})` : ''}`}
            </button>
          </div>

          <div className="search">
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              aria-label={t('schemes.searchPlaceholder')}
              placeholder={t('schemes.searchPlaceholder')}
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <button
              type="button"
              aria-expanded={showFilters}
              aria-controls="schemes-filter-drawer"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={17} aria-hidden="true" />
              {t('schemes.filters')}
            </button>
          </div>

          {showFilters && (
            <div className="sakhi-schemes-options" id="schemes-filter-drawer">
              <div className="sakhi-filter-bar" style={{ width: '100%', margin: 0 }}>
                <select aria-label={t('schemes.levelAll')} value={level} onChange={e => setLevel(e.target.value)}>
                  <option value="all">{t('schemes.levelAll')}</option>
                  <option value="central">{t('schemes.levelCentral')}</option>
                  <option value="state">{t('schemes.levelState')}</option>
                </select>
                <select aria-label={t('schemes.stateFilter')} value={stateFilter} onChange={e => setStateFilter(e.target.value)}>
                  <option value="all">{t('schemes.allStates')}</option>
                  {INDIAN_STATES.map(s => (
                    <option key={s.id} value={s.id}>{s[lang] || s.en}</option>
                  ))}
                </select>
                <select aria-label={t('schemes.sortLabel')} value={sortBy} onChange={e => setSortBy(e.target.value)}>
                  <option value="recommended">{t('schemes.sortRecommended')}</option>
                  <option value="name">{t('schemes.sortName')}</option>
                </select>
              </div>
              <label>
                <input type="checkbox" checked={onlySaved} onChange={() => setOnlySaved(!onlySaved)} />
                {t('schemes.savedOnly')}
              </label>
              {isAuthenticated && (
                <label>
                  <input type="checkbox" checked={onlyRecommended} onChange={() => setOnlyRecommended(!onlyRecommended)} />
                  {t('schemes.recommendedOnly')}
                </label>
              )}
              <button type="button" onClick={clearAll}>{t('schemes.clearFilters')}</button>
            </div>
          )}

          <div className="chips" role="group" aria-label={t('schemes.filters')}>
            {SCHEME_CATEGORIES.map(cat => (
              <button
                type="button"
                key={cat}
                aria-pressed={category === cat}
                onClick={() => updateCategory(cat)}
              >
                {t(`schemes.categories.${cat}`)}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="list">
              {filtered.map(scheme => {
                const Icon = ICON_MAP[scheme.icon] || Laptop
                const st = getSchemeText(scheme, lang)
                return (
                  <div key={scheme.id}>
                    <Link to={`/schemes/${scheme.id}`} className="sakhi-schemes-item" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                      <span><Icon size={22} aria-hidden="true" /></span>
                      <div>
                        <b>{st.name}</b>
                        <p>
                          {t(`schemes.categories.${scheme.category}`)} · {scheme.level === 'state' ? t('schemes.levelState') : t('schemes.levelCentral')}
                        </p>
                      </div>
                      <ChevronRight size={19} aria-hidden="true" />
                    </Link>
                    {renderBookmark(scheme)}
                  </div>
                )
              })}
            </div>
          ) : (
            <EmptyState
              icon={Search}
              title={t('schemes.emptyTitle')}
              description={t('schemes.emptyDesc')}
              action={
                <button type="button" className="sakhi-btn-ghost" style={{ marginTop: '14px' }} onClick={clearAll}>
                  {t('schemes.clearFilters')}
                </button>
              }
            />
          )}
        </div>
      )}
    </AppLayout>
  )
}
