import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { nav, profile, socials } from '../data'
import { scrollToId, startScroll, stopScroll } from '../lib/scroll'
import { useActiveSection } from '../lib/hooks'
import Magnetic from './Magnetic'
import { GitHubIcon, LinkedInIcon } from './Icons'

const ids = nav.map((n) => n.id)

export default function Nav({ ready }: { ready: boolean }) {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const active = useActiveSection(ids)
  const { scrollYProgress, scrollY } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  useEffect(() => {
    let last = 0
    return scrollY.on('change', (y) => {
      setHidden(y > last && y > 400 && !open)
      last = y
    })
  }, [scrollY, open])

  useEffect(() => {
    open ? stopScroll() : startScroll()
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    setTimeout(() => scrollToId(id), 450)
  }

  return (
    <>
      <motion.div style={{ scaleX: bar }} className="fixed inset-x-0 top-0 z-[101] h-[3px] origin-left bg-lime" />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: ready && !hidden ? 0 : -90, opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-5 py-4 md:px-10 md:py-6"
      >
        <a href="#home" onClick={(e) => { e.preventDefault(); go('home') }} className="group flex items-center gap-2.5 text-lg font-bold tracking-tight" aria-label="Piyush Jangir — home">
          <span className="relative grid size-8 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 group-hover:rotate-[360deg]">
            <span className="text-sm font-extrabold">PJ</span>
          </span>
          <span className="hidden sm:block">{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full border border-white/10 bg-ink/60 p-1 backdrop-blur-xl lg:flex">
          {nav.filter((n) => n.id !== 'home').map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={(e) => { e.preventDefault(); go(n.id) }}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${active === n.id ? 'text-ink' : 'text-paper/70 hover:text-paper'}`}
            >
              {active === n.id && <motion.span layoutId="navpill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="relative">{n.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic strength={0.25} className="hidden sm:inline-block">
            <a href="#contact" onClick={(e) => { e.preventDefault(); go('contact') }} className="flex items-center gap-1.5 rounded-full bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-lime">
              Let’s talk <ArrowUpRight className="size-4" />
            </a>
          </Magnetic>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu"
            className="flex items-center gap-3 rounded-full border border-white/15 bg-ink/60 py-2.5 pl-4 pr-3 text-sm font-medium backdrop-blur-xl transition-colors hover:border-lime lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
            <span className="relative block size-4">
              <motion.span className="absolute left-0 top-[5px] h-[2px] w-4 bg-current" animate={{ rotate: open ? 45 : 0, y: open ? 2 : 0 }} />
              <motion.span className="absolute left-0 top-[10px] h-[2px] w-4 bg-current" animate={{ rotate: open ? -45 : 0, y: open ? -3 : 0 }} />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            role="dialog"
            aria-label="Site menu"
            className="fixed inset-0 z-[99] flex flex-col justify-between bg-ink-2 px-5 pb-8 pt-28 md:px-10"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-col">
              {nav.map((n, i) => (
                <li key={n.id} className="overflow-hidden border-b border-line">
                  <motion.a
                    href={`#${n.id}`}
                    onClick={(e) => { e.preventDefault(); go(n.id) }}
                    initial={{ y: '100%' }}
                    animate={{ y: 0, transition: { delay: 0.25 + i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
                    exit={{ y: '100%', transition: { duration: 0.3 } }}
                    className={`group flex items-baseline justify-between py-[0.35rem] text-[clamp(2rem,8.5vh,4.5rem)] font-extrabold uppercase leading-none tracking-tighter transition-colors hover:text-lime ${active === n.id ? 'text-lime' : ''}`}
                  >
                    <span className="transition-transform duration-500 group-hover:translate-x-3">{n.label}</span>
                    <span className="mono text-mute">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="mono mt-6 flex flex-wrap items-center justify-between gap-4 text-mute">
              <a href={`mailto:${profile.email}`} className="hover:text-lime">{profile.email}</a>
              <div className="flex gap-4">
                {socials.map((s) => s.href && (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="hover:text-lime">
                    {s.icon === 'linkedin' ? <LinkedInIcon /> : <GitHubIcon />}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
