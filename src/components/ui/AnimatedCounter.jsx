import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'

export default function AnimatedCounter({ value, suffix = '', duration = 1.4 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { duration, bounce: 0 })
  const displayRef = useRef(null)

  useEffect(() => {
    if (isInView) motionVal.set(value)
  }, [isInView, value, motionVal])

  useEffect(() => {
    const unsub = spring.on('change', (latest) => {
      if (displayRef.current) {
        displayRef.current.textContent = Math.round(latest).toString()
      }
    })
    return unsub
  }, [spring])

  return (
    <motion.span ref={ref} className="tabular-nums">
      <span ref={displayRef}>0</span>
      {suffix}
    </motion.span>
  )
}
