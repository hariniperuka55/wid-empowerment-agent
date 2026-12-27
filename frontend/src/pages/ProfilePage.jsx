import { useState } from 'react'
import { Pencil, Save, X } from 'lucide-react'
import AppLayout from '../components/AppLayout'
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
  calculateProfileCompletion,
} from '../data/profileOptions'

export default function ProfilePage() {
  const { lang, setLang, languages, t } = useTranslation()
  const { profile, saveProfile } = useAuth()
  const { notify } = useNotifications()
  useDocumentTitle('titles.profile')

  const [editing, setEditing] = useState(false)
  const [values, setValues] = useState(profile || {})
  const [error, setError] = useState('')

  const completion = calculateProfileCompletion(profile)
  const initial = profile?.name?.trim()[0]?.toUpperCase() || 'S'

  const startEdit = () => {
    setValues(profile || {})
    setError('')
    setEditing(true)
  }

  const handleSave = async e => {
    e.preventDefault()
    if (!values.name?.trim()) {
      setError(t('profile.validation.nameInvalid'))
      return
    }
    const ageNum = Number(values.age)
    if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
      setError(t('profile.validation.ageRange'))
      return
    }
    if (!values.state || !values.occupation || !values.income || !values.bank || !values.goal) {
      setError(t('profile.validation.required'))
      return
    }
    if (values.occupation === 'custom' && !values.customOccupation?.trim()) {
      setError(t('profile.validation.required'))
      return
    }
    if (values.goal === 'custom' && !values.customGoal?.trim()) {
      setError(t('profile.validation.required'))
      return
    }
    try {
      await saveProfile(values)
    } catch {
      notify(t('errors.server'), 'error')
      return
    }
    setEditing(false)
    setError('')
    notify(t('profile.savedToast'), 'success')
  }

  return (
    <AppLayout title={t('profile.title')}>
      <div className="sakhi-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <div>
          <h1>{t('profile.title')}</h1>
          <p>{t('profile.subtitle')}</p>
        </div>
        {!editing && (
          <button type="button" className="solid" onClick={startEdit}>
            <Pencil size={15} aria-hidden="true" /> {t('profile.editProfile')}
          </button>
        )}
      </div>

      <section className="sakhi-panel-card" style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
        <span style={{ width: '64px', height: '64px', borderRadius: '999px', background: 'var(--terracotta)', color: '#fff', display: 'grid', placeItems: 'center', fontSize: '26px', fontWeight: 700 }}>
          {initial}
        </span>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <strong style={{ fontSize: '20px', display: 'block' }}>{profile?.name}</strong>
          <span style={{ color: 'var(--ink-muted)', fontSize: '14.5px' }}>
            {getOccupationLabel(profile, t)} · {getStateLabel(profile?.state, lang)}
          </span>
          <div style={{ marginTop: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600, marginBottom: '4px' }}>
              <span>{t('profile.completion')}</span>
              <span>{completion}%</span>
            </div>
            <div className="sd-tasks-progress" style={{ marginBottom: 0 }}>
              <span style={{ width: `${completion}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="sakhi-panel-card">
        {editing ? (
          <form onSubmit={handleSave} noValidate>
            <div className="sakhi-field-grid">
              <div className="sakhi-field">
                <label htmlFor="pf-name">{t('profile.fields.name')}</label>
                <input id="pf-name" value={values.name || ''} onChange={e => setValues({ ...values, name: e.target.value })} />
              </div>
              <div className="sakhi-field">
                <label htmlFor="pf-age">{t('profile.fields.age')}</label>
                <input id="pf-age" type="number" min="1" max="120" value={values.age || ''} onChange={e => setValues({ ...values, age: e.target.value })} />
              </div>
              <div className="sakhi-field">
                <label htmlFor="pf-state">{t('profile.fields.state')}</label>
                <select id="pf-state" value={values.state || ''} onChange={e => setValues({ ...values, state: e.target.value })}>
                  {INDIAN_STATES.map(s => <option key={s.id} value={s.id}>{s[lang] || s.en}</option>)}
                </select>
              </div>
              <div className="sakhi-field">
                <label htmlFor="pf-lang">{t('profile.fields.language')}</label>
                <select id="pf-lang" value={lang} onChange={e => setLang(e.target.value)}>
                  {languages.map(l => <option key={l.code} value={l.code}>{l.nativeLabel}</option>)}
                </select>
              </div>
              <div className="sakhi-field">
                <label htmlFor="pf-occ">{t('profile.fields.occupation')}</label>
                <select id="pf-occ" value={values.occupation || ''} onChange={e => setValues({ ...values, occupation: e.target.value })}>
                  {OCCUPATION_IDS.map(id => <option key={id} value={id}>{t(`options.occupations.${id}`)}</option>)}
                </select>
              </div>
              {values.occupation === 'custom' && (
                <div className="sakhi-field">
                  <label htmlFor="pf-occ-c">{t('profile.fields.customOccupation')}</label>
                  <input id="pf-occ-c" value={values.customOccupation || ''} onChange={e => setValues({ ...values, customOccupation: e.target.value })} />
                </div>
              )}
              <div className="sakhi-field">
                <label htmlFor="pf-income">{t('profile.fields.income')}</label>
                <select id="pf-income" value={values.income || ''} onChange={e => setValues({ ...values, income: e.target.value })}>
                  {INCOME_IDS.map(id => <option key={id} value={id}>{t(`options.income.${id}`)}</option>)}
                </select>
              </div>
              <div className="sakhi-field">
                <label htmlFor="pf-bank">{t('profile.fields.bank')}</label>
                <select id="pf-bank" value={values.bank || ''} onChange={e => setValues({ ...values, bank: e.target.value })}>
                  {BANK_IDS.map(id => <option key={id} value={id}>{t(`options.bank.${id}`)}</option>)}
                </select>
              </div>
              <div className="sakhi-field">
                <label htmlFor="pf-goal">{t('profile.fields.goal')}</label>
                <select id="pf-goal" value={values.goal || ''} onChange={e => setValues({ ...values, goal: e.target.value })}>
                  {GOAL_IDS.map(id => <option key={id} value={id}>{t(`options.goals.${id}`)}</option>)}
                </select>
              </div>
              {values.goal === 'custom' && (
                <div className="sakhi-field">
                  <label htmlFor="pf-goal-c">{t('profile.fields.customGoal')}</label>
                  <input id="pf-goal-c" value={values.customGoal || ''} onChange={e => setValues({ ...values, customGoal: e.target.value })} />
                </div>
              )}
            </div>
            {error && <p className="sakhi-field-error" role="alert" style={{ marginTop: '12px' }}>{error}</p>}
            <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
              <button type="submit" className="solid"><Save size={15} aria-hidden="true" /> {t('common.saveChanges')}</button>
              <button type="button" className="sakhi-btn-ghost" onClick={() => setEditing(false)}>
                <X size={15} aria-hidden="true" /> {t('common.cancel')}
              </button>
            </div>
          </form>
        ) : (
          <div className="sakhi-field-grid">
            <div><span className="sd-kpi-label">{t('profile.fields.name')}</span><strong>{profile?.name}</strong></div>
            <div><span className="sd-kpi-label">{t('profile.fields.age')}</span><strong>{profile?.age}</strong></div>
            <div><span className="sd-kpi-label">{t('profile.fields.state')}</span><strong>{getStateLabel(profile?.state, lang)}</strong></div>
            <div><span className="sd-kpi-label">{t('profile.fields.occupation')}</span><strong>{getOccupationLabel(profile, t)}</strong></div>
            <div><span className="sd-kpi-label">{t('profile.fields.income')}</span><strong>{getIncomeLabel(profile?.income, t)}</strong></div>
            <div><span className="sd-kpi-label">{t('profile.fields.bank')}</span><strong>{getBankLabel(profile?.bank, t)}</strong></div>
            <div><span className="sd-kpi-label">{t('profile.fields.goal')}</span><strong>{getGoalLabel(profile, t)}</strong></div>
            <div><span className="sd-kpi-label">{t('profile.fields.language')}</span><strong>{languages.find(l => l.code === lang)?.nativeLabel}</strong></div>
          </div>
        )}
      </section>
    </AppLayout>
  )
}
