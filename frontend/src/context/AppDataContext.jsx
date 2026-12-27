import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { DEFAULT_GOAL_TASKS } from '../data/demoChecklist'
import { DEMO_SCHEMES, getSchemeText } from '../data/schemes'
import { sendChatMessage } from '../services/chatService'
import { createPlan } from '../services/plannerService'
import { containsSensitiveInfo } from '../utils/privacy'
import { useAuth } from './AuthContext'
import { usePreferences } from './PreferencesContext'

const DEFAULT_BUDGET = ['35000', '23000', '5000']
const DEFAULT_GOAL_ID = 'primary-demo-goal'

function createInitialGoals() {
  return [
    {
      id: DEFAULT_GOAL_ID,
      customTitle: '',
      useProfileGoal: true,
      saved: 20000,
      target: 50000,
    },
  ]
}

// ALL financial, checklist, bookmark, and chat data is held IN MEMORY ONLY.
const AppDataContext = createContext(null)

export function AppDataProvider({ children }) {
  const { profile } = useAuth()
  const { lang, t } = usePreferences()

  // Financial planning (supports multiple goals + scenario B comparison)
  const [goals, setGoals] = useState(createInitialGoals)
  const [activeGoalId, setActiveGoalId] = useState(DEFAULT_GOAL_ID)
  const [budget, setBudget] = useState(DEFAULT_BUDGET)
  const [scenarioBMonthly, setScenarioBMonthly] = useState('8000')

  // Saved scheme IDs (stable IDs, language-independent)
  const [savedSchemeIds, setSavedSchemeIds] = useState([])

  // Checklist state
  const [goalTasks, setGoalTasks] = useState(DEFAULT_GOAL_TASKS)
  const [schemeChecklists, setSchemeChecklists] = useState({})
  const [customTasks, setCustomTasks] = useState([])

  // Unified chat session state
  const [chatMessages, setChatMessages] = useState([])
  const [chatLoading, setChatLoading] = useState(false)
  const [chatError, setChatError] = useState(null)

  const activeGoal = useMemo(
    () => goals.find(g => g.id === activeGoalId) || goals[0],
    [goals, activeGoalId]
  )

  const money = useMemo(
    () => [activeGoal?.saved ?? 0, activeGoal?.target ?? 50000],
    [activeGoal]
  )

  const updateActiveGoalAmounts = useCallback(async (nextSaved, nextTarget, customTitle) => {
    // Ready for FastAPI POST /plans when VITE_USE_MOCKS=false
    await createPlan({
      title: customTitle ?? activeGoal.customTitle,
      saved: nextSaved,
      target: nextTarget,
      budget,
    })
    setGoals(prev =>
      prev.map(g =>
        g.id === activeGoal.id
          ? {
            ...g,
            saved: nextSaved,
            target: nextTarget,
            ...(customTitle !== undefined ? { customTitle, useProfileGoal: !customTitle.trim() } : {}),
          }
          : g
      )
    )
  }, [activeGoal, budget])

  const addGoal = useCallback(({ title, saved, target }) => {
    const id = `goal-${Date.now()}`
    setGoals(prev => [...prev, { id, customTitle: title.trim(), useProfileGoal: false, saved, target }])
    setActiveGoalId(id)
    return id
  }, [])

  const deleteGoal = useCallback(id => {
    setGoals(prev => {
      if (prev.length <= 1) return prev
      const next = prev.filter(g => g.id !== id)
      if (activeGoalId === id) setActiveGoalId(next[0].id)
      return next
    })
  }, [activeGoalId])

  const resetPlanner = useCallback(() => {
    setGoals(createInitialGoals())
    setActiveGoalId(DEFAULT_GOAL_ID)
    setBudget(DEFAULT_BUDGET)
    setScenarioBMonthly('8000')
  }, [])

  // Bookmarks
  const toggleSaveScheme = useCallback(schemeId => {
    setSavedSchemeIds(prev =>
      prev.includes(schemeId) ? prev.filter(id => id !== schemeId) : [...prev, schemeId]
    )
  }, [])

  // Checklist actions
  const toggleGoalTask = useCallback(id => {
    setGoalTasks(prev => prev.map(task => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }, [])

  const addSchemeToChecklist = useCallback(schemeId => {
    const scheme = DEMO_SCHEMES.find(s => s.id === schemeId)
    if (!scheme || schemeChecklists[schemeId]) return { added: false }
    setSchemeChecklists(prev => {
      if (prev[schemeId]) return prev
      const baseText = scheme.text.en
      return {
        ...prev,
        [schemeId]: {
          schemeId,
          documents: baseText.documents.map(d => ({ id: d.id, completed: false })),
          steps: baseText.steps.map(s => ({ id: s.id, completed: false })),
        },
      }
    })
    return { added: true }
  }, [schemeChecklists])

  const toggleSchemeChecklistItem = useCallback((schemeId, group, itemId) => {
    setSchemeChecklists(prev => {
      const entry = prev[schemeId]
      if (!entry) return prev
      return {
        ...prev,
        [schemeId]: {
          ...entry,
          [group]: entry[group].map(item => (item.id === itemId ? { ...item, completed: !item.completed } : item)),
        },
      }
    })
  }, [])

  const removeSchemeChecklist = useCallback(schemeId => {
    setSchemeChecklists(prev => {
      const copy = { ...prev }
      delete copy[schemeId]
      return copy
    })
  }, [])

  const addCustomTask = useCallback(title => {
    const trimmed = title.trim()
    if (!trimmed) return
    setCustomTasks(prev => [...prev, { id: `custom-${Date.now()}`, title: trimmed, completed: false }])
  }, [])

  const updateCustomTask = useCallback((id, title) => {
    const trimmed = title.trim()
    if (!trimmed) return
    setCustomTasks(prev => prev.map(task => (task.id === id ? { ...task, title: trimmed } : task)))
  }, [])

  const toggleCustomTask = useCallback(id => {
    setCustomTasks(prev => prev.map(task => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }, [])

  const deleteCustomTask = useCallback(id => {
    setCustomTasks(prev => prev.filter(task => task.id !== id))
  }, [])

  const resetChecklist = useCallback(() => {
    setGoalTasks(DEFAULT_GOAL_TASKS)
    setSchemeChecklists({})
    setCustomTasks([])
  }, [])

  const checklistSummary = useMemo(() => {
    const goalDone = goalTasks.filter(x => x.completed).length
    const customDone = customTasks.filter(x => x.completed).length
    let schemeTotal = 0
    let schemeDone = 0
    Object.values(schemeChecklists).forEach(entry => {
      schemeTotal += entry.documents.length + entry.steps.length
      schemeDone += entry.documents.filter(d => d.completed).length + entry.steps.filter(s => s.completed).length
    })
    const total = goalTasks.length + customTasks.length + schemeTotal
    const done = goalDone + customDone + schemeDone

    const nextGoal = goalTasks.find(x => !x.completed)
    const nextCustom = customTasks.find(x => !x.completed)
    let nextPendingTitle = null
    if (nextGoal) nextPendingTitle = t(`checklist.defaultTasks.${nextGoal.id}`)
    else if (nextCustom) nextPendingTitle = nextCustom.title
    else {
      for (const entry of Object.values(schemeChecklists)) {
        const scheme = DEMO_SCHEMES.find(s => s.id === entry.schemeId)
        if (!scheme) continue
        const sText = getSchemeText(scheme, lang)
        const doc = entry.documents.find(d => !d.completed)
        if (doc) {
          nextPendingTitle = sText.documents.find(d => d.id === doc.id)?.label
          break
        }
        const st = entry.steps.find(s => !s.completed)
        if (st) {
          nextPendingTitle = sText.steps.find(s => s.id === st.id)?.label
          break
        }
      }
    }

    const previewItems = goalTasks.map(item => ({
      label: t(`checklist.defaultTasks.${item.id}`),
      completed: item.completed,
    }))

    return { total, done, pending: total - done, nextPendingTitle, previewItems }
  }, [goalTasks, customTasks, schemeChecklists, t, lang])

  // Unified Chat actions
  const chatEpoch = useRef(0)
  const sendMessage = useCallback(async rawText => {
    const text = (rawText || '').trim()
    if (!text || chatLoading) return
    const sensitive = containsSensitiveInfo(text)
    const displayText = sensitive ? t('chat.privacyHidden') : text
    const queryForService = sensitive ? 'scam otp warning' : text

    const epoch = chatEpoch.current
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: displayText }
    setChatMessages(prev => [...prev, userMsg])
    setChatError(null)
    setChatLoading(true)

    try {
      const response = await sendChatMessage({
        message: queryForService,
        lang,
        t,
        context: {
          profile,
          money,
          budget,
          checklistSummary,
          permitted: {
            hasProfile: Boolean(profile),
            state: profile?.state || null,
            goal: profile?.goal || null,
          },
        },
      })
      if (epoch !== chatEpoch.current) return
      setChatMessages(prev => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: response.text,
          structured: response.structured || null,
          citations: response.citations || null,
          action: response.action || null,
        },
      ])
    } catch (error) {
      if (epoch !== chatEpoch.current) return
      setChatError({ messageKey: error?.message || 'chat.failedMessage', retryText: queryForService })
    } finally {
      if (epoch === chatEpoch.current) setChatLoading(false)
    }
  }, [chatLoading, lang, t, profile, money, budget, checklistSummary])

  const retryLastChat = useCallback(() => {
    if (!chatError?.retryText) return
    const text = chatError.retryText
    setChatError(null)
    sendMessage(text)
  }, [chatError, sendMessage])

  const clearChat = useCallback(() => {
    chatEpoch.current += 1
    setChatMessages([])
    setChatError(null)
    setChatLoading(false)
  }, [])

  const resetAllDemoData = useCallback(() => {
    resetPlanner()
    setSavedSchemeIds([])
    resetChecklist()
    clearChat()
  }, [resetPlanner, resetChecklist, clearChat])

  const value = useMemo(() => ({
    goals,
    activeGoal,
    activeGoalId,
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

    savedSchemeIds,
    toggleSaveScheme,

    goalTasks,
    schemeChecklists,
    customTasks,
    checklistSummary,
    toggleGoalTask,
    addSchemeToChecklist,
    toggleSchemeChecklistItem,
    removeSchemeChecklist,
    addCustomTask,
    updateCustomTask,
    toggleCustomTask,
    deleteCustomTask,
    resetChecklist,

    chatMessages,
    chatLoading,
    chatError,
    sendMessage,
    retryLastChat,
    clearChat,

    resetAllDemoData,
  }), [
    goals,
    activeGoal,
    activeGoalId,
    money,
    budget,
    scenarioBMonthly,
    updateActiveGoalAmounts,
    addGoal,
    deleteGoal,
    resetPlanner,
    savedSchemeIds,
    toggleSaveScheme,
    goalTasks,
    schemeChecklists,
    customTasks,
    checklistSummary,
    toggleGoalTask,
    addSchemeToChecklist,
    toggleSchemeChecklistItem,
    removeSchemeChecklist,
    addCustomTask,
    updateCustomTask,
    toggleCustomTask,
    deleteCustomTask,
    resetChecklist,
    chatMessages,
    chatLoading,
    chatError,
    sendMessage,
    retryLastChat,
    clearChat,
    resetAllDemoData,
  ])

  return (
    <AppDataContext.Provider value={value}>
      {children}
    </AppDataContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppData() {
  const ctx = useContext(AppDataContext)
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider')
  return ctx
}
