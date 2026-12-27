import { useState } from 'react'
import { AlertTriangle, ExternalLink, Info, Phone, RotateCcw, ShieldCheck } from 'lucide-react'
import AppLayout from '../components/AppLayout'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import '../sakhi/components/Dashboard/scam.css'

export default function ScamCheckerPage() {
  const { t } = useTranslation()
  useDocumentTitle('titles.scamChecker')

  const questions = t('scam.questions') || []
  const [answers, setAnswers] = useState({})
  const count = Object.keys(answers).length
  const flags = questions.filter((_, n) => answers[n] === 0)
  const uncertain = Object.values(answers).includes(2)
  const status = flags.length
    ? 'warning'
    : count < questions.length
      ? 'pending'
      : uncertain
        ? 'uncertain'
        : 'clear'

  const choices = [t('common.yes'), t('common.no'), t('common.notSure')]

  return (
    <AppLayout title={t('nav.scamChecker')}>
      <div className="risk">
        <div className="risk-intro">
          <ShieldCheck size={38} aria-hidden="true" />
          <div>
            <h2>{t('scam.title')}</h2>
            <p>{t('scam.subtitle')}</p>
          </div>
        </div>

        <div className="risk-grid">
          <section>
            <div className="risk-row">
              <strong>{t('scam.answered', { count, total: questions.length })}</strong>
              <button type="button" disabled={!count} onClick={() => setAnswers({})}>
                <RotateCcw size={15} aria-hidden="true" /> {t('scam.startOver')}
              </button>
            </div>
            <progress value={count} max={Math.max(1, questions.length)} aria-label={t('scam.answered', { count, total: questions.length })} />
            {questions.map(([question, tip], n) => (
              <fieldset key={n}>
                <legend>{n + 1}. {question}</legend>
                <div className="risk-options">
                  {choices.map((label, k) => (
                    <button
                      type="button"
                      key={k}
                      aria-pressed={answers[n] === k}
                      onClick={() => setAnswers({ ...answers, [n]: k })}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {answers[n] === 0 && <strong className="risk-tip">{tip}</strong>}
              </fieldset>
            ))}
          </section>

          <div>
            <section role="status" data-state={status}>
              <h3>
                {flags.length ? <AlertTriangle size={20} aria-hidden="true" /> : <Info size={20} aria-hidden="true" />}
                {t(`scam.status.${status}`)}
              </h3>
              {flags.length > 0 && (
                <ul>
                  {flags.map(([, tip]) => <li key={tip}>{tip}</li>)}
                </ul>
              )}
              {status === 'pending' && <p>{t('scam.pendingHint')}</p>}
              {status === 'uncertain' && <p>{t('scam.uncertainHint')}</p>}
              <p>{t('scam.disclaimer')}</p>
            </section>

            <section className="risk-help">
              <h3>{t('scam.helpTitle')}</h3>
              <p>{t('scam.helpBody')}</p>
              <a href="tel:1930"><Phone size={16} aria-hidden="true" /> {t('scam.call1930')}</a>
              <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} aria-hidden="true" /> cybercrime.gov.in
              </a>
            </section>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
