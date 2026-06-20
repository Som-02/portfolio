import { motion } from 'framer-motion'
import { HiOutlineAcademicCap } from 'react-icons/hi'
import { education } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'
import GlowCard from '../ui/GlowCard'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section-inner">
        <SectionHeading eyebrow="Education" title="Academic foundation" />

        <div className="relative mx-auto max-w-2xl">
          <div className="absolute left-[19px] top-4 h-[calc(100%-2rem)] w-px bg-white/10" />

          <div className="space-y-6">
            {education.map((edu, i) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex gap-5"
              >
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full glass-strong">
                  <HiOutlineAcademicCap className="text-neon-cyan" size={18} />
                </div>

                <GlowCard glowColor="51,230,204" className="flex-1 p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">
                      {edu.institution}
                    </h3>
                    <span className="font-mono text-xs text-ink-faint">{edu.years}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink-dim">{edu.degree}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-ink-faint">
                    <span>{edu.location}</span>
                    <span className="h-1 w-1 rounded-full bg-ink-faint" />
                    <span className="font-mono text-neon-cyan">{edu.score}</span>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
