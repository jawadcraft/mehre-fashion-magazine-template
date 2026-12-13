import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { Check } from 'lucide-react'
import { useUIStore } from '../../store/useLibraryStore'

export const Toast = () => {
  const toast = useUIStore((state) => state.toast)
  const clearToast = useUIStore((state) => state.clearToast)

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(clearToast, 3600)
    return () => window.clearTimeout(timer)
  }, [toast, clearToast])

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          className="toast"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <span className="toast__icon" aria-hidden="true">
            <Check size={13} strokeWidth={2} />
          </span>
          {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
