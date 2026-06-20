import { motion } from 'framer-motion'
import { HiOutlineSparkles } from 'react-icons/hi'
import SectionHeading from '../ui/SectionHeading'
import GlowCard from '../ui/GlowCard'
import AnimatedCounter from '../ui/AnimatedCounter'
import { stats, aboutHighlights, profile } from '../../data/portfolioData'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="About"
          title="Building is the whole point"
          description="A snapshot of how I think about software, and what I've been doing about it."
        />

        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Bio + avatar mark */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlowCard glowColor="163,92,255" className="p-8 sm:p-10">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple text-white">
                  <HiOutlineSparkles size={20} />
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-ink">{profile.name}</p>
                  <p className="text-xs text-ink-faint">{profile.location}</p>
                </div>
              </div>
              <p className="text-base leading-relaxed text-ink-dim sm:text-[17px]">
                {profile.longSummary}
              </p>
            </GlowCard>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="rounded-2xl glass px-4 py-5 text-center"
                >
                  <p className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wide text-ink-faint">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Floating highlight cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {aboutHighlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="animate-float"
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                <GlowCard
                  glowColor={['77,138,255', '163,92,255', '51,230,204', '255,92,179'][i % 4]}
                  className="h-full p-6"
                  tilt={false}
                >
                  <p className="font-display text-base font-semibold text-ink">{h.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-dim">{h.detail}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
