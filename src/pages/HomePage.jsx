import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import GoToTop from '../components/GoToTop'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Experience from '../sections/Experience'
import Certifications from '../sections/Certifications'
import OpenSource from '../sections/OpenSource'
import Contact from '../sections/Contact'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export default function HomePage() {
  const reduce = usePrefersReducedMotion()
  const [techFilter, setTechFilter] = useState(null)

  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [reduce])

  const handleSelectTech = (tech) => {
    setTechFilter(tech)
    const el = document.getElementById('projects')
    if (el) {
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="bg-grain" aria-hidden />
      <Nav />
      <main id="main-content">
        <Hero />
        <About />
        <Skills onSelectTech={handleSelectTech} />
        <Projects techFilter={techFilter} onClearTechFilter={() => setTechFilter(null)} />
        <Experience />
        <Certifications />
        <OpenSource />
        <Contact />
      </main>
      <Footer />
      <GoToTop />
    </>
  )
}
