import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { skills } from '../data'
import { SectionLabel, TextReveal } from './Reveal'
import Marquee from './Marquee'

export default function Skills() {
  const [active, setActive] = useState(1)
  const cur = skills[active]
  return (
    <section id="skills" className="relative py-28 md:py-44" aria-labelledby="skills-h">
      <div className="px-5 md:px-10">
        <SectionLabel no="03">Technical skills</SectionLabel>
        <h2 id="skills-h" className="display mt-10 text-[clamp(3rem,10vw,10rem)]">
          <TextReveal text="Tools of" /><TextReveal text="the trade" accent={['trade']} delay={0.12} />
        </h2>
      </div>

      <div className="mt-16 grid gap-10 px-5 md:mt-24 md:px-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div role="tablist" aria-label="Skill categories" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
          {skills.map((s, i) => (
            <button
              key={s.name}
              role="tab"
              aria-selected={i === active}
              aria-controls="skill-panel"
              onMouseEnter={() => window.matchMedia('(hover:hover)').matches && setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              data-cursor=""
              className={`group relative flex shrink-0 items-baseline gap-3 whitespace-nowrap rounded-full border px-5 py-3 text-left transition-colors lg:rounded-none lg:border-x-0 lg:border-b lg:border-t-0 lg:px-0 lg:py-4 ${i === active ? 'border-lime bg-lime text-ink lg:bg-transparent lg:text-lime' : 'border-white/15 lg:border-line text-paper/60 hover:text-paper'}`}
            >
              <span className="mono opacity-70 lg:text-inherit">0{i + 1}</span>
              <span className="text-lg font-extrabold uppercase tracking-tight lg:text-[clamp(1.8rem,3.6vw,3.2rem)] lg:leading-none lg:transition-transform lg:duration-500 lg:group-hover:translate-x-3">{s.name}</span>
              <span className="mono ml-auto hidden opacity-60 lg:block">{s.items.length}</span>
            </button>
          ))}
        </div>

        <div id="skill-panel" role="tabpanel" className="relative min-h-[18rem] rounded-[2rem] border border-line bg-ink-2 p-6 md:p-10 lg:sticky lg:top-28 lg:self-start">
          <div className="mono mb-6 flex items-center justify-between text-mute">
            <span>{cur.name}</span><span className="text-lime">{cur.items.length} items</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.ul
              key={cur.name}
              className="flex flex-wrap gap-2.5"
              initial="h"
              animate="s"
              exit="x"
              variants={{ s: { transition: { staggerChildren: 0.035 } }, x: { transition: { staggerChildren: 0.01 } } }}
            >
              {cur.items.map((t) => (
                <motion.li
                  key={t}
                  variants={{ h: { opacity: 0, y: 18, scale: 0.9 }, s: { opacity: 1, y: 0, scale: 1 }, x: { opacity: 0, y: -8 } }}
                  whileHover={{ y: -4, backgroundColor: '#c6ff3d', color: '#0a0a0a' }}
                  className="rounded-full border border-white/15 px-4 py-2 text-base font-medium md:px-5 md:py-2.5 md:text-xl"
                >
                  {t}
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-24 space-y-2 md:mt-36">
        <Marquee items={['Python', 'TensorFlow', 'PyTorch', 'React', 'Node.js', 'AWS', 'SQL', 'NLP']} className="text-[clamp(3rem,8vw,7rem)]" outline speed={45} />
        <Marquee items={['Scikit-learn', 'Pandas', 'MongoDB', 'Power BI', 'Generative AI', 'LSTM', 'Express']} className="text-[clamp(3rem,8vw,7rem)]" outline reverse speed={55} />
      </div>
    </section>
  )
}
