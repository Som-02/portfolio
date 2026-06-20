import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { scroller } from 'react-scroll'
import { terminalCommands, profile, projects } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'

const PROMPT = 'somnath@portfolio'

function buildBootLines() {
  return [
    `Welcome to ${profile.name}'s terminal. Type "help" to see available commands.`,
  ]
}

export default function Terminal() {
  const [history, setHistory] = useState([])
  const [input, setInput] = useState('')
  const [booted, setBooted] = useState(false)
  const inputRef = useRef(null)
  const containerRef = useRef(null)

  // Boot sequence — typed once on first view
  useEffect(() => {
    if (booted) return
    const lines = buildBootLines()
    let i = 0
    const interval = setInterval(() => {
      setHistory((prev) => [...prev, { type: 'output', lines: [lines[i]] }])
      i += 1
      if (i >= lines.length) {
        clearInterval(interval)
        setBooted(true)
      }
    }, 350)
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [history])

  const runCommand = (raw) => {
    const trimmed = raw.trim()
    if (!trimmed) return

    const entry = { type: 'command', value: trimmed }
    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/)

    let outputLines

    if (cmd === 'clear') {
      setHistory([])
      return
    } else if (cmd === 'help') {
      outputLines = terminalCommands.help
    } else if (cmd === 'whoami') {
      outputLines = terminalCommands.whoami
    } else if (cmd === 'skills') {
      outputLines = terminalCommands.skills
    } else if (cmd === 'projects') {
      outputLines = terminalCommands.projects
    } else if (cmd === 'education') {
      outputLines = terminalCommands.education
    } else if (cmd === 'contact') {
      outputLines = terminalCommands.contact
    } else if (cmd === 'open' && args[0]) {
      const idx = parseInt(args[0], 10) - 1
      const project = projects[idx]
      if (project) {
        outputLines = [`Opening "${project.title}"…`]
        setTimeout(() => {
          scroller.scrollTo('projects', { duration: 700, smooth: true, offset: -60 })
        }, 300)
      } else {
        outputLines = [`No project found at index ${args[0]}. Try "projects" to list them.`]
      }
    } else {
      outputLines = [`command not found: ${cmd} — type "help" for a list of commands`]
    }

    setHistory((prev) => [...prev, entry, { type: 'output', lines: outputLines }])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    runCommand(input)
    setInput('')
  }

  return (
    <section id="terminal" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Terminal"
          title="Or just ask the terminal"
          description='Try "whoami", "skills", "projects", "education", or "contact".'
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          onClick={() => inputRef.current?.focus()}
          className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl glass-strong shadow-glow-soft"
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-black/30 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
            <span className="h-3 w-3 rounded-full bg-[#28C840]" />
            <span className="ml-3 font-mono text-xs text-ink-faint">portfolio — zsh</span>
          </div>

          {/* Body */}
          <div
            ref={containerRef}
            className="h-80 overflow-y-auto px-5 py-4 font-mono text-[13px] leading-relaxed sm:text-sm"
          >
            {history.map((entry, i) => (
              <div key={i} className="mb-1">
                {entry.type === 'command' ? (
                  <p>
                    <span className="text-neon-cyan">{PROMPT}</span>
                    <span className="text-ink-faint"> ~ % </span>
                    <span className="text-ink">{entry.value}</span>
                  </p>
                ) : (
                  entry.lines.map((line, j) => (
                    <p key={j} className="whitespace-pre-wrap text-ink-dim">
                      {line}
                    </p>
                  ))
                )}
              </div>
            ))}

            <form onSubmit={handleSubmit} className="flex items-center">
              <span className="text-neon-cyan">{PROMPT}</span>
              <span className="text-ink-faint">&nbsp;~ %&nbsp;</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent text-ink caret-neon-cyan focus:outline-none"
                autoComplete="off"
                spellCheck={false}
                aria-label="Terminal command input"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
