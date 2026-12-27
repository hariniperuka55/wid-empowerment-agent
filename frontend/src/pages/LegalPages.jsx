import PublicLayout from '../components/PublicLayout'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function LegalTemplate({ titleKey, updatedKey, sectionsKey, pageTitleKey }) {
  const { t } = useTranslation()
  useDocumentTitle(pageTitleKey)
  const sections = t(sectionsKey)

  return (
    <PublicLayout>
      <article className="sakhi-prose-page">
        <span className="sakhi-demo-strip">{t(updatedKey)}</span>
        <h1>{t(titleKey)}</h1>
        {Array.isArray(sections) && sections.map(([heading, body]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
      </article>
    </PublicLayout>
  )
}

export function PrivacyPage() {
  return (
    <LegalTemplate
      titleKey="legal.privacyTitle"
      updatedKey="legal.privacyUpdated"
      sectionsKey="legal.privacySections"
      pageTitleKey="titles.privacy"
    />
  )
}

export function TermsPage() {
  return (
    <LegalTemplate
      titleKey="legal.termsTitle"
      updatedKey="legal.termsUpdated"
      sectionsKey="legal.termsSections"
      pageTitleKey="titles.terms"
    />
  )
}
