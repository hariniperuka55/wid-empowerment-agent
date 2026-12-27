import { useSearchParams } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import UnifiedChat from '../components/UnifiedChat'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import '../sakhi/components/Dashboard/ask.css'

export default function AskSakhiPage() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  useDocumentTitle('titles.askSakhi')
  const prefill = searchParams.get('q') || ''

  return (
    <AppLayout title={t('chat.title')} isChat>
      <UnifiedChat key={prefill} initialPrompt={prefill} />
    </AppLayout>
  )
}
