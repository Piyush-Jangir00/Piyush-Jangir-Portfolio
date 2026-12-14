import { useEffect, useMemo, useState } from 'react'
import { LayoutGroup, motion } from 'framer-motion'
import type { VisualKey } from '../data'

/* Each preview is a tiny looping illustration of the project's idea — decorative, not data. */

function Vision() {
  const labels = ['cat', 'dog', 'ship', 'car']
  const spots = [
    { x: 8, y: 10 }, { x: 52, y: 14 }, { x: 28, y: 48 }, { x: 62, y: 52 },
  ]
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % spots.length), 1700)
    return () => clearInterval(t)
  }, [])
  const cells = useMemo(() => Array.from({ length: 96 }, (_, k) => ({ d: (k * 137) % 31 / 10, o: 0.2 + ((k * 53) % 10) / 14 })), [])
  return (
    <div className="relative size-full overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-12 gap-[3px] p-3">
        {cells.map((c, k) => (
          <span key={k} className="rounded-[2px] bg-paper" style={{ opacity: c.o * 0.5, animation: `pulse-cell ${2.4 + c.d}s ease-in-out ${c.d}s infinite` }} />
        ))}
      </div>
      <motion.div
        className="absolute h-[38%] w-[34%] border-2 border-lime"
        animate={{ left: `${spots[i].x}%`, top: `${spots[i].y}%` }}
        transition={{ type: 'spring', stiffness: 90, damping: 16 }}
      >
        <span className="mono absolute -top-6 left-[-2px] bg-lime px-1.5 py-0.5 !text-[0.6rem] text-ink">class: {labels[i]}</span>
        {['-left-1 -top-1', '-right-1 -top-1', '-left-1 -bottom-1', '-right-1 -bottom-1'].map((p) => <i key={p} className={`absolute size-2 bg-lime ${p}`} />)}
      </motion.div>
    </div>
  )
}

function Story() {
  const emotions = ['joy', 'calm', 'wonder', 'nostalgia']
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % emotions.length), 2600)
    return () => clearInterval(t)
  }, [])
  const widths = [92, 78, 96, 60, 84, 40]
  return (
    <div className="flex size-full flex-col justify-between p-5">
      <div className="flex flex-wrap gap-2">
        {emotions.map((e, k) => (
          <span key={e} className={`mono rounded-full border px-3 py-1.5 transition-colors duration-500 ${k === i ? 'border-lime bg-lime text-ink' : 'border-white/15 text-mute'}`}>{e}</span>
        ))}
      </div>
      <div className="mono my-3 flex items-center gap-2 text-mute"><span className="h-px flex-1 bg-line" />detect → prompt → generate<span className="h-px flex-1 bg-line" /></div>
      <div key={i} className="space-y-2.5">
        {widths.map((w, k) => (
          <div key={k} className="h-2.5 rounded-full bg-paper/80" style={{ ['--w' as string]: `${w}%`, width: 0, animation: `type-bar 1.6s cubic-bezier(.2,.7,.2,1) ${k * 0.28}s forwards`, opacity: 1 - k * 0.1 }} />
        ))}
        <span className="inline-block h-4 w-1.5 bg-lime [animation:blink_1s_steps(1)_infinite]" />
      </div>
    </div>
  )
}

function Rank() {
  const [order, setOrder] = useState([0, 1, 2, 3])
  const base = [
    { n: 'Candidate A', w: [88, 54, 70, 36] },
    { n: 'Candidate B', w: [42, 90, 48, 72] },
    { n: 'Candidate C', w: [65, 40, 93, 58] },
    { n: 'Candidate D', w: [30, 66, 52, 95] },
  ]
  const [round, setRound] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setRound((r) => (r + 1) % 4), 2200)
    return () => clearInterval(t)
  }, [])
  useEffect(() => {
    setOrder([0, 1, 2, 3].sort((a, b) => base[b].w[round] - base[a].w[round]))
  }, [round])
  return (
    <div className="flex size-full flex-col justify-center gap-2.5 p-5">
      <div className="mono flex justify-between text-mute"><span>Job description ↔ resumes</span><span>ranked</span></div>
      <LayoutGroup>
        {order.map((idx, rank) => (
          <motion.div layout key={idx} transition={{ type: 'spring', stiffness: 160, damping: 20 }} className="flex items-center gap-3">
            <span className="mono w-4 text-lime">{rank + 1}</span>
            <div className="relative h-8 flex-1 overflow-hidden rounded-lg bg-white/5">
              <motion.div className={`h-full rounded-lg ${rank === 0 ? 'bg-lime' : 'bg-paper/25'}`} animate={{ width: `${base[idx].w[round]}%` }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} />
              <span className={`mono absolute left-3 top-1/2 -translate-y-1/2 !text-[0.62rem] ${rank === 0 ? 'text-ink' : 'text-paper'}`}>{base[idx].n}</span>
            </div>
          </motion.div>
        ))}
      </LayoutGroup>
    </div>
  )
}

function Graph() {
  const nodes = [0, 1, 2, 3, 4, 5].map((k) => {
    const a = (k / 6) * Math.PI * 2
    return { x: 50 + Math.cos(a) * 33, y: 50 + Math.sin(a) * 33 }
  })
  return (
    <div className="relative size-full">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet">
        <g style={{ transformOrigin: '50px 50px', animation: 'orbit 40s linear infinite' }}>
          {nodes.map((n, k) => (
            <line key={k} x1="50" y1="50" x2={n.x} y2={n.y} stroke="#c6ff3d" strokeOpacity={k % 2 ? 0.25 : 0.7} strokeWidth="0.4" strokeDasharray="2 2" style={{ animation: 'dash 1.2s linear infinite' }} />
          ))}
          {nodes.map((n, k) => (
            <g key={k}>
              <circle cx={n.x} cy={n.y} r={k % 2 ? 3 : 4.5} fill={k % 2 ? '#f2f2ec' : '#c6ff3d'} fillOpacity={k % 2 ? 0.55 : 1} />
              <circle cx={n.x} cy={n.y} r={k % 2 ? 3 : 4.5} fill="none" stroke="#c6ff3d" strokeWidth="0.3" style={{ transformOrigin: `${n.x}px ${n.y}px`, animation: `ping-soft 2.4s ease-out ${k * 0.4}s infinite` }} />
            </g>
          ))}
        </g>
        <circle cx="50" cy="50" r="8" fill="#0a0a0a" stroke="#f2f2ec" strokeWidth="0.6" />
        <text x="50" y="51.6" textAnchor="middle" fill="#f2f2ec" style={{ fontFamily: 'var(--font-mono)', fontSize: 4.2 }}>YOU</text>
      </svg>
    </div>
  )
}

export default function ProjectVisual({ kind }: { kind: VisualKey }) {
  return { vision: <Vision />, story: <Story />, rank: <Rank />, graph: <Graph /> }[kind]
}
