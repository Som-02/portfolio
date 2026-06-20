import { Link as ScrollLink } from 'react-scroll'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiOutlineArrowUp } from 'react-icons/hi'
import { profile, navLinks } from '../../data/portfolioData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/8 px-6 py-12 sm:px-10 md:px-16">
      <div className="section-inner flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">
            <span className="text-gradient">SP</span>
            <span className="text-ink"> / {profile.name}</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-ink-faint">
            Full Stack Developer (MERN) building production-grade AI agent systems.
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="github"
              className="flex h-9 w-9 items-center justify-center rounded-full glass text-ink-dim transition hover:text-ink"
              aria-label="GitHub"
            >
              <FaGithub size={15} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="linkedin"
              className="flex h-9 w-9 items-center justify-center rounded-full glass text-ink-dim transition hover:text-ink"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={15} />
            </a>
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.id}
              to={link.id}
              smooth
              duration={600}
              offset={-80}
              className="cursor-pointer text-sm text-ink-faint transition hover:text-ink"
            >
              {link.label}
            </ScrollLink>
          ))}
        </nav>

        <ScrollLink to="home" smooth duration={600} data-cursor="top">
          <button
            className="flex h-11 w-11 items-center justify-center rounded-full glass text-ink-dim transition hover:text-neon-cyan hover:shadow-glow-cyan"
            aria-label="Back to top"
          >
            <HiOutlineArrowUp size={18} />
          </button>
        </ScrollLink>
      </div>

      <p className="section-inner mt-10 border-t border-white/5 pt-6 font-mono text-[11px] text-ink-faint">
        © {year} {profile.name}. Built with React, Tailwind CSS, Framer Motion & GSAP.
      </p>
    </footer>
  )
}
