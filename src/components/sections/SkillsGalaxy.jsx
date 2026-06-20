import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skills, skillCategories } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'

const CATEGORY_COLORS = {
  Frontend: '77,138,255',
  Backend: '163,92,255',
  Database: '51,230,204',
  Cloud: '255,92,179',
  'AI / ML': '250,204,87',
}

function buildLayout() {
  const categories = skillCategories.filter((c) => c !== 'All')
  const centerX = 50
  const centerY = 50
  const hubRadius = 30

  const hubs = categories.map((cat, i) => {
    const angle = (i / categories.length) * Math.PI * 2 - Math.PI / 2
    const x = centerX + hubRadius * Math.cos(angle)
    const y = centerY + hubRadius * Math.sin(angle) * 0.8
    return { category: cat, x, y }
  })

  const nodes = []
  hubs.forEach((hub) => {
    const catSkills = skills.filter((s) => s.category === hub.category)
    const satRadius = 14
    catSkills.forEach((skill, j) => {
      const angle = (j / catSkills.length) * Math.PI * 2 + hub.category.length * 0.4
      const x = hub.x + satRadius * Math.cos(angle)
      const y = hub.y + satRadius * Math.sin(angle) * 0.85
      nodes.push({
        ...skill,
        x: Math.min(95, Math.max(5, x)),
        y: Math.min(90, Math.max(10, y)),
        hubX: hub.x,
        hubY: hub.y,
      })
    })
  })

  return { hubs, nodes }
}

export default function SkillsGalaxy() {
  const [active, setActive] = useState('All')
  const [hovered, setHovered] = useState(null)
  const { hubs, nodes } = useMemo(() => buildLayout(), [])

  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Skills Galaxy"
          title="A constellation of tools I reach for"
          description="Filter by category to trace how frontend, backend, data, cloud and AI/ML pieces connect."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {skillCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              data-cursor="filter"
              className={`rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                active === cat
                  ? 'bg-white text-base shadow-glow-cyan'
                  : 'glass text-ink-dim hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative mx-auto aspect-[16/11] w-full max-w-4xl rounded-3xl glass">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            {nodes.map((n) => {
              const isDim = active !== 'All' && n.category !== active
              const color = CATEGORY_COLORS[n.category]
              return (
                <line
                  key={`line-${n.name}`}
                  x1={n.hubX}
                  y1={n.hubY}
                  x2={n.x}
                  y2={n.y}
                  stroke={`rgba(${color},${isDim ? 0.05 : 0.4})`}
                  strokeWidth="0.3"
                  style={{ transition: 'stroke 0.4s ease' }}
                />
              )
            })}
          </svg>

          {hubs.map((hub) => {
            const isDim = active !== 'All' && hub.category !== active
            const color = CATEGORY_COLORS[hub.category]
            return (
              <div
                key={hub.category}
                style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  animate={{ opacity: isDim ? 0.2 : 1, scale: isDim ? 0.9 : 1 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center"
                >
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ background: `rgb(${color})`, boxShadow: `0 0 16px rgba(${color},0.85)` }}
                  />
                  <span className="mt-1.5 whitespace-nowrap rounded-full bg-base/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-dim">
                    {hub.category}
                  </span>
                </motion.div>
              </div>
            )
          })}

          {nodes.map((n) => {
            const isDim = active !== 'All' && n.category !== active
            const color = CATEGORY_COLORS[n.category]
            const isHovered = hovered === n.name
            return (
              <div
                key={n.name}
                style={{ left: `${n.x}%`, top: `${n.y}%`, zIndex: isHovered ? 30 : 10 }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                onMouseEnter={() => setHovered(n.name)}
                onMouseLeave={() => setHovered(null)}
                data-cursor={n.name}
              >
                <motion.div
                  animate={{
                    opacity: isDim ? 0.15 : 1,
                    scale: isDim ? 0.7 : isHovered ? 1.4 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="h-2.5 w-2.5 cursor-pointer rounded-full"
                  style={{ background: `rgb(${color})`, boxShadow: `0 0 10px rgba(${color},0.9)` }}
                />
                <AnimatePresence>
                  {isHovered && !isDim && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.9 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg glass-strong px-3 py-1.5 text-xs"
                    >
                      <span className="font-medium text-ink">{n.name}</span>
                      <span className="ml-2 font-mono text-ink-faint">{n.level}%</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <p className="mt-6 text-center font-mono text-xs text-ink-faint">
          Hover a node for proficiency · click a category to filter
        </p>
      </div>
    </section>
  )
}
