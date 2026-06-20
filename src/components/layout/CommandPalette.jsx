import { useEffect, useMemo, useRef, useState } from 'react'
import { scroller } from 'react-scroll'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiOutlineHome,
  HiOutlineUser,
  HiOutlineSparkles,
  HiOutlineFolder,
  HiOutlineClock,
  HiOutlineAcademicCap,
  HiOutlineBadgeCheck,
  HiOutlineTerminal,
  HiOutlineMail,
  HiOutlineDownload,
  HiOutlineExternalLink,
} from 'react-icons/hi'
import { FiCommand } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../../data/portfolioData'

const SECTION_ICONS = {
  home: HiOutlineHome,
  about: HiOutlineUser,
  skills: HiOutlineSparkles,
  projects: HiOutlineFolder,
  journey: HiOutlineClock,
  education: HiOutlineAcademicCap,
  certifications: HiOutlineBadgeCheck,
  terminal: HiOutlineTerminal,
  contact: HiOutlineMail,
}

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)

  const goTo = (id) => {
    scroller.scrollTo(id, { duration: 600, smooth: true, offset: -80 })
    onClose()
  }

  const commands = useMemo(
    () => [
      { id: 'home', label: 'Go to Home', group: 'Navigate', icon: SECTION_ICONS.home, action: () => goTo('home') },
      { id: 'about', label: 'Go to About', group: 'Navigate', icon: SECTION_ICONS.about, action: () => goTo('about') },
      { id: 'skills', label: 'Go to Skills Galaxy', group: 'Navigate', icon: SECTION_ICONS.skills, action: () => goTo('skills') },
      { id: 'projects', label: 'Go to Projects', group: 'Navigate', icon: SECTION_ICONS.projects, action: () => goTo('projects') },
      { id: 'journey', label: 'Go to Journey', group: 'Navigate', icon: SECTION_ICONS.journey, action: () => goTo('journey') },
      { id: 'education', label: 'Go to Education', group: 'Navigate', icon: SECTION_ICONS.education, action: () => goTo('education') },
      { id: 'certifications', label: 'Go to Certifications', group: 'Navigate', icon: SECTION_ICONS.certifications, action: () => goTo('certifications') },
      { id: 'terminal', label: 'Go to Terminal', group: 'Navigate', icon: SECTION_ICONS.terminal, action: () => goTo('terminal') },
      { id: 'contact', label: 'Go to Contact', group: 'Navigate', icon: SECTION_ICONS.contact, action: () => goTo('contact') },
      {
        id: 'resume',
        label: 'Open Resume (PDF)',
        group: 'Actions',
        icon: HiOutlineDownload,
        action: () => {
          window.open(profile.resumeFile, '_blank')
          onClose()
        },
      },
      {
        id: 'email',
        label: `Email — ${profile.email}`,
        group: 'Actions',
        icon: HiOutlineMail,
        action: () => {
          window.location.href = `mailto:${profile.email}`
          onClose()
        },
      },
      {
        id: 'github',
        label: 'Open GitHub Profile',
        group: 'Links',
        icon: FaGithub,
        action: () => {
          window.open(profile.github, '_blank')
          onClose()
        },
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Links',
        icon: FaLinkedin,
        action: () => {
          window.open(profile.linkedin, '_blank')
          onClose()
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const filtered = useMemo(() => {
    if (!query.trim()) return commands
    const q = query.toLowerCase()
    return commands.filter((c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q))
  }, [commands, query])

  // Reset the highlighted row whenever the query (or filtered results) change.
  // Done during render — comparing against the previous query — rather than
  // in an effect, per React's guidance on adjusting state from props/derived values.
  const [prevQuery, setPrevQuery] = useState(query)
  if (query !== prevQuery) {
    setPrevQuery(query)
    setActiveIndex(0)
  }

  // Reset the search box the moment the palette opens (same render-time pattern).
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen)
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen)
    if (isOpen) setQuery('')
  }

  // Focusing the input is a real side effect (touches the DOM), so it stays in an effect.
  useEffect(() => {
    if (isOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 50)
      return () => clearTimeout(id)
    }
  }, [isOpen])

  useEffect(() => {
    const handleKey = (e) => {
      if (!isOpen) return
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => Math.max(i - 1, 0))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        filtered[activeIndex]?.action()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, filtered, activeIndex, onClose])

  let lastGroup = null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl glass-strong shadow-glow-purple"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <FiCommand className="text-neon-cyan" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, links, actions…"
                className="w-full bg-transparent font-body text-sm text-ink placeholder:text-ink-faint focus:outline-none"
              />
              <kbd className="hidden rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-ink-faint sm:block">
                esc
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-4 py-6 text-center text-sm text-ink-faint">No matches found.</p>
              )}
              {filtered.map((cmd, index) => {
                const showGroup = cmd.group !== lastGroup
                lastGroup = cmd.group
                const Icon = cmd.icon
                return (
                  <div key={cmd.id}>
                    {showGroup && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint first:pt-1">
                        {cmd.group}
                      </p>
                    )}
                    <button
                      onClick={cmd.action}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                        index === activeIndex
                          ? 'bg-white/8 text-ink'
                          : 'text-ink-dim hover:bg-white/5 hover:text-ink'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="text-base text-neon-cyan" />
                        {cmd.label}
                      </span>
                      {cmd.group !== 'Navigate' && <HiOutlineExternalLink className="text-ink-faint" />}
                    </button>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
