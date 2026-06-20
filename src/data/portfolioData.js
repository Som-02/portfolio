// =========================================================
// Central content store for the portfolio.
// Edit this file to update any text shown across the site —
// every section pulls from here so content stays consistent.
// =========================================================

export const profile = {
  name: 'Somnath Pal',
  initials: 'SP',
  roles: [
    'Full Stack Developer (MERN)',
    'AI Agent Engineer',
    'LangChain & LangGraph Developer',
    'FastAPI + AWS Builder',
  ],
  location: 'Delhi NCR, India',
  email: '02iamsomnath@gmail.com',
  phone: '+91 7449497610',
  github: 'https://github.com/Som-02',
  linkedin: 'https://linkedin.com/in/somnathpal02',
  resumeFile: '/Somnath_Pal_Resume.pdf',
  summary:
    'Full Stack Developer (MERN) specializing in AI-powered applications — proficient in LLM orchestration frameworks, generative AI APIs, and AI agents, with hands-on experience in FastAPI and AWS cloud infrastructure. I design, build and ship production-grade systems end to end: from REST APIs and React interfaces to multi-step LangGraph agent pipelines deployed on real cloud infrastructure.',
  longSummary:
    "I'm a recently graduated MCA student (Chandigarh University, 2026) with a BSc in Mathematics from Calcutta University. Building things end-to-end is what I care about most — picking an idea, architecting it, writing the code, and getting it live for real users to touch. My core stack is MERN (MongoDB, Express, React, Node.js) layered with Python, FastAPI, LangChain and LangGraph for AI agent work, deployed on Vercel, Render and AWS EC2. I'm looking to join an early-stage team working on genuine 0→1 or 1→100 problems, where I can contribute intensively from day one.",
}

export const stats = [
  { label: 'Production Projects', value: 4, suffix: '+' },
  { label: 'Technologies', value: 25, suffix: '+' },
  { label: 'Certifications', value: 4, suffix: '' },
  { label: 'Hackathons & Workshops', value: 2, suffix: '' },
]

export const aboutHighlights = [
  {
    title: 'AI Agent Systems',
    detail: 'LangChain + LangGraph multi-step pipelines, deployed and serving real requests on AWS EC2.',
  },
  {
    title: 'Full-Stack Shipping',
    detail: 'MERN apps with auth, dashboards and CI/CD pipelines live on Vercel, Render and Netlify.',
  },
  {
    title: 'Cloud & DevOps',
    detail: 'Comfortable provisioning EC2, configuring production environments and managing deployments.',
  },
  {
    title: 'Maths-First Thinking',
    detail: 'BSc Mathematics (Honours) background — comfortable with the theory behind ML & algorithms.',
  },
]

// =========================================================
// Skills Galaxy
// =========================================================

export const skillCategories = ['All', 'Frontend', 'Backend', 'Database', 'Cloud', 'AI / ML']

export const skills = [
  // Frontend
  { name: 'React.js', category: 'Frontend', level: 92 },
  { name: 'JavaScript', category: 'Frontend', level: 90 },
  { name: 'HTML5', category: 'Frontend', level: 95 },
  { name: 'CSS3', category: 'Frontend', level: 90 },
  { name: 'jQuery', category: 'Frontend', level: 70 },

  // Backend
  { name: 'Node.js', category: 'Backend', level: 88 },
  { name: 'Express.js', category: 'Backend', level: 88 },
  { name: 'FastAPI', category: 'Backend', level: 85 },
  { name: 'Python', category: 'Backend', level: 88 },
  { name: 'Java', category: 'Backend', level: 75 },
  { name: 'REST APIs', category: 'Backend', level: 90 },
  { name: 'JWT Auth', category: 'Backend', level: 85 },

  // Database
  { name: 'MongoDB', category: 'Database', level: 88 },
  { name: 'MongoDB Atlas', category: 'Database', level: 85 },
  { name: 'MySQL', category: 'Database', level: 75 },

  // Cloud / DevOps
  { name: 'AWS EC2', category: 'Cloud', level: 80 },
  { name: 'Git & GitHub', category: 'Cloud', level: 92 },
  { name: 'Vercel', category: 'Cloud', level: 88 },
  { name: 'Render', category: 'Cloud', level: 85 },
  { name: 'Netlify', category: 'Cloud', level: 85 },
  { name: 'CI/CD', category: 'Cloud', level: 80 },
  { name: 'Postman', category: 'Cloud', level: 85 },

  // AI / ML
  { name: 'LangChain', category: 'AI / ML', level: 88 },
  { name: 'LangGraph', category: 'AI / ML', level: 85 },
  { name: 'Gemini API', category: 'AI / ML', level: 85 },
  { name: 'Streamlit', category: 'AI / ML', level: 82 },
  { name: 'scikit-learn', category: 'AI / ML', level: 75 },
  { name: 'Pandas / NumPy', category: 'AI / ML', level: 80 },
  { name: 'TensorFlow', category: 'AI / ML', level: 65 },
]

