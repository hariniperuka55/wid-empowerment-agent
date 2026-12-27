import { useState } from 'react'
import { Plus, RotateCcw, Trash2 } from 'lucide-react'
import AppLayout from '../components/AppLayout'
import Planner from '../sakhi/components/Dashboard/Planner'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useAuth } from '../context/AuthContext'
import { useAppData } from '../context/AppDataContext'
import { useNotifications } from '../context/NotificationContext'
import { getGoalLabel } from '../data/profileOptions'
import { compareScenarios, formatINR, requiredMonthlyForDuration, isValidWholeRupee } from '../utils/finance'

export default function MoneyPlannerPage() {
  const { lang, t } = useTranslation()
  const { profile } = useAuth()
  const {
    goals,
    activeGoal,
    setActiveGoalId,
    money,
    budget,
    setBudget,
    scenarioBMonthly,
    setScenarioBMonthly,
    updateActiveGoalAmounts,
    addGoal,
    deleteGoal,
    resetPlanner,
  } = useAppData()
  const { confirm, notify } = useNotifications()
  useDocumentTitle('titles.planner')

  const [modalMode, setModalMode] = useState(null) // null | 'edit' | 'new'
  const [goalForm, setGoalForm] = useState({ title: '', saved: '', target: '' })
  const [goalError, setGoalError] = useState('')
  const [targetDuration, setTargetDuration] = useState('12')

  const i = ({ en: 0, te: 1, hi: 2 })[lang] ?? 0
  const L = (...labels) => labels[i] ?? labels[0]

  const resolveGoalTitle = g =>
    g?.customTitle || (profile ? getGoalLabel(profile, t) : t('dashboard.savingsGoal'))

  const openEditGoal = () => {
    setGoalForm({
      title: activeGoal.customTitle || '',
      saved: String(activeGoal.saved),
      target: String(activeGoal.target),
    })
    setGoalError('')
    setModalMode('edit')
  }

  const openNewGoal = () => {
    setGoalForm({ title: '', saved: '0', target: '25000' })
    setGoalError('')
    setModalMode('new')
  }

  const handleGoalSubmit = async e => {
    e.preventDefault()
    const targetNum = Number(goalForm.target)
    const savedNum = Number(goalForm.saved)
    if (modalMode === 'new' && !goalForm.title.trim()) {
      setGoalError(t('planner.goalNameError'))
      return
    }
    if (!isValidWholeRupee(goalForm.target) || targetNum < 1 || targetNum > 999999999) {
      setGoalError(t('planner.targetError'))
      return
    }
    if (!isValidWholeRupee(goalForm.saved) || savedNum < 0 || savedNum > 999999999) {
      setGoalError(t('planner.wholeError'))
      return
    }
    if (modalMode === 'new') {
      addGoal({ title: goalForm.title, saved: savedNum, target: targetNum })
      notify(t('planner.goalCreated'), 'success')
    } else {
      try {
        await updateActiveGoalAmounts(savedNum, targetNum, goalForm.title.trim())
      } catch {
        setGoalError(t('errors.server'))
        return
      }
      notify(t('planner.goalSaved'), 'success')
    }
    setModalMode(null)
  }

  const handleReset = async () => {
    const ok = await confirm({
      title: t('planner.resetTitle'),
      message: t('planner.resetMessage'),
      confirmLabel: t('common.reset'),
      cancelLabel: t('common.cancel'),
      tone: 'danger',
    })
    if (!ok) return
    resetPlanner()
    notify(t('planner.resetSuccess'), 'info')
  }

  // Required monthly savings calculator
  const durationNum = Number(targetDuration)
  const durationValid = targetDuration.trim() !== '' && Number.isInteger(durationNum) && durationNum >= 1 && durationNum <= 1200
  const reqMonthly = durationValid ? requiredMonthlyForDuration(money[0], money[1], durationNum) : null

  // Scenario comparison (Scenario A = current monthly budget savings, Scenario B = compare input)
  const validA = isValidWholeRupee(budget[2]) && Number(budget[2]) > 0
  const validB = isValidWholeRupee(scenarioBMonthly) && Number(scenarioBMonthly) > 0
  const comparison = compareScenarios({
    saved: money[0],
    target: money[1],
    monthlyA: validA ? Number(budget[2]) : 0,
    monthlyB: validB ? Number(scenarioBMonthly) : 0,
  })

  return (
    <AppLayout title={t('planner.title')}>
      <div className="sakhi-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
        <div>
          <h1>{t('planner.title')}</h1>
          <p>{t('planner.subtitle')}</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="solid" onClick={openNewGoal}>
            <Plus size={16} aria-hidden="true" /> {t('planner.newGoal')}
          </button>
          <button type="button" className="sakhi-btn-ghost" onClick={handleReset}>
            <RotateCcw size={15} aria-hidden="true" /> {t('common.reset')}
          </button>
        </div>
      </div>

      {/* Multi-goal switcher */}
      <div className="mp-goals-bar" role="tablist" aria-label={t('planner.goalsTitle')}>
        {goals.map(g => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={g.id === activeGoal.id}
            className={`mp-goal-tab${g.id === activeGoal.id ? ' is-active' : ''}`}
            onClick={() => setActiveGoalId(g.id)}
          >
            {resolveGoalTitle(g)}
          </button>
        ))}
        {goals.length > 1 && (
          <button
            type="button"
            className="sakhi-btn-ghost"
            onClick={() => deleteGoal(activeGoal.id)}
            aria-label={t('planner.deleteGoal')}
          >
            <Trash2 size={15} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Phase 2 Planner + Recharts Donut & Projection Line Charts */}
      <Planner
        L={L}
        goal={resolveGoalTitle(activeGoal)}
        money={money}
        budget={budget}
        setBudget={setBudget}
        edit={openEditGoal}
      />

      {/* Required monthly savings for a chosen duration */}
      <section className="sakhi-panel-card" style={{ marginTop: '20px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', marginBottom: '12px' }}>
          {t('planner.requiredMonthly')}
        </h2>
        <div className="sakhi-field-grid" style={{ alignItems: 'end' }}>
          <div className="sakhi-field">
            <label htmlFor="mp-duration">{t('planner.durationLabel')}</label>
            <input
              id="mp-duration"
              type="number"
              min="1"
              max="1200"
              step="1"
              value={targetDuration}
              onChange={e => setTargetDuration(e.target.value)}
            />
            {!durationValid && <p className="sakhi-field-error" role="alert">{t('planner.durationError')}</p>}
          </div>
          <div className="sakhi-panel-card" style={{ margin: 0, background: 'var(--cream)', padding: '14px 18px' }}>
            <span style={{ fontSize: '13px', color: 'var(--ink-muted)', display: 'block' }}>
              {t('planner.requiredMonthly')}
            </span>
            <strong style={{ fontSize: '24px', color: 'var(--terracotta)' }}>
              {reqMonthly !== null ? formatINR(reqMonthly) : '—'}
            </strong>
          </div>
        </div>
      </section>

      {/* Scenario Comparison */}
      <section className="sakhi-panel-card" style={{ marginTop: '20px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', marginBottom: '4px' }}>
          {t('planner.compare.title')}
        </h2>
        <p style={{ color: 'var(--ink-muted)', fontSize: '14.5px' }}>{t('planner.compare.subtitle')}</p>

        <div className="mp-compare-grid">
          <div className="mp-compare-card">
            <strong>{t('planner.compare.scenarioA')}</strong>
            <p style={{ color: 'var(--ink-muted)', fontSize: '14px', margin: '6px 0' }}>
              {t('planner.compare.monthlyA')}: <strong>{validA ? formatINR(budget[2]) : '—'}</strong>
            </p>
            <p style={{ fontSize: '18px', fontWeight: 700, color: 'var(--terracotta)' }}>
              {comparison.a.remaining === 0
                ? t('planner.msgs.reached')
                : comparison.a.monthsToGoal !== null
                  ? `${comparison.a.monthsToGoal} ${t(comparison.a.monthsToGoal === 1 ? 'common.month_one' : 'common.month_other')}`
                  : t('planner.compare.na')}
            </p>
          </div>
          <div className="mp-compare-card mp-compare-card--b">
            <label htmlFor="mp-scen-b" style={{ display: 'block', fontWeight: 700, marginBottom: '6px' }}>
              {t('planner.compare.scenarioB')}
            </label>
            <input
              id="mp-scen-b"
              type="text"
              inputMode="numeric"
              maxLength={9}
              style={{ width: '100%', padding: '8px 12px', border: '1.5px solid #cbd2b2', borderRadius: '10px', background: 'var(--surface-white)', marginBottom: '8px' }}
              value={scenarioBMonthly}
              onChange={e => setScenarioBMonthly(e.target.value.replace(/[,₹\s]/g, ''))}
            />
            <p style={{ fontSize: '18px', fontWeight: 700, color: 'var(--olive-deep)' }}>
              {comparison.b.remaining === 0
                ? t('planner.msgs.reached')
                : comparison.b.monthsToGoal !== null
                  ? `${comparison.b.monthsToGoal} ${t(comparison.b.monthsToGoal === 1 ? 'common.month_one' : 'common.month_other')}`
                  : t('planner.compare.na')}
            </p>
          </div>
        </div>

        {validA && validB && comparison.monthsSaved !== null && (
          <p style={{ marginTop: '14px', fontWeight: 600, color: 'var(--ink)' }} role="status">
            {comparison.monthsSaved > 0
              ? t('planner.compare.faster', {
                count: comparison.monthsSaved,
                unit: t(comparison.monthsSaved === 1 ? 'common.month_one' : 'common.month_other'),
              })
              : comparison.monthsSaved < 0
                ? t('planner.compare.slower', {
                  count: Math.abs(comparison.monthsSaved),
                  unit: t(Math.abs(comparison.monthsSaved) === 1 ? 'common.month_one' : 'common.month_other'),
                })
                : t('planner.compare.same')}
          </p>
        )}

        <p style={{ marginTop: '10px', fontSize: '13px', color: 'var(--ink-muted)' }}>
          {t('planner.assumptions')}
        </p>
      </section>

      {/* Edit / New Goal Modal */}
      {modalMode && (
        <dialog
          open
          className="sakhi-confirm-dialog"
          style={{ position: 'fixed', inset: 0, margin: 'auto', zIndex: 1500 }}
          aria-labelledby="goal-modal-title"
        >
          <h2 id="goal-modal-title">
            {modalMode === 'new' ? t('planner.newGoal') : t('planner.editGoal')}
          </h2>
          <form onSubmit={handleGoalSubmit} noValidate>
            <div className="sakhi-field" style={{ marginBottom: '12px' }}>
              <label htmlFor="gm-title">{t('planner.goalName')}</label>
              <input
                id="gm-title"
                type="text"
                maxLength={60}
                placeholder={t('planner.goalNamePlaceholder')}
                value={goalForm.title}
                onChange={e => { setGoalForm(prev => ({ ...prev, title: e.target.value })); setGoalError('') }}
              />
            </div>
            <div className="sakhi-field" style={{ marginBottom: '12px' }}>
              <label htmlFor="gm-target">{t('planner.targetLabel')}</label>
              <input
                id="gm-target"
                type="number"
                min="1"
                max="999999999"
                step="1"
                value={goalForm.target}
                onChange={e => { setGoalForm(prev => ({ ...prev, target: e.target.value })); setGoalError('') }}
              />
            </div>
            <div className="sakhi-field" style={{ marginBottom: '12px' }}>
              <label htmlFor="gm-saved">{t('planner.savedLabel')}</label>
              <input
                id="gm-saved"
                type="number"
                min="0"
                max="999999999"
                step="1"
                value={goalForm.saved}
                onChange={e => { setGoalForm(prev => ({ ...prev, saved: e.target.value })); setGoalError('') }}
              />
            </div>
            {Number.isInteger(Number(goalForm.saved)) && Number.isInteger(Number(goalForm.target)) && Number(goalForm.target) >= 1 && Number(goalForm.saved) > Number(goalForm.target) && (
              <p className="sd-form-note" role="status" style={{ marginBottom: '10px', padding: '8px 12px', borderRadius: '8px', background: 'var(--sage)', color: 'var(--olive-deep)' }}>
                {t('planner.exceedsNote', { amount: formatINR(Number(goalForm.saved) - Number(goalForm.target)) })}
              </p>
            )}
            {goalError && <p className="sakhi-field-error" role="alert" style={{ marginBottom: '10px' }}>{goalError}</p>}
            <div className="sakhi-confirm-actions">
              <button type="button" className="sakhi-btn-ghost" onClick={() => setModalMode(null)}>
                {t('common.cancel')}
              </button>
              <button type="submit" className="solid">{t('common.save')}</button>
            </div>
          </form>
        </dialog>
      )}
    </AppLayout>
  )
}
