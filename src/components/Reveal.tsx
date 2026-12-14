import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

/** Splits text into words that rise out of a mask, staggered. */
export function TextReveal({
  text,
  className = '',
  delay = 0,
  as: Tag = 'span',
  accent = [],
}: {
  text: string
  className?: string
  delay?: number
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p'
  accent?: string[]
}) {
  const MotionTag = motion[Tag] as typeof motion.span
  return (
    <MotionTag
      className={`inline-block ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`inline-block will-change-transform ${accent.includes(w.replace(/[.,]/g, '')) ? 'text-lime' : ''}`}
            variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: 0, rotate: 0, transition: { duration: 1, ease } } }}
          >
            {w}
            {'\u00A0'}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}

/** Fade + lift for any block. */
export function FadeUp({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Clip-path image reveal with settle-scale. */
export function ImageReveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.3, ease, delay }}
    >
      <motion.div
        className="size-full"
        initial={{ scale: 1.35 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 1.8, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const color = useTransform(progress, range, ['#6a6a66', '#f2f2ec'])
  return (
    <motion.span style={{ opacity, color }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  )
}

/** Paragraph whose words light up as you scroll. */
export function ScrollWords({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} word={w} range={[i / words.length, (i + 1) / words.length]} progress={scrollYProgress} />
      ))}
    </p>
  )
}

export function SectionLabel({ no, children }: { no: string; children: ReactNode }) {
  return (
    <FadeUp className="mono flex items-center gap-3 text-mute">
      <span className="text-lime">({no})</span>
      <span className="h-px w-10 bg-line" />
      <span>{children}</span>
    </FadeUp>
  )
}
