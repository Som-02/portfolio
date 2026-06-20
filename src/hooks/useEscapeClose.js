import { useEffect } from 'react'

/**
 * Calls `onClose` when Escape is pressed, while `active` is true.
 */
export default function useEscapeClose(onClose, active = true) {
  useEffect(() => {
    if (!active) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, active])
}
