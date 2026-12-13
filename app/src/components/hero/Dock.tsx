import { forwardRef } from 'react'
import { DROPS, imgSm } from '../../data/drops'
import { pad2 } from '../../lib/format'

interface Props {
  index: number
  onGo: (i: number, dir?: number) => void
}

export const Dock = forwardRef<HTMLDivElement, Props>(function Dock({ index, onGo }, ref) {
  return (
    <div ref={ref} className="dock">
      <div className="thumbs-wrap">
        <button className="arrow" aria-label="Drop anterior" onClick={() => onGo(index - 1, -1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
        </button>
        <ul className="thumbs">
          {DROPS.map((d, i) => (
            <li key={d.id}>
              <button
                className="thumb"
                aria-label={`Ver drop ${d.word}: ${d.brand} ${d.name.join(' ')}`}
                aria-current={i === index}
                onClick={() => onGo(i)}
                style={{
                  ['--tilt' as string]: `${d.tilt ?? -8}deg`,
                  background: `radial-gradient(circle at 50% 40%, ${d.theme.bg1}, ${d.theme.bg3})`,
                }}
              >
                <span className="disc">
                  <img src={imgSm(d.img)} alt="" width={200} height={113} loading="lazy" decoding="async" />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <button className="arrow" aria-label="Drop siguiente" onClick={() => onGo(index + 1, 1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </div>
      <p className="hint">
        <span><b>{pad2(index + 1)}</b> / {pad2(DROPS.length)}</span>
        <span>Desliza o usa la rueda para cambiar de par</span>
      </p>
    </div>
  )
})
