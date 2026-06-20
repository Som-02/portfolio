import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import { HiOutlineArrowDown, HiOutlineDownload, HiOutlineMail } from 'react-icons/hi'
import { profile } from '../../data/portfolioData'
import Typewriter from '../ui/Typewriter'
import MagneticButton from '../ui/MagneticButton'
import AvatarEmblem from './AvatarEmblem'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 pt-28 sm:px-10 md:px-16"
    >
      <div className="section-inner grid w-full items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.p variants={item} className="eyebrow mb-5 justify-center lg:justify-start inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan animate-pulse-soft" />
            Open to SDE Internships & Full-Stack Roles
          </motion.p>

          <motion.h1
            variants={item}
            className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Hey, I&apos;m{' '}
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-5 h-9 text-lg font-medium text-ink-dim sm:text-xl md:text-2xl"
          >
            <Typewriter words={profile.roles} />
          </motion.div>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-dim sm:text-lg lg:mx-0"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <ScrollLink to="projects" smooth duration={600} offset={-80}>
              <MagneticButton variant="primary">View Projects</MagneticButton>
            </ScrollLink>
            <MagneticButton
              variant="ghost"
              href={profile.resumeFile}
              target="_blank"
              icon={HiOutlineDownload}
            >
              Resume
            </MagneticButton>
            <ScrollLink to="contact" smooth duration={600} offset={-80}>
              <MagneticButton variant="ghost" icon={HiOutlineMail}>
                Contact
              </MagneticButton>
            </ScrollLink>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex items-center justify-center gap-3 text-sm text-ink-faint lg:justify-start">
            <span className="font-mono">{profile.location}</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="order-first lg:order-last"
        >
          <AvatarEmblem />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ScrollLink to="about" smooth duration={600} offset={-80} data-cursor="scroll">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-11 w-7 items-start justify-center rounded-full border border-white/15 p-1.5"
          >
            <HiOutlineArrowDown className="text-ink-faint" size={14} />
          </motion.div>
        </ScrollLink>
      </motion.div>
    </section>
  )
}
