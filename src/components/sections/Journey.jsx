import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { journey } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'

export default function Journey() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.4'],
  })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="journey" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Journey"
          title="How I got here"
          description="A timeline of milestones — coursework, hackathons, and the projects that shipped along the way."
        />

        <div ref={containerRef} className="relative">
          {/* Track */}
          <div className="absolute left-[7px] top-0 h-full w-px bg-white/10 sm:left-[9px]" />
          {/* Animated progress */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[7px] top-0 w-px bg-gradient-to-b from-neon-blue via-neon-purple to-neon-cyan sm:left-[9px]"
          />

          <div className="space-y-10">
            {journey.map((entry, i) => (
              <motion.div
                key={`${entry.title}-${i}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.55, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-8 sm:pl-10"
              >
                <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-neon-cyan bg-base shadow-glow-cyan sm:h-4 sm:w-4" />
                <div className="group rounded-2xl glass p-5 transition-all duration-300 hover:shadow-glow-purple sm:p-6">
                  <div className="mb-1 flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-xs text-neon-cyan">{entry.year}</span>
                    <span className="text-ink-faint">·</span>
                    <span className="text-xs text-ink-faint">{entry.org}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-dim">{entry.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
