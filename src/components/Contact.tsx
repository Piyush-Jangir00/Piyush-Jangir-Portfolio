import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, Copy, Phone } from 'lucide-react'
import { profile, socials } from '../data'
import { scrollToId } from '../lib/scroll'
import { GitHubIcon, LinkedInIcon } from './Icons'
import { FadeUp, SectionLabel, TextReveal } from './Reveal'
import Magnetic from './Magnetic'
import Marquee from './Marquee'

function useClock() {
  const [t, setT] = useState('')
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true, timeZone: profile.timezone }).format(new Date()))
    f()
    const id = setInterval(f, 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const time = useClock()
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email) } catch { /* clipboard blocked */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="relative overflow-hidden px-5 pb-8 pt-28 md:px-10 md:pt-44" aria-labelledby="contact-h">
      <SectionLabel no="07">Contact</SectionLabel>
      <h2 id="contact-h" className="display mt-10 text-[clamp(3.2rem,12.5vw,13rem)]">
        <TextReveal text="Let’s build" /><br />
        <TextReveal text="something" delay={0.12} /><TextReveal text="smart." accent={['smart']} delay={0.22} />
      </h2>

      <div className="mt-16 grid items-center gap-12 md:mt-24 lg:grid-cols-[1fr_auto]">
        <FadeUp className="max-w-xl">
          <p className="text-xl leading-snug text-paper/75 md:text-2xl">
            I’m looking for an entry-level AI/ML opportunity — and I’m happy to talk about projects, internships or ideas worth building.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="break-all text-xl font-bold underline decoration-lime decoration-2 underline-offset-8 transition-colors hover:text-lime md:text-3xl">
              {profile.email}
            </a>
            <button onClick={copy} aria-label="Copy email address" className="mono flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 transition-colors hover:border-lime hover:text-lime">
              {copied ? <><Check className="size-3.5" /> Copied</> : <><Copy className="size-3.5" /> Copy</>}
            </button>
          </div>
          <div className="mono mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-mute">
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-lime"><Phone className="size-3.5" /> {profile.phone}</a>
            <span>{profile.location} · <span className="tabular-nums text-paper">{time}</span> IST</span>
          </div>
        </FadeUp>

        <div className="flex justify-center lg:pr-10">
          <Magnetic strength={0.4}>
            <motion.a
              href={`mailto:${profile.email}?subject=Hello%20Piyush`}
              data-cursor=""
              whileTap={{ scale: 0.96 }}
              className="group relative grid size-48 place-items-center rounded-full bg-lime text-ink md:size-60"
            >
              <span className="absolute inset-0 rounded-full border border-lime [animation:ping-soft_3s_ease-out_infinite]" aria-hidden />
              <span className="flex flex-col items-center gap-1 text-center text-xl font-extrabold uppercase leading-none tracking-tight md:text-2xl">
                Say hello
                <ArrowUpRight className="size-8 transition-transform duration-500 group-hover:rotate-45 md:size-10" />
              </span>
            </motion.a>
          </Magnetic>
        </div>
      </div>

      <div className="mt-24 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8 md:mt-36">
        <ul className="flex flex-wrap gap-3">
          {socials.map((s) => (
            <li key={s.label}>
              {s.href ? (
                <a href={s.href} target="_blank" rel="noreferrer" className="mono flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 transition-colors hover:border-lime hover:bg-lime hover:text-ink">
                  {s.icon === 'linkedin' ? <LinkedInIcon className="size-4" /> : <GitHubIcon className="size-4" />} {s.label}
                </a>
              ) : (
                <span className="mono flex items-center gap-2 rounded-full border border-dashed border-white/20 px-4 py-2.5 text-mute" title="Add your link in src/data.ts">
                  {s.icon === 'github' ? <GitHubIcon className="size-4" /> : <LinkedInIcon className="size-4" />} [{s.label} link]
                </span>
              )}
            </li>
          ))}
        </ul>
        <button onClick={() => scrollToId('home')} className="mono group flex items-center gap-2 text-mute transition-colors hover:text-lime">
          Back to top <span className="grid size-10 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-lime"><ArrowUp className="size-4" /></span>
        </button>
      </div>

      <Marquee items={[profile.name, 'AI / ML', 'New Delhi', 'Open to work']} className="mt-16 text-[clamp(3rem,9vw,8rem)] text-paper/10" speed={50} />
      <p className="mono mt-6 flex flex-wrap justify-between gap-2 text-mute">
        <span>© 2026 {profile.name}</span>
        <span>Designed &amp; built with React · TypeScript · Tailwind · Motion</span>
      </p>
    </section>
  )
}
