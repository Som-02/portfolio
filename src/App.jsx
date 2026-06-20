import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

import Loader from './components/effects/Loader'
// import CustomCursor from './components/effects/CustomCursor'
import BackgroundFX from './components/effects/BackgroundFX'
import KonamiEasterEgg from './components/effects/KonamiEasterEgg'

import Navbar from './components/layout/Navbar'
import CommandPalette from './components/layout/CommandPalette'
import ScrollProgressBar from './components/layout/ScrollProgressBar'
import Footer from './components/layout/Footer'

import Hero from './components/sections/Hero'
import About from './components/sections/About'
import SkillsGalaxy from './components/sections/SkillsGalaxy'
import Projects from './components/sections/Projects'
import Journey from './components/sections/Journey'
import Education from './components/sections/Education'
import Certifications from './components/sections/Certifications'
import Terminal from './components/sections/Terminal'
import Contact from './components/sections/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <>
      <Loader onComplete={() => setLoading(false)} />

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <BackgroundFX />
          {/* <CustomCursor /> */}
          <KonamiEasterEgg />

          <Navbar onOpenPalette={() => setPaletteOpen(true)} />
          <ScrollProgressBar />
          <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />

          <main className="relative z-10">
            <Hero />
            <About />
            <SkillsGalaxy />
            <Projects />
            <Journey />
            <Education />
            <Certifications />
            <Terminal />
            <Contact />
          </main>

          <div className="relative z-10">
            <Footer />
          </div>
        </motion.div>
      )}
    </>
  )
}
