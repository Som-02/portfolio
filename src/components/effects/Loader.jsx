import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let raf
    const start = performance.now()
    const duration = 1800 // ms

    const tick = (now) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      if (pct < 100) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setDone(true), 350)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <svg width="88" height="88" viewBox="0 0 88 88" fill="none" className="mb-6">
              <defs>
                <linearGradient id="loaderGrad" x1="0" y1="0" x2="88" y2="88">
                  <stop offset="0%" stopColor="#4D8AFF" />
                  <stop offset="50%" stopColor="#A35CFF" />
                  <stop offset="100%" stopColor="#33E6CC" />
                </linearGradient>
              </defs>
              <motion.rect
                x="2"
                y="2"
                width="84"
                height="84"
                rx="20"
                stroke="url(#loaderGrad)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="336"
                initial={{ strokeDashoffset: 336 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
              <motion.text
                x="44"
                y="56"
                textAnchor="middle"
                fontFamily="'Space Grotesk', sans-serif"
                fontWeight="700"
                fontSize="32"
                fill="url(#loaderGrad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                SP
              </motion.text>
            </svg>

            <p className="font-mono text-xs tracking-[0.35em] uppercase text-ink-dim mb-5">
              Initializing Portfolio
            </p>

            <div className="relative h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan shadow-glow-purple"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
            <p className="mt-3 font-mono text-[11px] text-ink-faint">{progress}%</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
