import { FaReact, FaNodeJs, FaPython, FaAws } from 'react-icons/fa'
import { SiMongodb, SiFastapi, SiLangchain } from 'react-icons/si'

const ICONS = {
  react: { Icon: FaReact, color: '#61DAFB' },
  node: { Icon: FaNodeJs, color: '#3FCF5E' },
  python: { Icon: FaPython, color: '#FFD43B' },
  fastapi: { Icon: SiFastapi, color: '#009688' },
  mongodb: { Icon: SiMongodb, color: '#4DB33D' },
  aws: { Icon: FaAws, color: '#FF9900' },
  langchain: { Icon: SiLangchain, color: '#1C3C3C' },
}

export default function TechOrbit({ items }) {
  const radius = 50 // percentage of container
  const count = items.length

  return (
    <div className="absolute inset-0">
      {/* Orbit rings */}
      <div className="absolute inset-0 rounded-full border border-white/8" />
      <div className="absolute inset-[8%] rounded-full border border-dashed border-white/10 animate-spin-slower" />

      {/* Rotating layer carrying the icons */}
      <div className="absolute inset-0 animate-spin-slow">
        {items.map((item, i) => {
          const angle = (i / count) * 2 * Math.PI - Math.PI / 2
          const x = 50 + radius * Math.cos(angle)
          const y = 50 + radius * Math.sin(angle)
          const meta = ICONS[item.icon]
          if (!meta) return null
          const { Icon, color } = meta

          return (
            <div
              key={item.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              {/* Counter-rotation lives on its own wrapper so it doesn't
                  fight with the static centering transform above. */}
              <div className="animate-spin-reverse">
                <div
                  title={item.name}
                  data-cursor={item.name}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl glass-strong shadow-glow-soft sm:h-12 sm:w-12"
                  style={{ boxShadow: `0 0 18px ${color}33` }}
                >
                  <Icon size={20} style={{ color }} />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
