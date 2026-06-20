import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineBadgeCheck, HiOutlineX } from 'react-icons/hi'
import { certifications } from '../../data/portfolioData'
import useEscapeClose from '../../hooks/useEscapeClose'
import SectionHeading from '../ui/SectionHeading'
import GlowCard from '../ui/GlowCard'

export default function Certifications() {
  const [activeIndex, setActiveIndex] = useState(null)
  const active = activeIndex !== null ? certifications[activeIndex] : null
  useEscapeClose(() => setActiveIndex(null), activeIndex !== null)
  useEffect(() => {
  if (activeIndex !== null) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
  return () => { document.body.style.overflow = '' }
}, [activeIndex])
  return (
    <section id="certifications" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Certifications"
          title="Continuous learning, on record"
          description="Click any card for the full detail."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlowCard
                glowColor={['77,138,255', '163,92,255', '51,230,204', '255,92,179'][i % 4]}
                className="cursor-pointer p-6"
                onClick={() => setActiveIndex(i)}
                data-cursor="view"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20">
                    <HiOutlineBadgeCheck className="text-neon-cyan" size={22} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold leading-snug text-ink">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-ink-faint">{cert.issuer}</p>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
              onClick={() => setActiveIndex(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl glass-strong p-8 shadow-glow-purple"
            >
              <button
                onClick={() => setActiveIndex(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full glass text-ink-dim transition hover:text-ink"
                aria-label="Close certificate details"
              >
                <HiOutlineX />
              </button>

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-blue/25 to-neon-purple/25">
                <HiOutlineBadgeCheck className="text-neon-cyan" size={28} />
              </div>

              <p className="eyebrow mb-2">{active.issuer}</p>
              <h3 className="font-display text-2xl font-semibold text-ink">{active.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-dim">{active.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
