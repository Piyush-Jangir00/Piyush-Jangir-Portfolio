import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { initScroll } from './lib/scroll'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Work from './components/Work'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => initScroll(), [])
  useEffect(() => {
    window.scrollTo(0, 0)
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <Cursor />
        {!ready && <Loader onDone={() => setReady(true)} />}
        <Nav ready={ready} />
        <main>
          <Hero ready={ready} />
          <div className="-rotate-[1.6deg] scale-[1.03] bg-lime py-3 text-ink md:py-5" aria-hidden>
            <Marquee items={['AI / ML Engineer', 'Deep Learning', 'NLP', 'Full-Stack', 'Open to work']} className="text-[clamp(2rem,5vw,4.5rem)]" speed={32} />
          </div>
          <About />
          <Work />
          <Skills />
          <Timeline />
          <Process />
          <Testimonials />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  )
}
