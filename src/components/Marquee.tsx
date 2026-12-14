import { Fragment } from 'react'

export default function Marquee({
  items,
  speed = 36,
  reverse = false,
  className = '',
  outline = false,
}: {
  items: string[]
  speed?: number
  reverse?: boolean
  className?: string
  outline?: boolean
}) {
  const row = (k: string) => (
    <div className="flex shrink-0 items-center" aria-hidden={k === 'b'}>
      {items.map((t, i) => (
        <Fragment key={i}>
          <span
            className={`display px-6 md:px-10 ${outline && i % 2 ? 'text-transparent [-webkit-text-stroke:1.5px_var(--color-paper)]' : ''}`}
          >
            {t}
          </span>
          <span className="text-lime text-[0.5em] leading-none">✦</span>
        </Fragment>
      ))}
    </div>
  )
  return (
    <div className={`marquee overflow-hidden whitespace-nowrap ${className}`} role="presentation">
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`} style={{ ['--dur' as string]: `${speed}s` }}>
        {row('a')}
        {row('b')}
      </div>
    </div>
  )
}
