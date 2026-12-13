import { memo, useEffect, useLayoutEffect, useRef } from 'react'
import type { Drop } from '../../data/drops'
import { EASE_OUT, SPRING } from '../../lib/spring'

interface Props {
  drop: Drop
  enter: 'intro' | 'enter' | 'none'
  leaving: boolean
  dir: number
  reduced: boolean
  onGone: () => void
}

/** Zapatilla del hero: sombra + rotación (tilt del drop) + tilt 3D + flotación. */
export const ShoeLayer = memo(function ShoeLayer({ drop, enter, leaving, dir, reduced, onGone }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const rotRef = useRef<HTMLDivElement>(null)
  const tilt = drop.tilt ?? -8

  // Entrada
  useLayoutEffect(() => {
    const el = ref.current!, rot = rotRef.current!
    const anims: Animation[] = []
    if (enter === 'intro') {
      anims.push(el.animate(
        [{ transform: 'translateY(22vh) scale(.88)', filter: 'blur(10px)', opacity: 0 }, { transform: 'none', filter: 'blur(0)', opacity: 1 }],
        { duration: 1100, delay: 250, easing: EASE_OUT, fill: 'backwards' }))
    } else if (enter === 'enter') {
      if (reduced) {
        anims.push(el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }))
      } else {
        anims.push(el.animate(
          [{ transform: `translateX(${42 * dir}vw)`, filter: 'blur(14px)', opacity: 0 }, { offset: .45, opacity: 1 }, { transform: 'translateX(0)', filter: 'blur(0)', opacity: 1 }],
          { duration: 980, delay: 140, easing: EASE_OUT, fill: 'backwards' }))
        const ns = Math.sign(-tilt) || 1
        anims.push(rot.animate(
          [{ transform: `rotate(${(dir > 0 ? 20 : -26) * ns}deg) scale(.85)` }, { transform: `rotate(${tilt}deg) scale(1)` }],
          { duration: SPRING.duration, delay: 140, easing: SPRING.easing, fill: 'backwards' }))
      }
    }
    return () => anims.forEach((a) => a.cancel())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Salida (con solapamiento: la nueva ya está entrando)
  useEffect(() => {
    if (!leaving) return
    const el = ref.current!, rot = rotRef.current!
    if (reduced) { onGone(); return }
    const out = el.animate(
      [{ transform: 'translateX(0)', filter: 'blur(0)', opacity: 1 }, { transform: `translateX(${-46 * dir}vw) scaleX(1.08)`, filter: 'blur(16px)', opacity: 0 }],
      { duration: 820, easing: 'cubic-bezier(.55,0,.8,.25)', fill: 'forwards' })
    const os = Math.sign(-tilt) || 1
    const r = rot.animate(
      [{ transform: `rotate(${tilt}deg)` }, { transform: `rotate(${(dir > 0 ? -15 : 4) * os}deg) scale(.92)` }],
      { duration: 820, easing: 'ease-in', fill: 'forwards' })
    out.onfinish = onGone
    return () => { out.onfinish = null; out.cancel(); r.cancel() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaving])

  return (
    <div ref={ref} className="shoe" data-leaving={leaving || undefined} style={{ ['--tilt' as string]: `${tilt}deg` }}>
      <div className="shoe-shadow" />
      <div ref={rotRef} className="shoe-rot">
        <div className="shoe-tilt">
          <div className="shoe-float">
            <img
              src={drop.img}
              alt={leaving ? '' : `${drop.brand} ${drop.name.join(' ')}, drop ${drop.word}`}
              width={1600}
              height={900}
              fetchPriority="high"
              decoding="async"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </div>
  )
})
