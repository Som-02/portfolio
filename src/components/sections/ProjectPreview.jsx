import { FaLanguage, FaBrain, FaMusic, FaDesktop } from 'react-icons/fa'

const ICONS = {
  tutor: FaLanguage,
  syncbrain: FaBrain,
  musicwave: FaMusic,
  procrastination: FaDesktop,
}

const ACCENT_GRADIENTS = {
  blue: 'from-neon-blue/35 via-neon-blue/5 to-transparent',
  purple: 'from-neon-purple/35 via-neon-purple/5 to-transparent',
  cyan: 'from-neon-cyan/35 via-neon-cyan/5 to-transparent',
  pink: 'from-neon-pink/35 via-neon-pink/5 to-transparent',
}

const ACCENT_TEXT = {
  blue: 'text-neon-blue',
  purple: 'text-neon-purple',
  cyan: 'text-neon-cyan',
  pink: 'text-neon-pink',
}

export default function ProjectPreview({ architecture, accent, title }) {
  const Icon = ICONS[architecture] || FaDesktop
  const gradient = ACCENT_GRADIENTS[accent] || ACCENT_GRADIENTS.blue
  const textColor = ACCENT_TEXT[accent] || ACCENT_TEXT.blue

  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${gradient}`}>
      {/* faint grid */}
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-pattern opacity-[0.18]"
        style={{ backgroundSize: '28px 28px' }}
      />
      {/* decorative orbit rings */}
      <div className="absolute h-[140%] w-[140%] rounded-full border border-white/5" />
      <div className="absolute h-[100%] w-[100%] rounded-full border border-white/5" />

      <Icon className={`relative z-10 drop-shadow-[0_0_24px_currentColor] ${textColor}`} size={64} aria-hidden />
      <span className="sr-only">{title} preview</span>
    </div>
  )
}
