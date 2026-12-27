import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import PublicLayout from '../components/PublicLayout'
import SakhiLogo from '../sakhi/components/SakhiLogo'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useAuth } from '../context/AuthContext'
import { useNotifications } from '../context/NotificationContext'
import {
  INDIAN_STATES,
  OCCUPATION_IDS,
  GOAL_IDS,
  INCOME_IDS,
  BANK_IDS,
  getStateLabel,
  getOccupationLabel,
  getGoalLabel,
  getIncomeLabel,
  getBankLabel,
} from '../data/profileOptions'
import womenImg from '../sakhi/components/Login/women.webp'

export default function OnboardingPage() {
  const { lang, t } = useTranslation()
  const { phoneVerified, isAuthenticated, setConsent, saveProfile, profile } = useAuth()
  const { notify } = useNotifications()
  const navigate = useNavigate()
  const location = useLocation()
  useDocumentTitle('titles.onboarding')

  const destination = location.state?.from || '/dashboard'
  const [step, setStep] = useState(-1) // -1 consent, 0..2 form, 3 review
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [editingFromReview, setEditingFromReview] = useState(false)
  const [values, setValues] = useState(profile || {
    name: '',
    age: '',
    state: '',
    occupation: '',
    customOccupation: '',
    income: '',
    bank: '',
    goal: '',
    customGoal: '',
  })

  if (isAuthenticated) return <Navigate to={destination} replace />
  if (!phoneVerified) {
    return <Navigate to="/login" replace state={{ from: destination }} />
  }

  const update = (key, val) => {
    setValues(prev => ({ ...prev, [key]: val }))
    if (error) setError('')
  }

  const handleAcceptConsent = async () => {
    try {
      await setConsent(true)
    } catch {
      notify(t('errors.server'), 'error')
      return
    }
    setStep(0)
  }

  const handleDeclineConsent = async () => {
    try {
      await setConsent(false)
    } catch {
      notify(t('errors.server'), 'error')
      return
    }
    notify(t('consent.declinedNotice'), 'info', 4800)
    navigate('/schemes', { replace: true })
  }

  const validateStep = s => {
    if (s === 0) {
      if (!values.name.trim()) return t('profile.validation.nameInvalid')
      const ageNum = Number(values.age)
      if (!values.age || !Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
        return t('profile.validation.ageRange')
      }
      if (!values.state) return t('profile.validation.required')
    }
    if (s === 1) {
      if (!values.occupation) return t('profile.validation.required')
      if (values.occupation === 'custom' && !values.customOccupation.trim()) return t('profile.validation.required')
      if (!values.income || !values.bank) return t('profile.validation.required')
    }
    if (s === 2) {
      if (!values.goal) return t('profile.validation.required')
      if (values.goal === 'custom' && !values.customGoal.trim()) return t('profile.validation.required')
    }
    return ''
  }

  const handleStepSubmit = async e => {
    e.preventDefault()
    if (step === 3) {
      try {
        await saveProfile(values)
      } catch {
        notify(t('errors.server'), 'error')
        return
      }
      notify(t('profile.savedToast'), 'success')
      navigate(destination, { replace: true })
      return
    }
    const err = validateStep(step)
    if (err) {
      setError(err)
      return
    }
    setError('')
    setStep(editingFromReview ? 3 : step + 1)
    setEditingFromReview(false)
  }

  const consentPoints = t('consent.points')
  const stepTitles = [
    t('profile.step1Title'),
    t('profile.step2Title'),
    t('profile.step3Title'),
    t('profile.step4Title'),
  ]

  return (
    <PublicLayout showBubble={false}>
      <div className="sakhi-auth-page">
        <div className="sakhi-auth-card">
          <div className="sl-layout">
            <div className="sl-media" aria-hidden="true">
              <img className="sl-art" src={womenImg} alt="" />
            </div>
            <div className="sl-body">
              <div className="sl-logo">
                <SakhiLogo variant="dark" size="md" />
              </div>

              {step === -1 ? (
                <div className="consent-box">
                  <div className="consent-icon" aria-hidden="true">
                    <ShieldCheck size={26} />
                  </div>
                  <h1>{t('consent.title')}</h1>
                  <p style={{ color: 'var(--ink-muted)' }}>{t('consent.description')}</p>
                  <ul>
                    {Array.isArray(consentPoints) && consentPoints.map(pt => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <label className="consent-check" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '12px', background: 'var(--cream)', borderRadius: '12px', border: '1px solid var(--border-warm)' }}>
                    <input
                      type="checkbox"
                      style={{ width: '18px', height: '18px', marginTop: '2px', accentColor: 'var(--terracotta)' }}
                      checked={agreed}
                      onChange={e => setAgreed(e.target.checked)}
                    />
                    <span style={{ fontSize: '14.5px', fontWeight: 500 }}>{t('consent.agree')}</span>
                  </label>
                  <button type="button" className="solid" style={{ width: '100%' }} disabled={!agreed} onClick={handleAcceptConsent}>
                    {t('consent.accept')} <ArrowRight size={18} aria-hidden="true" />
                  </button>
                  <button type="button" className="consent-decline" onClick={handleDeclineConsent}>
                    {t('consent.decline')}
                  </button>
                </div>
              ) : (
                <form className="sk-profile" onSubmit={handleStepSubmit} noValidate>
                  {step < 3 && (
                    <div className="sk-progress">
                      {[0, 1, 2].map(n => <span key={n} className={n <= step ? 'filled' : ''} />)}
                      <b>{step + 1}/3</b>
                    </div>
                  )}
                  <h1>{stepTitles[step]}</h1>
                  <small>{t('profile.demoNote')}</small>

                  {step === 0 && (
                    <>
                      <label htmlFor="ob-name">{t('profile.fields.name')}</label>
                      <input
                        id="ob-name"
                        type="text"
                        maxLength={50}
                        placeholder={t('profile.fields.namePlaceholder')}
                        value={values.name}
                        onChange={e => update('name', e.target.value)}
                      />

                      <label htmlFor="ob-age">{t('profile.fields.age')}</label>
                      <input
                        id="ob-age"
                        type="number"
                        min="1"
                        max="120"
                        step="1"
                        inputMode="numeric"
                        value={values.age}
                        onChange={e => update('age', e.target.value)}
                      />

                      <label htmlFor="ob-state">{t('profile.fields.state')}</label>
                      <select id="ob-state" value={values.state} onChange={e => update('state', e.target.value)}>
                        <option value="">{t('common.select')}</option>
                        {INDIAN_STATES.map(s => (
                          <option key={s.id} value={s.id}>{s[lang] || s.en}</option>
                        ))}
                      </select>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <label htmlFor="ob-job">{t('profile.fields.occupation')}</label>
                      <select id="ob-job" value={values.occupation} onChange={e => update('occupation', e.target.value)}>
                        <option value="">{t('common.select')}</option>
                        {OCCUPATION_IDS.map(id => (
                          <option key={id} value={id}>{t(`options.occupations.${id}`)}</option>
                        ))}
                      </select>

                      {values.occupation === 'custom' && (
                        <>
                          <label htmlFor="ob-job-custom">{t('profile.fields.customOccupation')}</label>
                          <input
                            id="ob-job-custom"
                            type="text"
                            maxLength={60}
                            placeholder={t('profile.fields.customOccupationPlaceholder')}
                            value={values.customOccupation}
                            onChange={e => update('customOccupation', e.target.value)}
                          />
                        </>
                      )}

                      <label htmlFor="ob-income">{t('profile.fields.income')}</label>
                      <select id="ob-income" value={values.income} onChange={e => update('income', e.target.value)}>
                        <option value="">{t('common.select')}</option>
                        {INCOME_IDS.map(id => (
                          <option key={id} value={id}>{t(`options.income.${id}`)}</option>
                        ))}
                      </select>

                      <label htmlFor="ob-bank">{t('profile.fields.bank')}</label>
                      <select id="ob-bank" value={values.bank} onChange={e => update('bank', e.target.value)}>
                        <option value="">{t('common.select')}</option>
                        {BANK_IDS.map(id => (
                          <option key={id} value={id}>{t(`options.bank.${id}`)}</option>
                        ))}
                      </select>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <label htmlFor="ob-goal">{t('profile.fields.goal')}</label>
                      <select id="ob-goal" value={values.goal} onChange={e => update('goal', e.target.value)}>
                        <option value="">{t('common.select')}</option>
                        {GOAL_IDS.map(id => (
                          <option key={id} value={id}>{t(`options.goals.${id}`)}</option>
                        ))}
                      </select>

                      {values.goal === 'custom' && (
                        <>
                          <label htmlFor="ob-goal-custom">{t('profile.fields.customGoal')}</label>
                          <input
                            id="ob-goal-custom"
                            type="text"
                            maxLength={70}
                            placeholder={t('profile.fields.customGoalPlaceholder')}
                            value={values.customGoal}
                            onChange={e => update('customGoal', e.target.value)}
                          />
                        </>
                      )}
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <section className="sk-review">
                        <button type="button" onClick={() => { setEditingFromReview(true); setStep(0) }}>{t('common.edit')}</button>
                        <h3>{t('profile.step1Title')}</h3>
                        <p>{t('profile.fields.name')} — <strong>{values.name}</strong></p>
                        <p>{t('profile.fields.age')} — <strong>{values.age}</strong></p>
                        <p>{t('profile.fields.state')} — <strong>{getStateLabel(values.state, lang)}</strong></p>
                      </section>
                      <section className="sk-review">
                        <button type="button" onClick={() => { setEditingFromReview(true); setStep(1) }}>{t('common.edit')}</button>
                        <h3>{t('profile.step2Title')}</h3>
                        <p>{t('profile.fields.occupation')} — <strong>{getOccupationLabel(values, t)}</strong></p>
                        <p>{t('profile.fields.income')} — <strong>{getIncomeLabel(values.income, t)}</strong></p>
                        <p>{t('profile.fields.bank')} — <strong>{getBankLabel(values.bank, t)}</strong></p>
                      </section>
                      <section className="sk-review">
                        <button type="button" onClick={() => { setEditingFromReview(true); setStep(2) }}>{t('common.edit')}</button>
                        <h3>{t('profile.step3Title')}</h3>
                        <p>{t('profile.fields.goal')} — <strong>{getGoalLabel(values, t)}</strong></p>
                      </section>
                    </>
                  )}

                  {error && <p className="sakhi-field-error" role="alert" style={{ marginTop: '12px' }}>{error}</p>}

                  <div className="sk-nav">
                    {step > 0 && !editingFromReview && (
                      <button type="button" onClick={() => { setError(''); setStep(step - 1) }}>
                        {t('common.back')}
                      </button>
                    )}
                    <button type="submit" className="solid">
                      {step === 3 ? t('profile.finish') : editingFromReview || step === 2 ? t('profile.review') : t('common.next')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
