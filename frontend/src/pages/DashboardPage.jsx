import { Link } from 'react-router-dom'
import {
  ArrowUpRight, ChevronRight, GraduationCap, MessageCircle,
  Pencil, PiggyBank, Sprout, Store, Target, TrendingUp, Wallet
} from 'lucide-react'
import AppLayout from '../components/AppLayout'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useAuth } from '../context/AuthContext'
import { useAppData } from '../context/AppDataContext'
import { getGoalLabel } from '../data/profileOptions'
import { DEMO_SCHEMES, getSchemeText } from '../data/schemes'
import { getRecommendedSchemeIds } from '../data/mockEngine'
import { computeSavingsMetrics, formatINR } from '../utils/finance'

export default function DashboardPage() {
  const { lang, t } = useTranslation()
  const { profile } = useAuth()
  const { activeGoal, money, budget, goalTasks, toggleGoalTask, checklistSummary } = useAppData()
  useDocumentTitle('titles.dashboard')

  const [saved, target] = money
  const plannedMonthly = /^\d{1,9}$/.test(budget[2]) ? Number(budget[2]) : null
  const metrics = computeSavingsMetrics(saved, target, plannedMonthly || 0)

  const goalDisplay = activeGoal?.customTitle || getGoalLabel(profile, t)
  const firstName = profile?.name?.trim().split(/\s+/)[0] || ''

  const ringRadius = 52
  const ringCircumference = 2 * Math.PI * ringRadius
  const ringOffset = ringCircumference * (1 - metrics.percent / 100)

  const recommended = getRecommendedSchemeIds(profile)
    .map(id => DEMO_SCHEMES.find(s => s.id === id))
    .filter(Boolean)

  const interests = [
    { key: 'education', to: '/schemes?category=education', Icon: GraduationCap, tone: 'peach' },
    { key: 'business', to: '/schemes?category=business', Icon: Store, tone: 'sage' },
    { key: 'agriculture', to: '/schemes?category=agriculture', Icon: Sprout, tone: 'cream' },
  ]

  const taskProgress = checklistSummary.total > 0
    ? Math.round((checklistSummary.done / checklistSummary.total) * 100)
    : 0

  return (
    <AppLayout title={t('nav.dashboard')}>
      <section className="sd-banner">
        <div className="sd-banner-copy">
          <span className="sd-banner-kicker">{t('nav.workspace')}</span>
          <h1>{firstName ? t('dashboard.helloName', { name: firstName }) : `${t('dashboard.hello')}!`}</h1>
          <p>{t('dashboard.activeGoal')} · <strong>{goalDisplay}</strong></p>
          <Link to="/ask-sakhi" className="solid">
            <MessageCircle size={18} aria-hidden="true" />
            {t('nav.askSakhi')}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="sd-kpi-grid" aria-label={t('dashboard.overviewLabel')}>
        <article className="sd-kpi">
          <span className="sd-kpi-icon sd-kpi-icon--peach" aria-hidden="true"><PiggyBank size={19} /></span>
          <div>
            <span className="sd-kpi-label">{t('dashboard.totalSavings')}</span>
            <strong className="sd-kpi-value">{formatINR(saved)}</strong>
          </div>
        </article>
        <article className="sd-kpi">
          <span className="sd-kpi-icon sd-kpi-icon--cream" aria-hidden="true"><Target size={19} /></span>
          <div>
            <span className="sd-kpi-label">{t('dashboard.savingsTarget')}</span>
            <strong className="sd-kpi-value">{formatINR(target)}</strong>
          </div>
        </article>
        <article className="sd-kpi">
          <span className={`sd-kpi-icon ${metrics.exceeded || metrics.reached ? 'sd-kpi-icon--sage' : 'sd-kpi-icon--peach'}`} aria-hidden="true">
            <Wallet size={19} />
          </span>
          <div>
            <span className="sd-kpi-label">
              {metrics.exceeded ? t('dashboard.aboveTarget') : t('dashboard.remaining')}
            </span>
            <strong className="sd-kpi-value">
              {metrics.exceeded ? `+${formatINR(metrics.surplus)}` : formatINR(metrics.remaining)}
            </strong>
          </div>
        </article>
        <article className="sd-kpi">
          <span className="sd-kpi-icon sd-kpi-icon--sage" aria-hidden="true"><TrendingUp size={19} /></span>
          <div>
            <span className="sd-kpi-label">{t('dashboard.monthlyPlanned')}</span>
            <strong className="sd-kpi-value">{plannedMonthly !== null ? formatINR(plannedMonthly) : '—'}</strong>
          </div>
        </article>
      </section>

      <div className="sd-pair">
        <section className="sd-card">
          <div className="sd-title">
            <span>{t('dashboard.savingsGoal')}</span>
            <Link to="/money-planner" className="sd-edit-btn">
              <Pencil size={15} aria-hidden="true" />
              <span>{t('common.edit')}</span>
            </Link>
          </div>
          <div className="sd-balance">
            <div className="sd-ring-wrap" role="img" aria-label={`${metrics.percent}%`}>
              <svg viewBox="0 0 128 128" className="sd-ring">
                <circle className="sd-ring-track" cx="64" cy="64" r={ringRadius} />
                <circle
                  className={`sd-ring-fill${metrics.exceeded || metrics.reached ? ' is-complete' : ''}`}
                  cx="64"
                  cy="64"
                  r={ringRadius}
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                />
              </svg>
              <b className="sd-ring-text">{metrics.percent}%</b>
            </div>
            <div className="sd-balance-info">
              <strong>{goalDisplay}</strong>
              <p>
                {metrics.exceeded
                  ? t('dashboard.goalExceeded', { amount: formatINR(metrics.surplus) })
                  : metrics.reached
                    ? t('dashboard.goalReached')
                    : t('dashboard.percentComplete', { percent: metrics.percent })}
              </p>
              <Link to="/money-planner" className="sd-inline-link">
                {t('nav.planner')} <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="sd-card">
          <div className="sd-title">
            <span>{t('dashboard.checklistTitle')}</span>
            <span className="sd-count-badge">
              {checklistSummary.pending === 0
                ? t('dashboard.allDone')
                : t('dashboard.tasksLeft', { count: checklistSummary.pending })}
            </span>
          </div>
          <div className="sd-tasks">
            <div className="sd-tasks-progress" aria-hidden="true">
              <span style={{ width: `${taskProgress}%` }} />
            </div>
            {goalTasks.map(task => (
              <label key={task.id} className={task.completed ? 'is-done' : undefined}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleGoalTask(task.id)}
                />
                <span>{t(`checklist.defaultTasks.${task.id}`)}</span>
              </label>
            ))}
          </div>
          <Link to="/checklist" className="sd-inline-link" style={{ marginTop: '12px' }}>
            {t('dashboard.openChecklist')} <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>

      <section className="sd-card" style={{ marginBottom: '26px' }}>
        <div className="sd-title">
          <span>{t('dashboard.recommendedTitle')}</span>
          <Link to="/schemes" className="sd-inline-link">
            {t('dashboard.viewAllSchemes')} <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="sakhi-field-grid">
          {recommended.map(s => {
            const st = getSchemeText(s, lang)
            return (
              <Link to={`/schemes/${s.id}`} className="uc-scheme-card" key={s.id}>
                <span className="uc-scheme-level">
                  {s.level === 'state' ? t('schemes.levelState') : t('schemes.levelCentral')}
                </span>
                <strong>{st.name}</strong>
                <span style={{ color: 'var(--ink-muted)', fontSize: '14px' }}>{st.overview}</span>
              </Link>
            )
          })}
        </div>
      </section>

      <div className="sd-section-label">{t('dashboard.exploreTitle')}</div>
      <div className="sd-interests">
        {interests.map(({ key, to, Icon, tone }) => (
          <Link key={key} to={to} className={`sd-interest sd-interest--${tone}`}>
            <span className="sd-interest-icon" aria-hidden="true">
              <Icon size={22} strokeWidth={1.75} />
            </span>
            <span className="sd-interest-body">
              <strong>{t(`dashboard.interests.${key}.title`)}</strong>
              <span>{t(`dashboard.interests.${key}.desc`)}</span>
            </span>
            <ChevronRight size={18} className="sd-interest-arrow" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </AppLayout>
  )
}
