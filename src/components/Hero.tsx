import { useEffect, useRef, type RefObject } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useScroll, type MotionValue } from 'framer-motion'
import { ArrowDownRight, Download } from 'lucide-react'
import { profile } from '../data'
import { scrollToId } from '../lib/scroll'
import Magnetic from './Magnetic'
import HeroCanvas from './HeroCanvas'

const ease = [0.16, 1, 0.3, 1] as const

/** Letters near the pointer drift away and light up. */
function useLetterField(root: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const m = { x: -9999, y: -9999 }
    const cur = new WeakMap<Element, number>()
    let raf = 0, running = false
    const loop = () => {
      let moving = false
      root.current?.querySelectorAll<HTMLElement>('[data-letter]').forEach((el) => {
        const r = (el.parentElement as HTMLElement).getBoundingClientRect()
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2
        const dx = cx - m.x, dy = cy - m.y
        const d = Math.hypot(dx, dy) || 1
        const target = Math.max(0, 1 - d / 260)
        const c = cur.get(el) ?? 0
        const n = c + (target - c) * 0.13
        cur.set(el, n)
        if (Math.abs(target - n) > 0.003 || n > 0.003) moving = true
        const k = n * n * 46
        el.style.transform = `translate3d(${(dx / d) * k}px, ${(dy / d) * k * 0.6}px, 0) rotate(${(dx / d) * n * 7}deg) scale(${1 + n * 0.1})`
        el.style.color = `color-mix(in srgb, #c6ff3d ${Math.round(n * 100)}%, #f2f2ec)`
      })
      if (moving) raf = requestAnimationFrame(loop)
      else running = false
    }
    const on = (e: PointerEvent) => {
      m.x = e.clientX; m.y = e.clientY
      if (!running) { running = true; raf = requestAnimationFrame(loop) }
    }
    const out = (e: MouseEvent) => { if (!e.relatedTarget) { m.x = m.y = -9999 } }
    window.addEventListener('pointermove', on, { passive: true })
    document.addEventListener('mouseout', out)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', on)
      document.removeEventListener('mouseout', out)
    }
  }, [root, enabled])
}

