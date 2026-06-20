import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineDownload } from 'react-icons/hi'
import { profile } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          description="Open to SDE internships, full-stack roles, and early-stage teams solving real problems."
        />

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Direct info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {[
              { Icon: HiOutlineMail, label: profile.email, href: `mailto:${profile.email}` },
              { Icon: HiOutlinePhone, label: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, '')}` },
              { Icon: HiOutlineLocationMarker, label: profile.location, href: undefined },
            ].map(({ Icon, label, href }) => {
              const content = (
                <div className="flex items-center gap-4 rounded-2xl glass p-5 transition-colors hover:bg-white/[0.05]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-neon-blue/25 to-neon-purple/25">
                    <Icon className="text-neon-cyan" size={18} />
                  </div>
                  <span className="text-sm text-ink-dim">{label}</span>
                </div>
              )
              return href ? (
                <a key={label} href={href} data-cursor="contact" className="block">{content}</a>
              ) : (
                <div key={label}>{content}</div>
              )
            })}

            <div className="flex gap-3 pt-2">
              <a href={profile.github} target="_blank" rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full glass text-ink-dim transition hover:text-neon-cyan hover:shadow-glow-cyan"
                aria-label="GitHub">
                <FaGithub size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full glass text-ink-dim transition hover:text-neon-blue hover:shadow-glow-blue"
                aria-label="LinkedIn">
                <FaLinkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Right panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 rounded-3xl glass-strong p-7 sm:p-9"
          >
            {/* Availability status */}
            <div className="rounded-2xl bg-neon-cyan/10 border border-neon-cyan/20 px-5 py-4 flex items-start gap-4">
              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-neon-cyan animate-pulse-soft" />
              <div>
                <p className="font-display text-base font-semibold text-ink">Available for work</p>
                <p className="mt-1 text-sm text-ink-dim">Open to SDE internships and entry-level full-stack roles — remote or Delhi NCR.</p>
                <p className="mt-2 font-mono text-xs text-ink-faint">Can join immediately</p>
              </div>
            </div>

            {/* Reach out cards */}
            <div className="grid gap-3 sm:grid-cols-2">
              <a href={`mailto:${profile.email}`}
                className="group flex items-center gap-4 rounded-2xl glass px-5 py-4 transition-all duration-300 hover:border-neon-blue/40 hover:shadow-glow-blue">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neon-blue/15 group-hover:bg-neon-blue/25 transition">
                  <HiOutlineMail className="text-neon-blue" size={20} />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-ink">Email me</p>
                  <p className="text-xs text-ink-faint truncate">{profile.email}</p>
                </div>
              </a>

              <a href={profile.linkedin} target="_blank" rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl glass px-5 py-4 transition-all duration-300 hover:border-neon-blue/40 hover:shadow-glow-blue">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neon-blue/15 group-hover:bg-neon-blue/25 transition">
                  <FaLinkedin className="text-neon-blue" size={18} />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-ink">LinkedIn</p>
                  <p className="text-xs text-ink-faint">somnathpal02</p>
                </div>
              </a>

              <a href={profile.github} target="_blank" rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl glass px-5 py-4 transition-all duration-300 hover:border-neon-purple/40 hover:shadow-glow-purple">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neon-purple/15 group-hover:bg-neon-purple/25 transition">
                  <FaGithub className="text-neon-purple" size={18} />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-ink">GitHub</p>
                  <p className="text-xs text-ink-faint">Som-02</p>
                </div>
              </a>

              <a href={profile.resumeFile} target="_blank" rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl glass px-5 py-4 transition-all duration-300 hover:border-neon-cyan/40 hover:shadow-glow-cyan">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neon-cyan/15 group-hover:bg-neon-cyan/25 transition">
                  <HiOutlineDownload className="text-neon-cyan" size={20} />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-ink">Resume</p>
                  <p className="text-xs text-ink-faint">Download PDF</p>
                </div>
              </a>
            </div>

            <p className="text-center font-mono text-xs text-ink-faint pt-2">
              I typically respond within 24 hours ·{' '}
              <a href={`mailto:${profile.email}`} className="text-neon-cyan hover:underline">
                02iamsomnath@gmail.com
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}