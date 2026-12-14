import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { timeline } from '../data'
import { SectionLabel, TextReveal } from './Reveal'

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 24 })

  return (
    <section id="journey" className="px-5 py-28 md:px-10 md:py-44" aria-labelledby="journey-h">
      <SectionLabel no="04">Experience timeline</SectionLabel>
      <h2 id="journey-h" className="display mt-10 text-[clamp(3rem,10vw,10rem)]">
        <TextReveal text="The" /><TextReveal text="journey" accent={['journey']} delay={0.1} />
      </h2>

      <div ref={ref} className="relative mx-auto mt-20 max-w-6xl md:mt-32">
        <div className="absolute bottom-0 left-[11px] top-0 w-px bg-line md:left-[calc(30%-0.5px)]" aria-hidden />
        <motion.div style={{ scaleY: fill }} className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-lime md:left-[calc(30%-0.5px)]" aria-hidden />

        <ol className="space-y-14 md:space-y-24">
          {timeline.map((t, i) => (
            <motion.li
              key={i}
              className="relative grid gap-3 pl-10 md:grid-cols-[30%_1fr] md:gap-0 md:pl-0"
              initial="off"
              whileInView="on"
              viewport={{ margin: '-42% 0px -42% 0px' }}
            >
              <motion.span
                variants={{ off: { scale: 1, backgroundColor: '#0a0a0a' }, on: { scale: 1.25, backgroundColor: '#c6ff3d' } }}
                className="absolute left-0 top-1 z-10 size-6 rounded-full border-2 border-lime md:left-[calc(30%-12px)]"
                aria-hidden
              />
              <div className="md:pr-14 md:text-right">
                <p className={`mono ${t.placeholder ? 'text-mute' : 'text-lime'}`}>{t.when}</p>
                <p className="mono mt-1 text-mute">{t.type}</p>
              </div>
              <motion.div
                variants={{ off: { opacity: 0.35, x: 0 }, on: { opacity: 1, x: 6 } }}
                transition={{ duration: 0.6 }}
                className="md:pl-14"
              >
                <h3 className={`text-[clamp(1.7rem,4vw,3.4rem)] font-extrabold leading-[0.98] tracking-tight ${t.next ? 'text-lime' : ''}`}>{t.title}</h3>
                <p className="mt-2 text-lg font-medium text-paper/80">{t.org}</p>
                <p className="mt-3 max-w-xl text-paper/60">{t.body}</p>
                {t.tags && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {t.tags.map((g) => <li key={g} className="mono rounded-full border border-white/15 px-3 py-1">{g}</li>)}
                  </ul>
                )}
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
