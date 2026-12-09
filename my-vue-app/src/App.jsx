import { useEffect, useRef } from 'react'
import Lenis from '@studio-freight/lenis'
import Navbar from './components/Navbar'
import ChatBot from './components/ChatBot'
import Hero from './sections/Hero'
import Services from './sections/Services'
import CaseStudies from './sections/CaseStudies'
import Blog from './sections/Blog'
import About from './sections/About'
import Contact from './sections/Contact'
import Footer from './components/layout/Footer'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-light to-white font-nunito">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <CaseStudies />
        <Blog />
        <About />
        <Contact />
      </main>
      <ChatBot />
      <Footer />
    </div>
  )
}

export default App 