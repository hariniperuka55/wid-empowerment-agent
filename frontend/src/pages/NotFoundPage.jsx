import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import PublicLayout from '../components/PublicLayout'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFoundPage() {
  const { t } = useTranslation()
  useDocumentTitle('titles.notFound')

  return (
    <PublicLayout>
      <div className="sakhi-prose-page" style={{ textAlign: 'center', padding: '72px var(--edge)' }}>
        <span className="sakhi-empty-icon" aria-hidden="true">
          <Compass size={28} />
        </span>
        <h1 style={{ marginTop: '12px' }}>404</h1>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', marginBottom: '10px' }}>
          {t('errors.notFoundTitle')}
        </h2>
        <p style={{ color: 'var(--ink-muted)', marginBottom: '24px' }}>{t('errors.notFoundDesc')}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <Link to="/" className="solid">
            <ArrowLeft size={16} aria-hidden="true" /> {t('nav.home')}
          </Link>
          <Link to="/schemes" className="sakhi-btn-ghost">{t('nav.schemes')}</Link>
        </div>
      </div>
    </PublicLayout>
  )
}
