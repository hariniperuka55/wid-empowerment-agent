import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import PublicLayout from '../components/PublicLayout'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function AboutPage() {
  const { t } = useTranslation()
  useDocumentTitle('titles.about')
  const principles = t('about.principles')

  return (
    <PublicLayout>
      <article className="sakhi-prose-page">
        <span className="sakhi-demo-strip">{t('common.demoOnly')}</span>
        <h1>{t('about.title')}</h1>
        <p style={{ fontSize: '18px', color: 'var(--ink-muted)' }}>{t('about.subtitle')}</p>

        <section>
          <h2>{t('about.missionTitle')}</h2>
          <p>{t('about.missionBody')}</p>
        </section>

        <section>
          <h2>{t('about.principlesTitle')}</h2>
          <ul className="why-list" style={{ marginTop: '14px' }}>
            {Array.isArray(principles) && principles.map(item => (
              <li key={item}>
                <span className="why-check" aria-hidden="true"><Check size={15} strokeWidth={3} /></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t('about.statusTitle')}</h2>
          <p>{t('about.statusBody')}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
            <Link to="/schemes" className="solid">
              {t('landing.exploreSchemes')} <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/login" className="sakhi-btn-ghost">
              {t('nav.login')}
            </Link>
          </div>
        </section>
      </article>
    </PublicLayout>
  )
}
