const NODE_W = 132
const NODE_H = 46

function Node({ x, y, label, sub, color }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={NODE_W}
        height={NODE_H}
        rx="10"
        fill="rgba(255,255,255,0.04)"
        stroke={color}
        strokeWidth="1.2"
      />
      <text x={x + NODE_W / 2} y={y + 19} textAnchor="middle" fontSize="11" fontWeight="600" fill="#F4F5FB" fontFamily="'Space Grotesk', sans-serif">
        {label}
      </text>
      <text x={x + NODE_W / 2} y={y + 33} textAnchor="middle" fontSize="9" fill="#A6AAC1" fontFamily="'JetBrains Mono', monospace">
        {sub}
      </text>
    </g>
  )
}

function Arrow({ x1, y1, x2, y2, color, label }) {
  const midX = (x1 + x2) / 2
  const midY = (y1 + y2) / 2
  return (
    <g>
      <defs>
        <marker id={`arrow-${color.replace(/[^a-zA-Z0-9]/g, '')}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill={color} />
        </marker>
      </defs>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth="1.4"
        markerEnd={`url(#arrow-${color.replace(/[^a-zA-Z0-9]/g, '')})`}
      />
      {label && (
        <text x={midX} y={midY - 6} textAnchor="middle" fontSize="8.5" fill="#666B82" fontFamily="'JetBrains Mono', monospace">
          {label}
        </text>
      )}
    </g>
  )
}

const DIAGRAMS = {
  tutor: {
    viewBox: '0 0 560 280',
    nodes: [
      { x: 20, y: 30, label: 'React Client', sub: 'Web Speech API', color: '#4D8AFF' },
      { x: 20, y: 200, label: 'Express API', sub: 'Node.js · JWT', color: '#A35CFF' },
      { x: 220, y: 200, label: 'MongoDB', sub: 'User & session data', color: '#33E6CC' },
      { x: 220, y: 30, label: 'Gemini API', sub: 'Grammar feedback', color: '#FF5CB3' },
      { x: 420, y: 115, label: 'Vercel + Render', sub: 'CI/CD deploy targets', color: '#4D8AFF' },
    ],
    arrows: [
      { x1: 152, y1: 53, x2: 220, y2: 53, color: '#4D8AFF', label: 'HTTPS' },
      { x1: 86, y1: 76, x2: 86, y2: 200, color: '#A35CFF', label: 'REST' },
      { x1: 152, y1: 223, x2: 220, y2: 223, color: '#33E6CC', label: 'queries' },
      { x1: 352, y1: 200, x2: 420, y2: 150, color: '#4D8AFF', label: '' },
      { x1: 352, y1: 53, x2: 420, y2: 130, color: '#4D8AFF', label: '' },
    ],
  },
  syncbrain: {
    viewBox: '0 0 560 280',
    nodes: [
      { x: 20, y: 115, label: 'Streamlit UI', sub: 'Real-time interaction', color: '#4D8AFF' },
      { x: 210, y: 115, label: 'FastAPI Gateway', sub: 'Agent comms layer', color: '#A35CFF' },
      { x: 400, y: 30, label: 'LangGraph', sub: 'Multi-step pipeline', color: '#33E6CC' },
      { x: 400, y: 200, label: 'LangChain Tools', sub: 'LLM + tool calls', color: '#FF5CB3' },
      { x: 210, y: 230, label: 'AWS EC2', sub: 'Production host', color: '#FACC57' },
    ],
    arrows: [
      { x1: 152, y1: 138, x2: 210, y2: 138, color: '#4D8AFF', label: 'HTTP' },
      { x1: 342, y1: 122, x2: 400, y2: 65, color: '#A35CFF', label: '' },
      { x1: 342, y1: 145, x2: 400, y2: 210, color: '#A35CFF', label: '' },
      { x1: 276, y1: 161, x2: 276, y2: 230, color: '#FACC57', label: 'hosted on' },
    ],
  },
  musicwave: {
    viewBox: '0 0 560 280',
    nodes: [
      { x: 20, y: 115, label: 'React Frontend', sub: 'Netlify (mobile-resp.)', color: '#4D8AFF' },
      { x: 220, y: 115, label: 'Express API', sub: 'Render · JWT auth', color: '#A35CFF' },
      { x: 420, y: 115, label: 'MongoDB Atlas', sub: 'Cloud NoSQL layer', color: '#33E6CC' },
      { x: 220, y: 220, label: 'CI/CD Pipelines', sub: 'Auto-deploy on push', color: '#FF5CB3' },
    ],
    arrows: [
      { x1: 152, y1: 138, x2: 220, y2: 138, color: '#4D8AFF', label: 'REST' },
      { x1: 352, y1: 138, x2: 420, y2: 138, color: '#A35CFF', label: 'queries' },
      { x1: 286, y1: 161, x2: 286, y2: 220, color: '#FF5CB3', label: '' },
    ],
  },
  procrastination: {
    viewBox: '0 0 560 220',
    nodes: [
      { x: 20, y: 90, label: 'Swing GUI', sub: 'Activity classification', color: '#4D8AFF' },
      { x: 220, y: 90, label: 'JNA Bridge', sub: 'Native Windows API', color: '#A35CFF' },
      { x: 420, y: 30, label: 'Foreground Tracker', sub: '10+ app categories', color: '#33E6CC' },
      { x: 420, y: 150, label: 'Spreadsheet Report', sub: 'Daily analytics export', color: '#FF5CB3' },
    ],
    arrows: [
      { x1: 152, y1: 113, x2: 220, y2: 113, color: '#4D8AFF', label: '' },
      { x1: 352, y1: 97, x2: 420, y2: 60, color: '#A35CFF', label: '' },
      { x1: 352, y1: 119, x2: 420, y2: 165, color: '#A35CFF', label: '' },
    ],
  },
}

export default function ArchitectureDiagram({ type }) {
  const diagram = DIAGRAMS[type]
  if (!diagram) return null

  return (
    <svg viewBox={diagram.viewBox} className="h-full w-full" role="img" aria-label={`${type} architecture diagram`}>
      {diagram.arrows.map((a, i) => (
        <Arrow key={i} {...a} />
      ))}
      {diagram.nodes.map((n, i) => (
        <Node key={i} {...n} />
      ))}
    </svg>
  )
}
