import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

const NotificationContext = createContext(null)

export function NotificationProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const [confirmState, setConfirmState] = useState(null)
  const resolverRef = useRef(null)

  const dismissToast = useCallback(id => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const notify = useCallback((message, type = 'info', duration = 3600) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts(prev => [...prev.slice(-3), { id, message, type }])
    if (duration > 0) {
      setTimeout(() => dismissToast(id), duration)
    }
    return id
  }, [dismissToast])

  const confirm = useCallback(({ title, message, confirmLabel, cancelLabel, tone = 'primary' }) => {
    return new Promise(resolve => {
      resolverRef.current = resolve
      setConfirmState({ title, message, confirmLabel, cancelLabel, tone })
    })
  }, [])

  const resolveConfirm = useCallback(result => {
    const fn = resolverRef.current
    resolverRef.current = null
    setConfirmState(null)
    if (fn) fn(Boolean(result))
  }, [])

  const value = useMemo(() => ({
    toasts,
    notify,
    dismissToast,
    confirm,
    confirmState,
    resolveConfirm,
  }), [toasts, notify, dismissToast, confirm, confirmState, resolveConfirm])

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useNotifications() {
  const ctx = useContext(NotificationContext)
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider')
  return ctx
}
