import { useEffect, useRef } from 'react'

export const useBodyLock = (locked: boolean) => {
  useEffect(() => {
    if (!locked) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [locked])
}

export const useFocusTrap = <T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  active: boolean,
  onClose?: () => void,
) => {  const restoreFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!active) return
    restoreFocus.current = document.activeElement as HTMLElement | null
    const container = ref.current
    if (!container) return

    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  const focusFirst = () => {
    const preferred = container.querySelector<HTMLElement>('[data-autofocus]')
    if (preferred) {
      preferred.focus()
      return
    }
    const nodes = container.querySelectorAll<HTMLElement>(focusableSelector)
    nodes[0]?.focus()
  }
    const timer = window.setTimeout(focusFirst, 50)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose?.()
        return
      }
      if (event.key !== 'Tab') return
      const nodes = Array.from(container.querySelectorAll<HTMLElement>(focusableSelector)).filter(
        (node) => node.offsetParent !== null,
      )
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKeyDown)
      restoreFocus.current?.focus?.()
    }
  }, [active, onClose, ref])
}
