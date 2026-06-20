import { motion } from 'framer-motion'
import TechOrbit from './TechOrbit'
import { orbitTech } from '../../data/portfolioData'

export default function AvatarEmblem() {
  return (
    <div className="relative mx-auto aspect-square w-64 sm:w-72 lg:w-80">
      <TechOrbit items={orbitTech} />

      {/* Center emblem */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="absolute left-1/2 top-1/2 flex h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
      >
        <div className="absolute inset-0 animate-pulse-soft rounded-full bg-gradient-to-br from-neon-blue/30 via-neon-purple/30 to-neon-cyan/30 blur-xl" />
        <div className="relative flex h-full w-full items-center justify-center rounded-full glass-strong shadow-glow-purple">
          <span className="font-display text-4xl font-bold text-gradient sm:text-5xl">SP</span>
        </div>
        {/* Floating accent dot */}
        <motion.div
          className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-neon-cyan shadow-glow-cyan ring-4 ring-base"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </div>
  )
}
