import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Copy, Pencil, Plus, Printer, RotateCcw, Trash2 } from 'lucide-react'
import AppLayout from '../components/AppLayout'
import { EmptyState } from '../components/Feedback'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useAppData } from '../context/AppDataContext'
import { useNotifications } from '../context/NotificationContext'
import { DEMO_SCHEMES, getSchemeText } from '../data/schemes'

export default function ChecklistPage() {
  const { lang, t } = useTranslation()
  const {
    goalTasks,
    schemeChecklists,
    customTasks,
    checklistSummary,
    toggleGoalTask,
    toggleSchemeChecklistItem,
    removeSchemeChecklist,
    addCustomTask,
    updateCustomTask,
    toggleCustomTask,
    deleteCustomTask,
    resetChecklist,
  } = useAppData()
  const { confirm, notify } = useNotifications()
  useDocumentTitle('titles.checklist')

  const [filter, setFilter] = useState('all') // 'all' | 'pending' | 'completed'
  const [newTask, setNewTask] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editDraft, setEditDraft] = useState('')

  const matchesFilter = completed => {
    if (filter === 'pending') return !completed
    if (filter === 'completed') return completed
    return true
  }

  const handleAdd = e => {
    e.preventDefault()
    if (!newTask.trim()) return
    addCustomTask(newTask)
    setNewTask('')
    notify(t('checklist.taskAdded'), 'success')
  }

  const handleSaveEdit = id => {
    if (!editDraft.trim()) return
    updateCustomTask(id, editDraft)
    setEditingId(null)
    setEditDraft('')
  }

  const handleCopy = async () => {
    const lines = [
      `Sakhi — ${t('checklist.title')} (${checklistSummary.done}/${checklistSummary.total})`,
      '',
      `[${t('checklist.goalSection')}]`,
      ...goalTasks.map(x => `${x.completed ? '[x]' : '[ ]'} ${t(`checklist.defaultTasks.${x.id}`)}`),
    ]
    Object.values(schemeChecklists).forEach(entry => {
      const scheme = DEMO_SCHEMES.find(s => s.id === entry.schemeId)
      if (!scheme) return
      const st = getSchemeText(scheme, lang)
      lines.push('', `[${st.name}]`)
      lines.push(t('checklist.documents') + ':')
      entry.documents.forEach(d => {
        const label = st.documents.find(x => x.id === d.id)?.label || d.id
        lines.push(`${d.completed ? '[x]' : '[ ]'} ${label}`)
      })
      lines.push(t('checklist.steps') + ':')
      entry.steps.forEach(s => {
        const label = st.steps.find(x => x.id === s.id)?.label || s.id
        lines.push(`${s.completed ? '[x]' : '[ ]'} ${label}`)
      })
    })
    if (customTasks.length) {
      lines.push('', `[${t('checklist.customSection')}]`)
      customTasks.forEach(c => lines.push(`${c.completed ? '[x]' : '[ ]'} ${c.title}`))
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      notify(t('common.copied'), 'success')
    } catch {
      notify(t('common.notAvailable'), 'error')
    }
  }

  const handleReset = async () => {
    const ok = await confirm({
      title: t('checklist.resetTitle'),
      message: t('checklist.resetMessage'),
      confirmLabel: t('common.reset'),
      cancelLabel: t('common.cancel'),
      tone: 'danger',
    })
    if (!ok) return
    resetChecklist()
    notify(t('checklist.resetSuccess'), 'info')
  }

  const pct = checklistSummary.total > 0
    ? Math.round((checklistSummary.done / checklistSummary.total) * 100)
    : 0

  return (
    <AppLayout title={t('checklist.title')}>
      <div className="sakhi-page-header">
        <h1>{t('checklist.title')}</h1>
        <p>{t('checklist.subtitle')}</p>
      </div>

      <div className="sakhi-demo-strip">{t('checklist.privacyNote')}</div>

      <div className="cl-stats">
        <div className="sakhi-panel-card" style={{ margin: 0 }}>
          <span className="sd-kpi-label">{t('checklist.overallProgress')}</span>
          <strong style={{ fontSize: '26px', color: 'var(--terracotta)' }}>{pct}%</strong>
          <div className="sd-tasks-progress" style={{ marginTop: '8px', marginBottom: 0 }}>
            <span style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="sakhi-panel-card" style={{ margin: 0 }}>
          <span className="sd-kpi-label">{t('checklist.completedCount')}</span>
          <strong style={{ fontSize: '26px', color: 'var(--olive-deep)' }}>{checklistSummary.done}</strong>
        </div>
        <div className="sakhi-panel-card" style={{ margin: 0 }}>
          <span className="sd-kpi-label">{t('checklist.pendingCount')}</span>
          <strong style={{ fontSize: '26px', color: 'var(--ink)' }}>{checklistSummary.pending}</strong>
        </div>
      </div>

      <div className="cl-toolbar">
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }} role="group">
          {['all', 'pending', 'completed'].map(f => (
            <button
              key={f}
              type="button"
              className={filter === f ? 'solid' : 'sakhi-btn-ghost'}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {t(`common.${f}`)}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="sakhi-btn-ghost" onClick={handleCopy}>
            <Copy size={15} aria-hidden="true" /> {t('checklist.copyBtn')}
          </button>
          <button type="button" className="sakhi-btn-ghost" onClick={() => window.print()}>
            <Printer size={15} aria-hidden="true" /> {t('checklist.printBtn')}
          </button>
          <button type="button" className="sakhi-btn-ghost" onClick={handleReset}>
            <RotateCcw size={15} aria-hidden="true" /> {t('common.reset')}
          </button>
        </div>
      </div>

      {/* Financial goal tasks */}
      <section className="sakhi-panel-card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', marginBottom: '12px' }}>
          {t('checklist.goalSection')}
        </h2>
        {goalTasks.filter(x => matchesFilter(x.completed)).map(task => (
          <div key={task.id} className={`cl-task-row${task.completed ? ' is-done' : ''}`}>
            <label>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleGoalTask(task.id)}
              />
              <span>{t(`checklist.defaultTasks.${task.id}`)}</span>
            </label>
          </div>
        ))}
        {!goalTasks.some(x => matchesFilter(x.completed)) && (
          <p style={{ color: 'var(--ink-muted)', fontSize: '14px' }}>{t('checklist.emptyFiltered')}</p>
        )}
      </section>

      {/* Scheme-specific checklists */}
      <section className="sakhi-panel-card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', marginBottom: '8px' }}>
          {t('checklist.schemeSection')}
        </h2>
        {Object.keys(schemeChecklists).length === 0 ? (
          <EmptyState
            description={t('checklist.emptyScheme')}
            action={
              <Link to="/schemes" className="sakhi-btn-ghost" style={{ marginTop: '12px' }}>
                {t('landing.exploreSchemes')}
              </Link>
            }
          />
        ) : (
          Object.values(schemeChecklists).map(entry => {
            const scheme = DEMO_SCHEMES.find(s => s.id === entry.schemeId)
            if (!scheme) return null
            const st = getSchemeText(scheme, lang)
            const total = entry.documents.length + entry.steps.length
            const done = entry.documents.filter(d => d.completed).length + entry.steps.filter(s => s.completed).length
            return (
              <article key={entry.schemeId} className="cl-scheme-card">
                <div className="cl-scheme-head">
                  <div>
                    <Link to={`/schemes/${entry.schemeId}`} style={{ fontWeight: 700, fontSize: '17px', color: 'var(--terracotta)', textDecoration: 'none' }}>
                      {st.name}
                    </Link>
                    <span className="sakhi-badge sakhi-badge--sage" style={{ marginLeft: '8px' }}>
                      {done}/{total}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="sakhi-btn-ghost cl-no-print"
                    aria-label={t('checklist.removeScheme')}
                    onClick={() => {
                      removeSchemeChecklist(entry.schemeId)
                      notify(t('checklist.schemeRemoved'), 'info')
                    }}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>

                <h3 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '8px' }}>{t('checklist.documents')}</h3>
                {entry.documents.filter(d => matchesFilter(d.completed)).map(doc => (
                  <div key={doc.id} className={`cl-task-row${doc.completed ? ' is-done' : ''}`}>
                    <label>
                      <input
                        type="checkbox"
                        checked={doc.completed}
                        onChange={() => toggleSchemeChecklistItem(entry.schemeId, 'documents', doc.id)}
                      />
                      <span>{st.documents.find(x => x.id === doc.id)?.label || doc.id}</span>
                    </label>
                  </div>
                ))}

                <h3 style={{ fontSize: '14px', fontWeight: 700, margin: '14px 0 8px' }}>{t('checklist.steps')}</h3>
                {entry.steps.filter(s => matchesFilter(s.completed)).map(step => (
                  <div key={step.id} className={`cl-task-row${step.completed ? ' is-done' : ''}`}>
                    <label>
                      <input
                        type="checkbox"
                        checked={step.completed}
                        onChange={() => toggleSchemeChecklistItem(entry.schemeId, 'steps', step.id)}
                      />
                      <span>{st.steps.find(x => x.id === step.id)?.label || step.id}</span>
                    </label>
                  </div>
                ))}
              </article>
            )
          })
        )}
      </section>

      {/* Custom tasks */}
      <section className="sakhi-panel-card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', marginBottom: '12px' }}>
          {t('checklist.customSection')}
        </h2>
        <form className="cl-add-form" onSubmit={handleAdd}>
          <input
            type="text"
            maxLength={120}
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            placeholder={t('checklist.addPlaceholder')}
            aria-label={t('checklist.addPlaceholder')}
          />
          <button type="submit" className="solid" disabled={!newTask.trim()}>
            <Plus size={16} aria-hidden="true" /> {t('checklist.addTask')}
          </button>
        </form>

        {customTasks.filter(x => matchesFilter(x.completed)).map(task => (
          <div key={task.id} className={`cl-task-row${task.completed ? ' is-done' : ''}`}>
            {editingId === task.id ? (
              <div style={{ flex: 1, display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  value={editDraft}
                  onChange={e => setEditDraft(e.target.value)}
                  style={{ flex: 1, padding: '6px 10px', border: '1px solid var(--border-strong)', borderRadius: '8px' }}
                />
                <button type="button" className="solid" onClick={() => handleSaveEdit(task.id)}>
                  {t('common.save')}
                </button>
                <button type="button" className="sakhi-btn-ghost" onClick={() => setEditingId(null)}>
                  {t('common.cancel')}
                </button>
              </div>
            ) : (
              <>
                <label>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleCustomTask(task.id)}
                  />
                  <span>{task.title}</span>
                </label>
                <button
                  type="button"
                  className="sakhi-btn-ghost cl-no-print"
                  aria-label={t('checklist.editTask')}
                  onClick={() => { setEditingId(task.id); setEditDraft(task.title) }}
                >
                  <Pencil size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="sakhi-btn-ghost cl-no-print"
                  aria-label={t('checklist.deleteTask')}
                  onClick={() => {
                    deleteCustomTask(task.id)
                    notify(t('checklist.taskDeleted'), 'info')
                  }}
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        ))}
        {customTasks.length === 0 && (
          <p style={{ color: 'var(--ink-muted)', fontSize: '14px' }}>{t('checklist.emptyCustom')}</p>
        )}
      </section>
    </AppLayout>
  )
}