// =========================================================
// Hero tech orbit
// Adapted from the original brief (React / Java / Spring Boot / Python /
// AWS / MySQL / LangChain) to match the technologies actually used across
// Somnath's shipped projects.
// =========================================================

export const orbitTech = [
  { name: 'React', icon: 'react' },
  { name: 'Node.js', icon: 'node' },
  { name: 'Python', icon: 'python' },
  { name: 'FastAPI', icon: 'fastapi' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'AWS', icon: 'aws' },
  { name: 'LangChain', icon: 'langchain' },
]

// =========================================================
// Projects
// =========================================================

export const projects = [
  {
    id: 'ai-language-tutor',
    title: 'AI Language Tutor',
    tagline: 'AI-powered language learning platform',
    accent: 'blue',
    description:
      'A full-stack AI-driven language learning platform that gives live grammar feedback across 8 languages using the Gemini API, with dual speech modes for speaking and listening practice.',
    features: [
      'Live grammar feedback in 8 languages via the Gemini API',
      'Dual speech mode (STT/TTS) using the Web Speech API',
      'Automated flashcard generation from grammar corrections',
      'Analytics dashboard tracking 5+ session metrics per user',
      'Token-based (JWT) authentication',
      'Automated CI/CD pipelines on Vercel (frontend) & Render (backend)',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API', 'Web Speech API', 'JWT'],
    challenges: [
      'Handled Gemini API quota exhaustion gracefully with fallbacks and retry logic',
      'Tracked down a subtle CORS error caused by a trailing slash mismatch between client and API',
      'Resolved MongoDB connection (URI) issues across local and production environments',
      'Fixed Vite dev-server cache problems on Windows / PowerShell during active development',
    ],
    github: 'https://github.com/Som-02/ai-language-tutor',
    live: 'https://ai-language-tutor-eight.vercel.app',
    architecture: 'tutor',
  },
  {
    id: 'sync-brain',
    title: 'Sync Brain',
    tagline: 'Personal AI assistant — agentic pipelines on AWS',
    accent: 'purple',
    description:
      'A full-stack personal AI assistant powered by LangChain and LangGraph for multi-step agentic pipelines, with a FastAPI backend gateway and a Streamlit frontend, deployed on AWS EC2 with a production-grade environment setup.',
    features: [
      'Multi-step agentic pipelines orchestrated with LangGraph',
      'FastAPI backend gateway managing all agent communication',
      'Streamlit frontend for real-time interaction',
      'Deployed end-to-end on AWS EC2',
      'Production-grade process & environment configuration',
    ],
    tech: ['Python', 'LangChain', 'LangGraph', 'FastAPI', 'Streamlit', 'AWS EC2'],
    challenges: [
      'Designed multi-agent LangGraph workflows that hand off state cleanly between nodes',
      'Configured a production environment on a bare AWS EC2 instance (process management, env vars, ports)',
      'Bridged a Streamlit UI with a FastAPI gateway for real-time agent responses',
    ],
    github: 'https://github.com/Som-02/langchain-agent-chat-ui',
    live: '',
    architecture: 'syncbrain',
  },
  {
    id: 'music-wave',
    title: 'Music Wave',
    tagline: 'Full-stack music streaming app',
    accent: 'cyan',
    description:
      'A full-stack music streaming web app with a mobile-responsive frontend, JWT authentication, multi-filter discovery, and mood-based playlist curation backed by a cloud-hosted NoSQL data layer.',
    features: [
      'JWT-based authentication',
      'Multi-filter content discovery across artists, albums & songs',
      'Mood-based playlist curation across 5+ categories',
      'Mobile-responsive frontend deployed on Netlify',
      'Node + Express backend deployed on Render',
      'Cloud-hosted NoSQL data layer on MongoDB Atlas',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB Atlas', 'JWT'],
    challenges: [
      'Migrated parts of the codebase to ES modules and resolved the resulting import/export issues',
      'Identified and flagged plain-text password storage as a security fix for the next iteration',
      "Worked around Vercel's audio file size limits by deploying the frontend on Netlify instead",
    ],
    github: 'https://github.com/Som-02/MusicwavexCloud',
    live: 'https://music-wavex-cloud-f2ct.vercel.app',
    architecture: 'musicwave',
  },
  {
    id: 'procrastination-killer',
    title: 'Procrastination Killer',
    tagline: 'Desktop productivity monitor for Windows',
    accent: 'pink',
    description:
      'A real-time desktop productivity monitor for Windows that tracks foreground application usage across 10+ categories, classifies activity through a Swing GUI, and produces daily spreadsheet analytics — packaged as a zero-dependency installer.',
    features: [
      'Real-time foreground process tracking via JNA (native Windows API access)',
      'Smart activity classification across 10+ app categories',
      'Swing-based desktop GUI',
      'Daily spreadsheet-based usage analytics',
      'Packaged as a zero-dependency executable with JPackage + Inno Setup',
    ],
    tech: ['Java', 'Maven', 'Swing', 'JNA', 'JPackage', 'Inno Setup'],
    challenges: [
      'Used JNA to call native Windows APIs for foreground window / process tracking',
      'Built a classification system mapping raw process names to meaningful activity categories',
      'Packaged a Java desktop app into a standalone Windows installer with Maven + JPackage + Inno Setup',
    ],
    github: 'https://github.com/Som-02/procrastination-killer',
    live: '',
    architecture: 'procrastination',
  },
]

// =========================================================
// Journey / "Experience" timeline
// Somnath is a recent graduate without a formal job history yet, so this
// timeline captures the real, dated milestones from his build journey —
// hackathons, workshops, course completions and major deployments.
// =========================================================

export const journey = [
  {
    year: '2023',
    title: 'BSc Mathematics (Honours) — Completed',
    org: 'Calcutta University',
    description:
      'Graduated with a CGPA of 7.633/10, building a strong analytical foundation for ML and algorithm-heavy work later on.',
  },
  {
    year: '2024',
    title: 'Started MCA',
    org: 'Chandigarh University',
    description: 'Began the Master of Computer Applications program, focused on full-stack development and software engineering fundamentals.',
  },
  {
    year: '2024',
    title: 'RedHat Hands-on Workshop',
    org: 'Tech Event 2024',
    description: 'Participated in a hands-on workshop exploring RedHat tooling and enterprise Linux fundamentals.',
  },
  {
    year: '2025',
    title: 'Shipped AI Language Tutor & Music Wave',
    org: 'Personal Projects',
    description: 'Designed, built and deployed two full-stack MERN applications end-to-end with automated CI/CD pipelines on Vercel, Render and Netlify.',
  },
  {
    year: '2025',
    title: 'Innovation Hackathon — Hackfest 2025',
    org: 'In collaboration with SAP Labs',
    description: 'Took part in an innovation-driven hackathon run in collaboration with SAP Labs.',
  },
  {
    year: '2025–26',
    title: 'Production AI Agents — Course Completed',
    org: 'Udemy',
    description: 'Completed an in-depth course covering LangChain, LangGraph, FastAPI, Streamlit, AWS EC2, MCP and the Gemini API for production agent systems.',
  },
  {
    year: '2026',
    title: 'Shipped Sync Brain on AWS EC2 & Graduated MCA',
    org: 'Chandigarh University',
    description: 'Deployed a personal AI assistant built on LangChain/LangGraph to AWS EC2 and completed the MCA program. Now seeking SDE internships and entry-level full-stack / AI-adjacent roles.',
  },
]

// =========================================================
// Education
// =========================================================

export const education = [
  {
    institution: 'Chandigarh University',
    degree: 'Master of Computer Applications (MCA)',
    years: '2024 – 2026',
    location: 'Chandigarh, Punjab',
    score: 'CGPA: 7.9 / 10.0',
  },
  {
    institution: 'Calcutta University',
    degree: 'B.Sc. Mathematics (Honours)',
    years: '2020 – 2023',
    location: 'Kolkata, West Bengal',
    score: 'CGPA: 7.633 / 10.0',
  },
]

// =========================================================
// Certifications
// =========================================================

export const certifications = [
  {
    title: 'Building Your First AI Agent with OpenAI',
    issuer: 'Coursera',
    description: 'Hands-on introduction to designing and building an AI agent using the OpenAI API — covering prompting strategies, tool use and basic agent loops.',
  },
  {
    title: 'Introduction to Software Engineering Job Simulation',
    issuer: 'Forage',
    description: 'A simulated software engineering work experience covering real-world tasks similar to those handled by graduate software engineers.',
  },
  {
    title: 'Principles of Machine Learning',
    issuer: 'Coursera',
    description: 'Core machine learning principles — supervised vs. unsupervised learning, model evaluation, and the maths behind common algorithms.',
  },
  {
    title: 'Introduction to Applied Machine Learning',
    issuer: 'Coursera',
    description: 'Applied, hands-on machine learning workflows — data preprocessing, model training and evaluation using Python tooling.',
  },
]

// =========================================================
// Terminal section
// =========================================================

export const terminalCommands = {
  help: [
    'Available commands:',
    '  whoami      - short bio',
    '  skills      - list core skills',
    '  projects    - list featured projects',
    '  education   - education history',
    '  contact     - get in touch',
    '  clear       - clear the terminal',
    '  help        - show this message',
  ],
  whoami: [
    'Somnath Pal',
    'Full Stack Developer (MERN) · AI Agent Engineer',
    'Based in Delhi NCR, India',
    "Recently graduated (MCA, 2026) and shipping production AI + web projects.",
  ],
  skills: [
    'Frontend  : React.js, JavaScript, HTML5, CSS3, jQuery',
    'Backend   : Node.js, Express.js, FastAPI, Python, Java, REST APIs',
    'Database  : MongoDB, MongoDB Atlas, MySQL',
    'Cloud     : AWS EC2, Git/GitHub, Vercel, Render, Netlify, CI/CD',
    'AI / ML   : LangChain, LangGraph, Gemini API, Streamlit, scikit-learn',
  ],
  projects: [
    '1. AI Language Tutor   - Gemini-powered language learning platform',
    '2. Sync Brain          - LangGraph AI assistant on AWS EC2',
    '3. Music Wave          - full-stack music streaming app',
    '4. Procrastination Killer - desktop productivity monitor (Java)',
    '',
    'type "open <number>" to scroll to a project, e.g. "open 1"',
  ],
  education: [
    'Chandigarh University — MCA (2024 - 2026), CGPA 7.9/10.0',
    'Calcutta University   — B.Sc. Mathematics Hons. (2020 - 2023), CGPA 7.633/10.0',
  ],
  contact: [
    'Email    : 02iamsomnath@gmail.com',
    'Phone    : +91 7449497610',
    'GitHub   : github.com/Som-02',
    'LinkedIn : linkedin.com/in/somnathpal02',
    'Location : Delhi NCR, India',
  ],
}

// =========================================================
// Nav links
// =========================================================

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certs' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'contact', label: 'Contact' },
]
