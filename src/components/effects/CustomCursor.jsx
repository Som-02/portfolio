import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const INTERACTIVE_SELECTOR = 'a, button, input, textarea, [role="button"], [data-cursor]'

export default function CustomCursor() {
  const [enabled] = useState(() => window.matchMedia('(pointer: fine)').matches)
  const [hoverLabel, setHoverLabel] = useState(null)
  const [isDown, setIsDown] = useState(false)

  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)
  const ringX = useSpring(dotX, { stiffness: 280, damping: 26, mass: 0.4 })
  const ringY = useSpring(dotY, { stiffness: 280, damping: 26, mass: 0.4 })
  const glowX = useSpring(dotX, { stiffness: 80, damping: 18, mass: 0.7 })
  const glowY = useSpring(dotY, { stiffness: 80, damping: 18, mass: 0.7 })

  useEffect(() => {
    if (!enabled) return

    document.documentElement.classList.add('has-cursor')

    const handleMove = (e) => {
      dotX.set(e.clientX)
      dotY.set(e.clientY)

      const target = e.target.closest(INTERACTIVE_SELECTOR)
      setHoverLabel(target ? target.getAttribute('data-cursor') || 'interactive' : null)
    }

    const handleDown = () => setIsDown(true)
    const handleUp = () => setIsDown(false)
    const handleLeaveWindow = () => {
      dotX.set(-100)
      dotY.set(-100)
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)
    window.addEventListener('mouseout', handleLeaveWindow)

    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
      window.removeEventListener('mouseout', handleLeaveWindow)
    }
  }, [dotX, dotY, enabled])

  if (!enabled) return null

  const isHover = Boolean(hoverLabel)
  const showLabel = hoverLabel && hoverLabel !== 'interactive'

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] mix-blend-difference" aria-hidden>
      {/* Outer glow */}
      <motion.div
        className="absolute rounded-full bg-neon-purple/25 blur-2xl"
        style={{
          left: glowX,
          top: glowY,
          width: 90,
          height: 90,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
      {/* Ring */}
      <motion.div
        className="absolute rounded-full border border-white/70"
        animate={{
          width: isHover ? 56 : 32,
          height: isHover ? 56 : 32,
          scale: isDown ? 0.85 : 1,
          opacity: isHover ? 1 : 0.6,
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        style={{
          left: ringX,
          top: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        {showLabel && (
          <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono uppercase tracking-widest text-white">
            {hoverLabel}
          </span>
        )}
      </motion.div>
      {/* Center dot */}
      <motion.div
        className="absolute rounded-full bg-white"
        animate={{
          width: isHover ? 4 : 6,
          height: isHover ? 4 : 6,
        }}
        style={{
          left: dotX,
          top: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </div>
  )
}
