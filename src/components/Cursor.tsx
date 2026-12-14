import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState('')
  const [hover, setHover] = useState(false)
  const [down, setDown] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 })
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 })

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)
    document.body.classList.add('has-cursor')
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as HTMLElement | null
      const tagged = t?.closest?.('[data-cursor]') as HTMLElement | null
      setLabel(tagged?.dataset.cursor ?? '')
      setHover(!!t?.closest?.('a,button,[role="tab"],input,textarea'))
    }
    const dn = () => setDown(true)
    const up = () => setDown(false)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', dn)
    window.addEventListener('pointerup', up)
    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', dn)
      window.removeEventListener('pointerup', up)
    }
  }, [x, y])

  if (!enabled) return null
  const big = !!label
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[120] size-2 rounded-full bg-lime"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: big ? 0 : down ? 0.6 : 1 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[119] grid place-items-center rounded-full border border-lime/70 text-ink"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: big ? 92 : hover ? 56 : 34,
          height: big ? 92 : hover ? 56 : 34,
          backgroundColor: big ? '#c6ff3d' : hover ? 'rgba(198,255,61,0.18)' : 'rgba(198,255,61,0)',
          scale: down ? 0.88 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      >
        <span className="mono !text-[0.62rem] font-medium">{label}</span>
      </motion.div>
    </>
  )
}
