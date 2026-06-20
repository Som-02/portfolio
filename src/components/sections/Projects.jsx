import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa'
import { projects } from '../../data/portfolioData'
import useEscapeClose from '../../hooks/useEscapeClose'
import SectionHeading from '../ui/SectionHeading'
import ProjectPreview from './ProjectPreview'
import ArchitectureDiagram from './ArchitectureDiagram'

const ACCENT_RGB = {
  blue: '77,138,255',
  purple: '163,92,255',
  cyan: '51,230,204',
  pink: '255,92,179',
}

const ENTER = { scale: 0.92, y: 80, opacity: 0 }
const ACTIVE = { scale: 1, y: 0, opacity: 1 }
const GONE = { scale: 1, y: 0, opacity: 0 }

function useCardMotion(scrollYProgress, index, total) {
  const segStart = index / total
  const segEnd = (index + 1) / total
  const prevEnd = index === 0 ? 0 : (index - 0.05) / total

  // Each card fades in starting from where the previous card just disappeared
  const fadeInStart = index === 0 ? 0 : prevEnd
  const fadeInEnd = index === 0 ? 0 : segStart + 0.3 * (1 / total)

  // Hold fully visible, then snap out sharply
  const fadeOutStart = segEnd - 0.02 * (1 / total)
  const fadeOutEnd = segEnd

  const inputRange = index === 0
    ? [0, fadeOutStart, fadeOutEnd]
    : [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd]

  const opacityValues = index === 0
    ? [1, 1, 0]
    : [0, 1, 1, 0]

  const scale = useTransform(
    scrollYProgress,
    index === 0 ? [0, fadeOutEnd] : [fadeInStart, fadeInEnd],
    index === 0 ? [1, 1] : [0.92, 1]
  )
  const y = useTransform(
    scrollYProgress,
    index === 0 ? [0, fadeOutEnd] : [fadeInStart, fadeInEnd],
    index === 0 ? [0, 0] : [60, 0]
  )
  const opacity = useTransform(scrollYProgress, inputRange, opacityValues)
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? 'auto' : 'none'))

  return { scale, y, opacity, pointerEvents }
}

function ProjectCard({ project, motionProps, onOpen, zIndex }) {
  const accentRgb = ACCENT_RGB[project.accent]

  return (
    <motion.div
      style={{
        scale: motionProps.scale,
        y: motionProps.y,
        opacity: motionProps.opacity,
        filter: motionProps.filter,
        pointerEvents: motionProps.pointerEvents,
        zIndex,
      }}
      className="absolute inset-0 flex items-center justify-center px-4"
    >
      <motion.div
        layoutId={`project-card-${project.id}`}
        onClick={() => onOpen(project.id)}
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 250, damping: 22 }}
        data-cursor="open"
        className="group relative grid w-full max-w-4xl cursor-pointer overflow-hidden rounded-3xl bg-surface shadow-glow-soft md:grid-cols-2"
        style={{ boxShadow: `0 0 0 1px rgba(${accentRgb},0.15), 0 20px 60px rgba(0,0,0,0.5)` }}
      >
        <div className="relative h-56 md:h-full">
          <ProjectPreview architecture={project.architecture} accent={project.accent} title={project.title} />
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ boxShadow: `inset 0 0 80px rgba(${accentRgb},0.25)` }}
          />
        </div>

        <div className="flex flex-col p-7 sm:p-9">
          <p className="eyebrow mb-2" style={{ color: `rgb(${accentRgb})` }}>
            {project.tagline}
          </p>
          <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-dim sm:text-[15px]">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.slice(0, 5).map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-ink-dim">
                {t}
              </span>
            ))}
            {project.tech.length > 5 && (
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-ink-faint">
                +{project.tech.length - 5}
              </span>
            )}
          </div>

          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              data-cursor="github"
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-ink-dim transition hover:text-ink"
            >
              <FaGithub /> Code
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                data-cursor="demo"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white"
                style={{ background: `rgb(${accentRgb})` }}
              >
                <FaExternalLinkAlt size={11} /> Live Demo
              </a>
            )}
            <span className="ml-auto self-center font-mono text-[11px] text-ink-faint">
              {String(project.indexLabel).padStart(2, '0')} / {String(project.total).padStart(2, '0')}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function StackedProjectCard({ project, index, total, scrollYProgress, onOpen }) {
  const motionProps = useCardMotion(scrollYProgress, index, total)
  return (
    <ProjectCard
      project={{ ...project, indexLabel: index + 1, total }}
      motionProps={motionProps}
      onOpen={onOpen}
      zIndex={index + 1}
    />
  )
}

