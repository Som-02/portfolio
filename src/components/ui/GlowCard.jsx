import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * A glass-surface card that tracks the pointer to render a soft
 * radial glow under the cursor, plus a subtle 3D tilt on hover.
 *
 * glowColor: an "r,g,b" string, e.g. "77,138,255"
 */
export default function GlowCard({
  children,
  className = '',
  glowColor = '77,138,255',
  tilt = true,
  ...props
}) {
  const ref = useRef(null)

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 18 })
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 18 })

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ref.current.style.setProperty('--x', `${x}px`)
    ref.current.style.setProperty('--y', `${y}px`)

    if (tilt) {
      const px = x / rect.width
      const py = y / rect.height
      rawRotateY.set((px - 0.5) * 6)
      rawRotateX.set((0.5 - py) * 6)
    }
  }

  const handleMouseLeave = () => {
    if (tilt) {
      rawRotateX.set(0)
      rawRotateY.set(0)
    }
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tilt ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
      className={`group relative overflow-hidden rounded-2xl glass ${className}`}
      {...props}
    >
      {/* Cursor-reactive glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), rgba(${glowColor},0.18), transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}
