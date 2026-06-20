import { useState } from 'react'
import { motion } from 'framer-motion'

let rippleId = 0

/**
 * Premium animated button.
 * variant: 'primary' (gradient fill + glow) | 'ghost' (animated gradient border)
 * Renders as <a> when `href` is provided, otherwise <button>.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  type = 'button',
  className = '',
  target,
  icon: Icon,
  ...props
}) {
  const [ripples, setRipples] = useState([])

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const id = rippleId++
    const ripple = {
      id,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      size: Math.max(rect.width, rect.height) * 2,
    }
    setRipples((prev) => [...prev, ripple])
    onClick?.(e)
  }

  const removeRipple = (id) => {
    setRipples((prev) => prev.filter((r) => r.id !== id))
  }

  const base =
    'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium font-display tracking-wide transition-colors duration-300 select-none'

  const variants = {
    primary:
      'text-white bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan bg-[length:200%_auto] shadow-glow-purple hover:shadow-glow-cyan',
    ghost: 'text-ink glass gradient-border hover:text-white',
  }

  const Component = href ? motion.a : motion.button

  return (
    <Component
      href={href}
      target={target}
      type={href ? undefined : type}
      onClick={handleClick}
      whileHover={{ scale: 1.045, backgroundPosition: variant === 'primary' ? '100% center' : undefined }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon className="text-base" aria-hidden />}
      <span className="relative z-10">{children}</span>

      {ripples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ opacity: 0.45, scale: 0 }}
          animate={{ opacity: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          onAnimationComplete={() => removeRipple(r.id)}
          className="pointer-events-none absolute rounded-full bg-white/40"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            marginLeft: -r.size / 2,
            marginTop: -r.size / 2,
          }}
        />
      ))}
    </Component>
  )
}
