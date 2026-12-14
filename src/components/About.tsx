import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { facts, profile } from '../data'
import { FadeUp, ImageReveal, ScrollWords, SectionLabel } from './Reveal'

function Badge() {
  return (
    <div className="absolute -right-4 -top-8 z-10 size-28 md:-right-6 md:-top-12 md:size-36" aria-hidden>
      <div className="spin-slow size-full">
        <svg viewBox="0 0 120 120" className="size-full">
          <defs><path id="c" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
          <text className="fill-paper" style={{ fontFamily: 'var(--font-mono)', fontSize: 9.4, letterSpacing: '0.26em', textTransform: 'uppercase' }}>
            <textPath href="#c">AI / ML • Full-Stack • Python •</textPath>
          </text>
        </svg>
      </div>
      <div className="absolute inset-[30%] grid place-items-center rounded-full bg-lime text-ink">
        <span className="text-xl font-extrabold">✦</span>
      </div>
    </div>
  )
}

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [60, -80])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40])

  return (
    <section id="about" ref={ref} className="relative px-5 py-28 md:px-10 md:py-44" aria-labelledby="about-h">
      <SectionLabel no="01">About</SectionLabel>
      <h2 id="about-h" className="sr-only">About {profile.name}</h2>

      <div className="mt-12 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-10">
        <motion.div style={{ y: textY }} className="lg:col-span-8">
          <ScrollWords
            text={profile.statement}
            className="text-[clamp(1.9rem,5.4vw,5rem)] font-bold leading-[1.04] tracking-tight"
          />
          <FadeUp delay={0.1} className="mt-14 max-w-xl text-lg leading-relaxed text-paper/70">
            <p>
              I’m currently building my skills across AI/ML engineering, programming and data-driven problem solving — with a strong
              willingness to learn and adapt as the field moves. I’m looking for an entry-level opportunity where I can apply what I know,
              pick up industry-relevant skills, and contribute to projects that matter.
            </p>
          </FadeUp>

          <dl className="mt-14 grid grid-cols-1 border-t border-line sm:grid-cols-2">
            {facts.map((f, i) => (
              <FadeUp key={f.k} delay={i * 0.07} className="border-b border-line py-5 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6">
                <dt className="mono text-mute">{f.k}</dt>
                <dd className="mt-1.5 text-lg font-semibold">{f.v}</dd>
              </FadeUp>
            ))}
          </dl>
        </motion.div>

        <motion.div style={{ y: imgY }} className="relative mx-auto w-full max-w-sm lg:col-span-4 lg:mt-24 lg:max-w-none">
          <Badge />
          <ImageReveal className="relative aspect-[4/5] rounded-3xl bg-ink-3" >
            <img src="about.webp" alt="Piyush Jangir looking up beside a colonnade, with a backpack on" loading="lazy" width={800} height={800} className="size-full object-cover object-[50%_70%] grayscale-[0.25] transition duration-700 hover:grayscale-0" />
          </ImageReveal>
          <p className="mono mt-4 flex justify-between text-mute"><span>Fig. 01</span><span>{profile.location}</span></p>
        </motion.div>
      </div>
    </section>
  )
}
