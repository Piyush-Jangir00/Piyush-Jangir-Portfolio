import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data'

export default function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dur = reduce ? 300 : 1700
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setLeaving(true), 150)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-lime p-5 text-ink md:p-10"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      animate={{ clipPath: leaving ? 'inset(0 0 100% 0)' : 'inset(0 0 0% 0)' }}
      transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => leaving && onDone()}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="mono flex justify-between">
        <span>{profile.name}</span>
        <span>Portfolio © 2026</span>
      </div>
      <div className="flex items-end justify-between">
        <div className="display text-[clamp(6rem,30vw,22rem)] tabular-nums">{String(n).padStart(2, '0')}</div>
        <div className="mono mb-3 max-w-[10rem] text-right">Loading {profile.role}</div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-ink/15">
        <div className="h-full bg-ink" style={{ width: `${n}%` }} />
      </div>
    </motion.div>
  )
}
