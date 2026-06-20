import { useEffect, useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
import { FiCommand } from 'react-icons/fi'
import { navLinks, profile } from '../../data/portfolioData'
import useActiveSection from '../../hooks/useActiveSection'

const sectionIds = navLinks.map((l) => l.id)

export default function Navbar({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="section-inner flex items-center justify-between px-6 sm:px-10 md:px-16">
        <div
          className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 ${
            scrolled ? 'glass-strong shadow-glow-soft' : ''
          }`}
        >
          {/* Logo */}
          <ScrollLink
            to="home"
            smooth
            duration={600}
            offset={-80}
            className="cursor-pointer font-display text-lg font-semibold tracking-tight"
            data-cursor="home"
          >
            <span className="text-gradient">SP</span>
            <span className="hidden text-ink sm:inline"> / {profile.name}</span>
          </ScrollLink>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <ScrollLink
                key={link.id}
                to={link.id}
                smooth
                duration={600}
                offset={-80}
                spy
                className="relative cursor-pointer px-3 py-2 text-sm font-medium text-ink-dim transition-colors hover:text-ink"
                data-cursor={link.label}
              >
                {activeId === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/8 ring-1 ring-white/10"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 ${activeId === link.id ? 'text-ink' : ''}`}>
                  {link.label}
                </span>
              </ScrollLink>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenPalette}
              data-cursor="search"
              className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-ink-dim transition hover:border-neon-cyan/50 hover:text-ink sm:flex"
              aria-label="Open command palette"
            >
              <FiCommand />
              <span className="font-mono">K</span>
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-ink lg:hidden"
              aria-label="Toggle menu"
              data-cursor="menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <HiOutlineX size={20} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <HiOutlineMenu size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden px-6 sm:px-10 md:px-16 lg:hidden"
          >
            <div className="mt-3 grid gap-1 rounded-2xl glass-strong p-3">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <ScrollLink
                    to={link.id}
                    smooth
                    duration={600}
                    offset={-70}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                      activeId === link.id
                        ? 'bg-white/8 text-ink'
                        : 'text-ink-dim hover:bg-white/5 hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </ScrollLink>
                </motion.div>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false)
                  onOpenPalette()
                }}
                className="mt-1 flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-ink-dim hover:bg-white/5 hover:text-ink"
              >
                <span>Command palette</span>
                <span className="font-mono text-xs">Ctrl K</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
