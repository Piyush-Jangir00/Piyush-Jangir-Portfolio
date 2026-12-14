import Lenis from 'lenis'

let lenis: Lenis | null = null
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initScroll() {
  if (reduced()) return () => {}
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 })
  let raf = 0
  const loop = (t: number) => {
    lenis?.raf(t)
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
  }
}
export const stopScroll = () => (lenis ? lenis.stop() : (document.documentElement.style.overflow = 'hidden'))
export const startScroll = () => (lenis ? lenis.start() : (document.documentElement.style.overflow = ''))
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { duration: 1.5, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
  else el.scrollIntoView({ behavior: 'smooth' })
}