function Word({ text, ready, delay, className }: { text: string; ready: boolean; delay: number; className?: string }) {
  return (
    <span className={`display flex ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block"
          initial={{ y: '90%', opacity: 0, rotate: 8 }}
          animate={ready ? { y: 0, opacity: 1, rotate: 0 } : {}}
          transition={{ duration: 1.1, ease, delay: delay + i * 0.06 }}
        >
          <span data-letter className="inline-block will-change-transform">{ch}</span>
        </motion.span>
      ))}
    </span>
  )
}

function Float({ children, mx, my, depth, className, dur = 5, delay = 0 }: { children: React.ReactNode; mx: MotionValue<number>; my: MotionValue<number>; depth: number; className: string; dur?: number; delay?: number }) {
  const x = useTransform(mx, [-1, 1], [-depth, depth])
  const y = useTransform(my, [-1, 1], [-depth, depth])
  return (
    <motion.div style={{ x, y }} className={`absolute z-30 ${className}`}>
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const mx = useSpring(useMotionValue(0), { stiffness: 70, damping: 18 })
  const my = useSpring(useMotionValue(0), { stiffness: 70, damping: 18 })
  const gx = useMotionValue(-600)
  const gy = useMotionValue(-600)
  const glowX = useSpring(gx, { stiffness: 60, damping: 20 })
  const glowY = useSpring(gy, { stiffness: 60, damping: 20 })
  useLetterField(root, ready)

  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end start'] })
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const nameL = useTransform(scrollYProgress, [0, 1], [0, -90])
  const nameR = useTransform(scrollYProgress, [0, 1], [0, 90])

  useEffect(() => {
    const on = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
      const r = root.current?.getBoundingClientRect()
      if (r) { gx.set(e.clientX - r.left - 260); gy.set(e.clientY - r.top - 260) }
    }
    window.addEventListener('pointermove', on, { passive: true })
    return () => window.removeEventListener('pointermove', on)
  }, [mx, my, gx, gy])

  const px = useTransform(mx, [-1, 1], [10, -10])
  const pn1 = useTransform(mx, [-1, 1], [-22, 22])
  const pn2 = useTransform(mx, [-1, 1], [22, -22])

  const show = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.9, ease, delay: d } })

  return (
    <section id="home" ref={root} className="relative flex min-h-svh flex-col overflow-hidden px-5 pb-8 pt-24 md:px-10 md:pb-10 md:pt-28" aria-labelledby="hero-title">
      <HeroCanvas />
      <motion.div aria-hidden style={{ x: glowX, y: glowY }} className="pointer-events-none absolute left-0 top-0 size-[520px] rounded-full bg-lime/[0.09] blur-[110px]" />

      {/* top row */}
      <div className="relative z-40 flex items-center justify-between gap-4">
        <motion.div {...show(1.1)} className="mono flex items-center gap-3 rounded-full border border-white/10 bg-ink/70 py-2 pl-3 pr-4 backdrop-blur">
          <span className="relative flex size-2.5">
            <span className="absolute inset-0 rounded-full bg-lime [animation:ping-soft_1.8s_ease-out_infinite]" />
            <span className="relative size-2.5 rounded-full bg-lime" />
          </span>
          <span className="hidden sm:inline">{profile.status}</span>
          <span className="sm:hidden">Open to work</span>
        </motion.div>
        <motion.p {...show(1.2)} className="mono text-right text-mute">
          {profile.location}<br className="sm:hidden" /> <span className="hidden sm:inline">·</span> Portfolio ’26
        </motion.p>
      </div>

      {/* stage */}
      <motion.div style={{ y: stageY }} className="relative mx-auto mt-4 h-[62svh] min-h-[430px] w-full max-w-[1500px] flex-1 md:mt-2 md:min-h-[480px]">
        <h1 id="hero-title" className="sr-only">{profile.name} — {profile.role}</h1>

        {/* rings */}
        <motion.div aria-hidden initial={{ scale: 0.6, opacity: 0 }} animate={ready ? { scale: 1, opacity: 1 } : {}} transition={{ duration: 1.6, ease, delay: 0.2 }} className="absolute bottom-0 left-1/2 aspect-square h-[88%] -translate-x-1/2 translate-y-[12%] md:left-[66%]">
          <div className="absolute inset-0 rounded-full border border-white/10" />
          <div className="absolute inset-[9%] rounded-full border border-lime/30" />
          <div className="spin-slow absolute inset-[-4%] rounded-full border border-dashed border-white/15" />
        </motion.div>

        {/* PIYUSH — behind portrait */}
        <motion.div style={{ x: nameL }} className="absolute left-0 top-[1%] z-[5] md:top-[2%]">
          <motion.div style={{ x: pn1 }}>
            <Word text={profile.first} ready={ready} delay={0.35} className="text-[clamp(3.6rem,21vw,20rem)] md:text-[clamp(6rem,15.5vw,18rem)]" />
          </motion.div>
        </motion.div>

        {/* portrait */}
        <motion.div style={{ x: px }} className="absolute inset-x-0 bottom-0 z-10 flex h-[84%] justify-center md:h-full md:justify-start md:pl-[calc(60%-11.5vh)] xl:pl-[calc(58%-14vh)]">
          <motion.div
            className="h-full"
            initial={{ clipPath: 'inset(100% 0 0 0)', y: 40 }}
            animate={ready ? { clipPath: 'inset(0% 0 0 0)', y: 0 } : {}}
            transition={{ duration: 1.4, ease, delay: 0.25 }}
          >
            <img src="portrait.webp" alt="Portrait of Piyush Jangir wearing a dark quilted jacket, a backpack strap over his shoulder" width={568} height={898} fetchPriority="high" className="h-full w-auto select-none object-contain object-bottom contrast-[1.05]" draggable={false} />
          </motion.div>
        </motion.div>

        {/* JANGIR — in front */}
        <motion.div style={{ x: nameR }} className="absolute bottom-[1%] right-0 z-20 md:bottom-[-1%]">
          <motion.div style={{ x: pn2 }}>
            <Word text={profile.last} ready={ready} delay={0.55} className="text-[clamp(3.6rem,21vw,20rem)] md:text-[clamp(6rem,15.5vw,18rem)]" />
          </motion.div>
        </motion.div>

        {/* floating UI */}
        <Float mx={mx} my={my} depth={16} className="left-0 top-[44%] md:left-[1%] md:top-[36%]" dur={5.5}>
          <motion.div {...show(1.4)} className="rounded-2xl border border-white/10 bg-ink/80 p-3 backdrop-blur-md md:p-4">
            <div className="mono mb-2 flex items-center gap-1.5 text-mute"><span className="size-1.5 rounded-full bg-lime" />now exploring</div>
            <div className="font-mono text-[0.7rem] leading-relaxed text-paper/90 md:text-xs">
              <span className="text-lime">&gt;&gt;</span> import torch<br />
              <span className="text-lime">&gt;&gt;</span> model.fit(<span className="text-mute">data</span>)
            </div>
          </motion.div>
        </Float>
        <Float mx={mx} my={my} depth={26} className="right-0 top-[30%] md:right-[1%] md:top-[30%]" dur={6.5} delay={0.8}>
          <motion.div {...show(1.55)} className="flex flex-col items-end gap-2">
            {['Python', 'TensorFlow', 'React'].map((t, i) => (
              <span key={t} className={`mono rounded-full border border-white/15 bg-ink/80 px-3 py-1.5 backdrop-blur-md ${i === 1 ? 'bg-lime !text-ink border-lime' : ''}`}>{t}</span>
            ))}
          </motion.div>
        </Float>
        <Float mx={mx} my={my} depth={12} className="left-[2%] top-[66%] hidden md:block" dur={7} delay={1.4}>
          <motion.div {...show(1.7)} className="mono flex items-center gap-2 rounded-full border border-white/10 bg-ink/80 px-4 py-2 backdrop-blur-md">
            <span className="text-lime">◐</span> NLP · CNN · LSTM
          </motion.div>
        </Float>
      </motion.div>

      {/* bottom row */}
      <div className="relative z-40 mt-6 grid items-end gap-6 md:mt-4 md:grid-cols-[1.1fr_auto_auto] md:gap-10">
        <motion.p {...show(1.3)} className="max-w-md text-base leading-snug text-paper/80 md:text-lg">
          <span className="font-semibold text-paper">{profile.tagline}</span> {profile.intro}
        </motion.p>
        <motion.div {...show(1.45)} className="flex flex-wrap items-center gap-3">
          <Magnetic>
            <a href="#work" onClick={(e) => { e.preventDefault(); scrollToId('work') }} data-cursor="" className="group flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-bold text-ink transition-transform hover:scale-[1.03]">
              View selected work
              <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href={profile.resume} download className="group flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-lime hover:text-lime">
              <Download className="size-4" /> Résumé
            </a>
          </Magnetic>
        </motion.div>
        <motion.button
          {...show(1.6)}
          onClick={() => scrollToId('about')}
          className="mono flex items-center gap-3 text-mute transition-colors hover:text-lime"
          aria-label="Scroll to About section"
        >
          Scroll
          <span className="relative block h-12 w-px overflow-hidden bg-white/15">
            <span className="absolute inset-x-0 top-0 h-full bg-lime [animation:scroll-line_2s_cubic-bezier(.7,0,.3,1)_infinite]" />
          </span>
        </motion.button>
      </div>
    </section>
  )
}
