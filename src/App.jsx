import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './styles/global.css'

export default function App() {

  // 🔥 Cursor Glow Effect
  useEffect(() => {
    const glow = document.querySelector('.cursor-glow')

    const moveGlow = (e) => {
      if (glow) {
        glow.style.left = e.clientX + 'px'
        glow.style.top = e.clientY + 'px'
      }
    }

    window.addEventListener('mousemove', moveGlow)

    return () => window.removeEventListener('mousemove', moveGlow)
  }, [])

  return (
    <>
      {/* 🔥 Background Gradient */}
      <div className="background"></div>

      {/* 🔥 Cursor Glow */}
      <div className="cursor-glow"></div>

      {/* 🔥 Navbar */}
      <Navbar />

      {/* 🔥 Sections */}
      <Hero />
      <Skills />
      <Education />
      
      {/* ✅ ADD THIS */}
      <Achievements />

      <Projects />
      <Contact />

    </>
  )
}