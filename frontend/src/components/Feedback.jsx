import { useEffect, useRef } from 'react'
import { AlertCircle, CheckCircle2, Info, Loader2, RotateCcw, X } from 'lucide-react'
import { useNotifications } from '../context/NotificationContext'
import { useTranslation } from '../hooks/useTranslation'

export function LoadingSpinner({ label }) {
  const { t } = useTranslation()
  return (
    <div className="sakhi-loading" role="status" aria-live="polite">
      <Loader2 size={22} className="sakhi-spin" aria-hidden="true" />
      <span>{label || t('common.loading')}</span>
    </div>
  )
}

export function SkeletonCards({ count = 4 }) {
  return (
    <div className="sakhi-skeleton-grid" aria-hidden="true">
      {Array.from({ length: count }).map((_, idx) => (
        <div className="sakhi-skeleton-card" key={idx} />
      ))}
    </div>
  )
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="sakhi-empty-state" role="status">
      {Icon && (
        <span className="sakhi-empty-icon" aria-hidden="true">
          <Icon size={26} />
        </span>
      )}
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action}
    </div>
  )
}

export function ErrorBanner({ message, onRetry }) {
  const { t } = useTranslation()
  return (
    <div className="sakhi-error-banner" role="alert">
      <AlertCircle size={18} aria-hidden="true" />
      <span>{message}</span>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          <RotateCcw size={14} aria-hidden="true" />
          {t('common.retry')}
        </button>
      )}
    </div>
  )
}

export function ToastViewport() {
  const { toasts, dismissToast } = useNotifications()
  const { t } = useTranslation()
  if (!toasts.length) return null

  return (
    <div className="sakhi-toast-wrap" aria-live="polite" aria-atomic="false">
      {toasts.map(toast => {
        const Icon = toast.type === 'success' ? CheckCircle2 : toast.type === 'error' ? AlertCircle : Info
        return (
          <div className={`sakhi-toast sakhi-toast--${toast.type}`} key={toast.id} role={toast.type === 'error' ? 'alert' : 'status'}>
            <Icon size={18} aria-hidden="true" />
            <span>{toast.message}</span>
            <button type="button" onClick={() => dismissToast(toast.id)} aria-label={t('common.close')}>
              <X size={15} />
            </button>
          </div>
        )
      })}
    </div>
  )
}

export function ConfirmModal() {
  const { confirmState, resolveConfirm } = useNotifications()
  const { t } = useTranslation()
  const dialogRef = useRef(null)

  useEffect(() => {
    const node = dialogRef.current
    if (!confirmState || !node) return
    node.showModal()
    return () => {
      if (node.open) node.close()
    }
  }, [confirmState])

  if (!confirmState) return null

  return (
    <dialog
      ref={dialogRef}
      className="sakhi-confirm-dialog"
      aria-labelledby="sakhi-confirm-title"
      onCancel={e => {
        e.preventDefault()
        resolveConfirm(false)
      }}
    >
      <button
        type="button"
        className="dismiss"
        aria-label={t('common.close')}
        onClick={() => resolveConfirm(false)}
      >
        <X size={18} />
      </button>
      <h2 id="sakhi-confirm-title">{confirmState.title}</h2>
      <p>{confirmState.message}</p>
      <div className="sakhi-confirm-actions">
        <button type="button" className="sakhi-btn-ghost" onClick={() => resolveConfirm(false)}>
          {confirmState.cancelLabel || t('common.cancel')}
        </button>
        <button
          type="button"
          className={confirmState.tone === 'danger' ? 'sakhi-btn-danger' : 'solid'}
          onClick={() => resolveConfirm(true)}
        >
          {confirmState.confirmLabel || t('common.confirm')}
        </button>
      </div>
    </dialog>
  )
}
