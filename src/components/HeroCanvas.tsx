import { useEffect, useRef } from 'react'

/** Interactive dot-field: dots flee and glow near the pointer (or a drifting ghost pointer on touch). */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, visible = true, lastMove = -1e9
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 }
    let gap = 38

    const resize = () => {
      const r = c.parentElement!.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width; h = r.height
      c.width = w * dpr; c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      gap = w < 640 ? 28 : 38
    }
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect()
      mouse.tx = e.clientX - r.left
      mouse.ty = e.clientY - r.top
      lastMove = performance.now()
    }
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw)
      if (!visible) return
      ctx.clearRect(0, 0, w, h)
      const idle = t - lastMove > 2500
      if (idle) {
        mouse.tx = w * (0.5 + 0.32 * Math.sin(t / 1900))
        mouse.ty = h * (0.5 + 0.28 * Math.sin(t / 1300 + 1))
      }
      mouse.x += (mouse.tx - mouse.x) * 0.14
      mouse.y += (mouse.ty - mouse.y) * 0.14
      const R = w < 640 ? 130 : 200
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const dx = x - mouse.x, dy = y - mouse.y
          const d = Math.hypot(dx, dy) || 1
          const f = d < R ? 1 - d / R : 0
          const push = f * f * 30
          const px = x + (dx / d) * push, py = y + (dy / d) * push
          const shimmer = 0.5 + 0.5 * Math.sin(t / 1400 + x * 0.012 + y * 0.01)
          const a = 0.1 + shimmer * 0.07 + f * 0.9
          ctx.fillStyle = f > 0.02 ? `rgba(198,255,61,${a})` : `rgba(242,242,236,${a})`
          ctx.beginPath()
          ctx.arc(px, py, 1 + f * 2.6, 0, 6.283)
          ctx.fill()
        }
      }
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(c.parentElement!)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(c)
    window.addEventListener('pointermove', move, { passive: true })
    if (reduce) { visible = true; draw(0); cancelAnimationFrame(raf) } else raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />
}
