import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects, profile } from '../data'
import { useMedia } from '../lib/hooks'
import { SectionLabel, TextReveal } from './Reveal'
import ProjectVisual from './ProjectVisuals'

type P = (typeof projects)[number]

function Card({ p, i }: { p: P; i: number }) {
  return (
    <motion.article
      data-cursor={p.link ? 'Open' : 'View'}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group relative flex h-[min(74svh,640px)] w-[84vw] shrink-0 snap-center flex-col overflow-hidden rounded-[2rem] border border-line bg-ink-2 transition-colors duration-500 hover:border-lime/70 md:w-[min(46vw,620px)]"
    >
      <div className="relative min-h-0 flex-[1.15] overflow-hidden border-b border-line bg-ink transition-colors duration-500 group-hover:bg-ink-3">
        <div className="absolute inset-x-0 bottom-0 top-16 transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]">
          <ProjectVisual kind={p.visual} />
        </div>
        <span className="mono absolute left-5 top-5 rounded-full bg-ink/80 px-3 py-1 text-lime backdrop-blur">{p.no} / 0{projects.length}</span>
        <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-paper text-ink transition-all duration-500 group-hover:rotate-45 group-hover:bg-lime">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-6 md:p-8">
        <div>
          <p className="mono text-mute">{p.kind}</p>
          <h3 className="mt-2 text-[clamp(1.6rem,3vw,2.5rem)] font-extrabold leading-[0.98] tracking-tight">{p.title}</h3>
          <p className="mt-3 max-w-md text-[0.95rem] leading-snug text-paper/65">{p.desc}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => <li key={t} className="mono rounded-full border border-white/15 px-2.5 py-1 text-paper/80">{t}</li>)}
          </ul>
          {p.link ? (
            <a href={p.link} target="_blank" rel="noreferrer" className="mono text-lime underline-offset-4 hover:underline">Case study ↗</a>
          ) : (
            <span className="mono text-mute">[Add link]</span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function Intro() {
  return (
    <div className="flex w-[84vw] shrink-0 flex-col justify-between md:w-[min(40vw,520px)]">
      <SectionLabel no="02">Featured work</SectionLabel>
      <div>
        <h2 className="display text-[clamp(3.2rem,9vw,8.5rem)]">
          <TextReveal text="Selected" /><br /><TextReveal text="Projects" accent={['Projects']} delay={0.1} />
        </h2>
        <p className="mt-6 max-w-xs text-paper/65">Four builds across vision, language, ranking and recommendation. Hover a card — each preview is alive.</p>
      </div>
      <p className="mono hidden items-center gap-3 text-mute md:flex">Keep scrolling <span className="inline-block h-px w-16 bg-lime" /> →</p>
    </div>
  )
}

function Outro() {
  return (
    <div className="flex h-[min(74svh,640px)] w-[84vw] shrink-0 flex-col items-start justify-center gap-6 rounded-[2rem] border border-dashed border-white/20 p-8 md:w-[min(34vw,440px)]">
      <p className="mono text-mute">More builds in progress</p>
      <p className="text-3xl font-extrabold leading-none tracking-tight">Want to see the code?</p>
      <a href="#contact" className="mono rounded-full bg-lime px-5 py-3 text-ink">Ask me for repos</a>
      <p className="mono text-mute">[GITHUB LINK — add yours in data.ts]</p>
    </div>
  )
}

export default function Work() {
  const desktop = useMedia('(min-width: 900px)')
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)
  const [idx, setIdx] = useState(0)

  useLayoutEffect(() => {
    if (!desktop) return
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    track.current && ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [desktop])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  useMotionValueEvent(scrollYProgress, 'change', (v) => setIdx(Math.min(projects.length - 1, Math.max(0, Math.round(v * projects.length - 0.5)))))

  if (!desktop) {
    return (
      <section id="work" className="py-24" aria-label="Selected projects">
        <div className="px-5"><Intro /></div>
        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6" tabIndex={0} aria-label="Project carousel">
          {projects.map((p, i) => <Card key={p.no} p={p} i={i} />)}
          <Outro />
        </div>
        <p className="mono px-5 text-mute">Swipe →</p>
      </section>
    )
  }

  return (
    <section id="work" ref={section} style={{ height: dist + (typeof window !== 'undefined' ? window.innerHeight : 900) }} className="relative" aria-label="Selected projects">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex items-stretch gap-8 px-10 pb-6 pt-20 will-change-transform">
          <Intro />
          {projects.map((p, i) => <Card key={p.no} p={p} i={i} />)}
          <Outro />
        </motion.div>
        <div className="absolute inset-x-10 bottom-8 flex items-center gap-6">
          <span className="mono w-14 text-lime">0{idx + 1} / 0{projects.length}</span>
          <div className="h-px flex-1 bg-line"><motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-lime" /></div>
          <span className="mono text-mute">{profile.name.split(' ')[0]}’s work</span>
        </div>
      </div>
    </section>
  )
}
