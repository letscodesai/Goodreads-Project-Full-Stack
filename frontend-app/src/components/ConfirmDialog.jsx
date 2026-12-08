import { useEffect, useRef } from 'react'

export default function ConfirmDialog({
  open,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isDestructive = true,
  isSubmitting = false,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (open) dialogRef.current?.focus()
  }, [open])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape' && open) onCancel?.()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onCancel])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="bg-surface rounded-xl shadow-xl max-w-sm w-full p-6 outline-none"
      >
        <h2 id="confirm-dialog-title" className="font-display text-xl text-ink mb-2">
          {title}
        </h2>
        {message && <p className="text-sage text-sm mb-6">{message}</p>}
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-4 py-2 rounded-md text-sm font-medium text-ink border border-ink/20 hover:bg-parchment-dark transition-colors disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            disabled={isSubmitting}
            className={`px-4 py-2 rounded-md text-sm font-medium text-surface transition-colors disabled:opacity-50 ${
              isDestructive ? 'bg-burgundy-dark hover:bg-burgundy' : 'bg-ink hover:bg-ink-light'
            }`}
          >
            {isSubmitting ? 'Please wait…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