function ProgressDot({ scrollYProgress, index, total }) {
  const opacity = useTransform(
    scrollYProgress,
    [index / total, (index + 0.5) / total, (index + 1) / total],
    [0.3, 1, 0.3]
  )
  return <motion.span style={{ opacity }} className="h-1.5 w-6 rounded-full bg-white" />
}

function ProjectModal({ project, onClose }) {
  useEscapeClose(onClose)
  useEffect(() => {
  document.body.style.overflow = 'hidden'
  return () => { document.body.style.overflow = '' }
}, [])
  const accentRgb = ACCENT_RGB[project.accent]

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center px-4 pt-20 pb-8 sm:px-8 sm:pt-24 sm:pb-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        layoutId={`project-card-${project.id}`}
        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
        className="relative z-10 max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-3xl glass-strong shadow-glow-purple"
      >
        <button
          onClick={onClose}
          data-cursor="close"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full glass text-ink-dim transition hover:text-ink"
          aria-label="Close project details"
        >
          <FaTimes />
        </button>

        <div className="h-56 sm:h-72">
          <ProjectPreview architecture={project.architecture} accent={project.accent} title={project.title} />
        </div>

        <div className="p-7 sm:p-10">
          <p className="eyebrow mb-2" style={{ color: `rgb(${accentRgb})` }}>
            {project.tagline}
          </p>
          <h3 className="font-display text-3xl font-semibold text-ink sm:text-4xl">{project.title}</h3>
          <p className="mt-4 text-base leading-relaxed text-ink-dim">{project.description}</p>

          <div className="mt-7">
            <p className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-ink-faint">
              Features
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-ink-dim">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: `rgb(${accentRgb})` }}
                  />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <p className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-ink-faint">
              Architecture
            </p>
            <div className="rounded-2xl glass p-4">
              <ArchitectureDiagram type={project.architecture} />
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-ink-faint">
              Challenges Solved
            </p>
            <ul className="space-y-2">
              {project.challenges.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm text-ink-dim">
                  <span className="mt-1 font-mono text-xs text-ink-faint">→</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-ink-dim">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="github"
              className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium text-ink transition hover:shadow-glow-soft"
            >
              <FaGithub /> View Code
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                data-cursor="demo"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white"
                style={{ background: `rgb(${accentRgb})` }}
              >
                <FaExternalLinkAlt size={12} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const containerRef = useRef(null)
  const [selectedId, setSelectedId] = useState(null)
  const total = projects.length

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const selectedProject = projects.find((p) => p.id === selectedId)

  return (
    <section id="projects" className="relative">
      <div className="section-inner px-6 pt-0 sm:px-10 md:px-16">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects, end to end"
          description="Scroll to move through each build — from concept to deployed, working software."
        />
      </div>

      {/* Sticky scroll-driven stack */}
      <div ref={containerRef} style={{ height: `${total * 100}vh` }} className="relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {projects.map((project, i) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              index={i}
              total={total}
              scrollYProgress={scrollYProgress}
              onOpen={setSelectedId}
            />
          ))}

          {/* Progress dots */}
          <div className="absolute bottom-8 left-1/2 z-40 flex -translate-x-1/2 gap-2">
            {projects.map((p, i) => (
              <ProgressDot key={p.id} scrollYProgress={scrollYProgress} index={i} total={total} />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedId(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
