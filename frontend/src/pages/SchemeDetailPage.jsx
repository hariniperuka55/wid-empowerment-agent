import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, Bookmark, CheckSquare, ExternalLink, MessageCircle, ShieldCheck
} from 'lucide-react'
import AppLayout from '../components/AppLayout'
import { EmptyState, ErrorBanner, LoadingSpinner } from '../components/Feedback'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useAuth } from '../context/AuthContext'
import { useAppData } from '../context/AppDataContext'
import { useNotifications } from '../context/NotificationContext'
import { getSchemeText } from '../data/schemes'
import { checkEligibility, getSchemeById } from '../services/schemesService'

export default function SchemeDetailPage() {
  const { id } = useParams()
  return <SchemeDetailContent key={id} id={id} />
}

function SchemeDetailContent({ id }) {
  const { lang, t } = useTranslation()
  const { profile } = useAuth()
  const { savedSchemeIds, toggleSaveScheme, schemeChecklists, addSchemeToChecklist } = useAppData()
  const { notify } = useNotifications()
  const navigate = useNavigate()
  useDocumentTitle('titles.schemeDetail')

  const [scheme, setScheme] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [eligOpen, setEligOpen] = useState(false)
  const [eligStatus, setEligStatus] = useState(null)
  const [checking, setChecking] = useState(false)

  useEffect(() => {
    let active = true
    getSchemeById(id)
      .then(data => {
        if (active) setScheme(data)
      })
      .catch(err => {
        if (active) setError(err?.kind === 'empty' ? 'not_found' : t(err?.message || 'errors.network'))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [id, t])

  const handleCheck = async answer => {
    setChecking(true)
    try {
      const res = await checkEligibility(scheme.id, { answer, profile })
      setEligStatus(res.status || 'more_info_required')
    } catch {
      setEligStatus('more_info_required')
    } finally {
      setChecking(false)
    }
  }

  const handleAddChecklist = () => {
    const st = getSchemeText(scheme, lang)
    if (schemeChecklists[scheme.id]) {
      notify(t('schemes.detail.alreadyInChecklist'), 'info')
      return
    }
    if (!addSchemeToChecklist(scheme.id).added) {
      notify(t('common.notAvailable'), 'info')
      return
    }
    notify(t('schemes.detail.addedChecklistToast', { name: st.name }), 'success')
  }

  if (loading) {
    return (
      <AppLayout title={t('titles.schemeDetail').split(' | ')[0]}>
        <LoadingSpinner />
      </AppLayout>
    )
  }

  if (error === 'not_found' || !scheme) {
    return (
      <AppLayout title={t('schemes.detail.notFound')}>
        <EmptyState
          title={t('schemes.detail.notFound')}
          description={t('schemes.detail.notFoundDesc')}
          action={
            <Link to="/schemes" className="solid" style={{ marginTop: '14px' }}>
              <ArrowLeft size={16} aria-hidden="true" /> {t('schemes.detail.backToList')}
            </Link>
          }
        />
      </AppLayout>
    )
  }

  const st = getSchemeText(scheme, lang)
  const isSaved = savedSchemeIds.includes(scheme.id)
  const inChecklist = Boolean(schemeChecklists[scheme.id])

  return (
    <AppLayout title={st.name}>
      <div style={{ marginBottom: '16px' }}>
        <Link to="/schemes" className="sakhi-btn-ghost">
          <ArrowLeft size={16} aria-hidden="true" /> {t('schemes.detail.backToList')}
        </Link>
      </div>

      {error && <ErrorBanner message={error} />}

      <div className="sakhi-demo-strip">{t('schemes.demoBanner')}</div>

      <div className="sakhi-scheme-detail-grid">
        <div>
          <section className="sakhi-panel-card">
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
              <span className="sakhi-badge">{t(`schemes.categories.${scheme.category}`)}</span>
              <span className="sakhi-badge sakhi-badge--sage">
                {scheme.level === 'state' ? t('schemes.levelState') : t('schemes.levelCentral')}
              </span>
              <span className="sakhi-badge sakhi-badge--cream">{t('common.demoOnly')}</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 3vw, 34px)', marginBottom: '10px' }}>
              {st.name}
            </h1>
            <p style={{ color: 'var(--ink-muted)', fontSize: '16px' }}>{st.overview}</p>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '20px' }}>
              <button type="button" className="solid" onClick={handleAddChecklist}>
                <CheckSquare size={17} aria-hidden="true" />
                {inChecklist ? t('schemes.detail.inChecklist') : t('schemes.detail.addToChecklist')}
              </button>
              <button
                type="button"
                className="sakhi-btn-ghost"
                aria-pressed={isSaved}
                onClick={() => toggleSaveScheme(scheme.id)}
              >
                <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
                {isSaved ? t('schemes.removeSave') : t('schemes.save')}
              </button>
              <button
                type="button"
                className="sakhi-btn-ghost"
                onClick={() => navigate(`/ask-sakhi?q=${encodeURIComponent(st.name)}`)}
              >
                <MessageCircle size={16} aria-hidden="true" />
                {t('schemes.detail.askAboutScheme')}
              </button>
            </div>
          </section>

          <section className="sakhi-panel-card">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', marginBottom: '8px' }}>
              {t('schemes.detail.benefits')}
            </h2>
            <p style={{ color: 'var(--ink)' }}>{st.benefits}</p>

            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', margin: '20px 0 6px' }}>
              {t('schemes.detail.eligibility')}
            </h2>
            <ul className="sakhi-detail-list">
              {st.eligibility.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>

            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', margin: '20px 0 6px' }}>
              {t('schemes.detail.exclusions')}
            </h2>
            <ul className="sakhi-detail-list">
              {st.exclusions.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
          </section>

          <section className="sakhi-panel-card">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', marginBottom: '8px' }}>
              {t('schemes.detail.documents')}
            </h2>
            <ul className="sakhi-detail-list">
              {st.documents.map(doc => <li key={doc.id}>{doc.label}</li>)}
            </ul>

            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', margin: '20px 0 6px' }}>
              {t('schemes.detail.procedure')}
            </h2>
            <ol style={{ paddingLeft: '20px', listStyle: 'decimal', margin: 0 }}>
              {st.steps.map(step => <li key={step.id} style={{ marginTop: '6px' }}>{step.label}</li>)}
            </ol>
          </section>
        </div>

        <div>
          <section className="sakhi-panel-card">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={20} style={{ color: 'var(--terracotta)' }} aria-hidden="true" />
              {t('schemes.detail.checkEligibility')}
            </h2>
            <p style={{ color: 'var(--ink-muted)', fontSize: '14px', marginTop: '6px' }}>
              {t('schemes.detail.eligibilityDisclaimer')}
            </p>

            {!eligOpen ? (
              <button type="button" className="solid" style={{ marginTop: '14px', width: '100%' }} onClick={() => setEligOpen(true)}>
                {t('schemes.detail.checkEligibility')}
              </button>
            ) : (
              <div className="sakhi-eligibility-box" data-status={eligStatus || 'more_info_required'}>
                <strong style={{ display: 'block', marginBottom: '10px' }}>{st.question}</strong>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button type="button" className="solid" disabled={checking} onClick={() => handleCheck(0)}>
                    {t('common.yes')}
                  </button>
                  <button type="button" className="sakhi-btn-ghost" disabled={checking} onClick={() => handleCheck(1)}>
                    {t('common.no')}
                  </button>
                  <button type="button" className="sakhi-btn-ghost" disabled={checking} onClick={() => handleCheck('ask')}>
                    {t('common.notSure')}
                  </button>
                </div>
                {eligStatus && (
                  <div role="status" style={{ marginTop: '14px' }}>
                    <strong>{t(`schemes.detail.statuses.${eligStatus}`)}</strong>
                    <p style={{ fontSize: '14px', color: 'var(--ink-muted)', marginTop: '4px' }}>
                      {t(`schemes.detail.statusHints.${eligStatus}`)}
                    </p>
                  </div>
                )}
              </div>
            )}
          </section>

          <section className="sakhi-panel-card">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', marginBottom: '12px' }}>
              {t('schemes.detail.source')}
            </h2>
            {scheme.officialSource ? (
              <a href={scheme.officialSource} target="_blank" rel="noopener noreferrer" className="sakhi-btn-ghost">
                <ExternalLink size={15} aria-hidden="true" /> {scheme.officialSource}
              </a>
            ) : (
              <p style={{ fontSize: '14px', color: 'var(--ink-muted)' }}>{t('common.unverified')}</p>
            )}

            <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid var(--border-warm)', fontSize: '14px' }}>
              <p><strong>{t('schemes.detail.verificationDate')}:</strong> {scheme.verificationDate || t('common.unverified')}</p>
              <p style={{ marginTop: '6px' }}><strong>{t('schemes.detail.deadline')}:</strong> {scheme.deadline || t('schemes.detail.notSpecified')}</p>
            </div>
          </section>
        </div>
      </div>
    </AppLayout>
  )
}
