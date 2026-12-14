import { useState } from 'react'
import { motion } from 'framer-motion'
import { process as steps } from '../data'
import { SectionLabel, TextReveal } from './Reveal'
import { useMedia } from '../lib/hooks'

export default function Process() {
  const [active, setActive] = useState(0)
  const wide = useMedia('(min-width: 900px)')
  return (
    <section id="process" className="bg-lime px-5 py-28 text-ink md:px-10 md:py-40" aria-labelledby="process-h">
      <div className="mono flex items-center gap-3 text-ink/70">
        <span className="font-semibold text-ink">(05)</span><span className="h-px w-10 bg-ink/30" /><span>Creative process</span>
      </div>
      <h2 id="process-h" className="display mt-10 text-[clamp(3rem,10vw,10rem)]">
        <TextReveal text="How I" /><TextReveal text="work" delay={0.1} />
      </h2>

      <div className="mt-16 flex flex-col gap-3 md:mt-24 lg:h-[30rem] lg:flex-row">
        {steps.map((s, i) => {
          const on = !wide || i === active
          return (
            <motion.div
              key={s.n}
              layout
              onMouseEnter={() => wide && window.matchMedia('(hover:hover)').matches && setActive(i)}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex={0}
              data-cursor=""
              animate={{ flexGrow: wide ? (i === active ? 3.2 : 1) : 1 }}
              transition={{ type: 'spring', stiffness: 170, damping: 26 }}
              className={`relative flex min-w-0 basis-0 flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 md:p-8 ${i === active || !wide ? 'bg-ink text-paper' : 'bg-ink/[0.07] text-ink hover:bg-ink/[0.12]'}`}
              style={{ flexBasis: wide ? 0 : 'auto' }}
            >
              <div className="flex items-start justify-between">
                <span className={`mono ${on ? 'text-lime' : ''}`}>Step {s.n}</span>
                <span className={`grid size-9 place-items-center rounded-full text-lg transition-transform duration-500 ${on ? 'rotate-45 bg-lime text-ink' : 'bg-ink text-lime'}`}>+</span>
              </div>
              <div className="mt-10">
                <h3 className={`display ${wide && i !== active ? "text-[clamp(1.8rem,2.8vw,2.8rem)] [writing-mode:vertical-rl] rotate-180 self-start" : "text-[clamp(2.4rem,5vw,5rem)]"}`}>{s.t}</h3>
                <motion.p
                  initial={false}
                  animate={{ opacity: on ? 1 : 0, height: on || !wide ? 'auto' : 0 }}
                  transition={{ duration: 0.45, delay: on ? 0.12 : 0 }}
                  className="mt-4 max-w-sm overflow-hidden text-paper/70"
                >
                  {s.d}
                </motion.p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
