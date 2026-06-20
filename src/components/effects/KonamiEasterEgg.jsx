import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGamepad } from 'react-icons/fa'

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

export default function KonamiEasterEgg() {
  const [, setBuffer] = useState([])
  const [toast, setToast] = useState(null)

  const triggerNeonMode = () => {
    const html = document.documentElement
    const isOn = html.classList.toggle('neon-mode')
    setToast(
      isOn
        ? 'Konami code accepted — secret neon mode engaged. Welcome to the upside down, Player One.'
        : 'Neon mode deactivated. Back to business.'
    )
    setTimeout(() => setToast(null), 4200)
  }

  useEffect(() => {
    const handleKey = (e) => {
      if (!e.key) return
  setBuffer((prev) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
    const next = [...prev, key].slice(-KONAMI.length)
    if (next.length === KONAMI.length && next.join(',') === KONAMI.join(',')) {
      triggerNeonMode()
      return []
    }
    return next
  })
}
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 40, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 40, x: '-50%' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-1/2 z-[110] flex max-w-sm items-center gap-3 rounded-full glass-strong px-5 py-3 text-sm text-ink shadow-glow-purple"
        >
          <FaGamepad className="text-neon-cyan shrink-0" />
          <span>{toast}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
