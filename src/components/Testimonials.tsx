import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { testimonials } from '../data'
import { FadeUp, SectionLabel, TextReveal } from './Reveal'
import Magnetic from './Magnetic'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const go = (d: number) => { setDir(d); setI((v) => (v + d + testimonials.length) % testimonials.length) }
  const t = testimonials[i]

  return (
    <section id="feedback" className="px-5 py-28 md:px-10 md:py-44" aria-labelledby="fb-h">
      <SectionLabel no="06">Client feedback</SectionLabel>
      <h2 id="fb-h" className="display mt-10 text-[clamp(3rem,10vw,10rem)]">
        <TextReveal text="Kind" /><TextReveal text="words" accent={['words']} delay={0.1} />
      </h2>

      <FadeUp className="mt-16 md:mt-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-ink-2 p-6 md:p-14">
          <Quote aria-hidden className="absolute right-6 top-6 size-16 text-lime/20 md:right-12 md:top-10 md:size-28" />
          <p className="mono mb-8 inline-block rounded-full border border-dashed border-lime/60 px-3 py-1 text-lime">Placeholder — no real quotes added yet</p>
          <div className="relative min-h-[14rem] md:min-h-[16rem]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={i}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => Math.abs(info.offset.x) > 80 && go(info.offset.x < 0 ? 1 : -1)}
                data-cursor="Drag"
              >
                <blockquote className="max-w-4xl text-[clamp(1.5rem,3.6vw,3.2rem)] font-bold leading-[1.1] tracking-tight">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-full border border-dashed border-white/30 text-mute">?</span>
                  <span><span className="block font-semibold">{t.name}</span><span className="mono text-mute">{t.role}</span></span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((_, k) => (
                <button key={k} role="tab" aria-selected={k === i} aria-label={`Testimonial ${k + 1}`} onClick={() => { setDir(k > i ? 1 : -1); setI(k) }} className="py-3">
                  <span className={`block h-1 rounded-full transition-all duration-500 ${k === i ? 'w-12 bg-lime' : 'w-5 bg-white/20'}`} />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <Magnetic strength={0.3}><button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full border border-white/20 transition-colors hover:border-lime hover:bg-lime hover:text-ink"><ArrowLeft className="size-5" /></button></Magnetic>
              <Magnetic strength={0.3}><button onClick={() => go(1)} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full border border-white/20 transition-colors hover:border-lime hover:bg-lime hover:text-ink"><ArrowRight className="size-5" /></button></Magnetic>
            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  )
}
