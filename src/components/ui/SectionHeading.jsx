import { motion } from 'framer-motion'
import { fadeUp } from '../../lib/motionVariants'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className={`mb-14 ${align === 'center' ? 'text-center mx-auto max-w-2xl' : ''} ${className}`}
    >
      {eyebrow && (
        <motion.p custom={0} variants={fadeUp} className="eyebrow mb-3">
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        custom={1}
        variants={fadeUp}
        className="text-3xl sm:text-4xl md:text-5xl font-semibold text-ink"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p custom={2} variants={fadeUp} className="mt-4 text-ink-dim text-base sm:text-lg leading-relaxed">
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
