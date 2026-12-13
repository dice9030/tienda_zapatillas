import { forwardRef, useLayoutEffect, useRef } from 'react'
import { DROPS, type Drop } from '../../data/drops'
import { fmt, pad2 } from '../../lib/format'

/**
 * Ajusta el título del modelo según su longitud: lo reduce hasta que entra
 * en el ancho disponible sin pasar de 2 líneas (en móvil, 1 línea si se puede
 * leer a ≥ 24 px). Evita que nombres largos como "ZOOMX INVINCIBLE 3"
 * empujen los stats contra el precio o contra la zapatilla.
 */
function fitModel(el: HTMLElement) {
  el.style.fontSize = ''
  const mobile = innerWidth < 768
  let size = parseFloat(getComputedStyle(el).fontSize)
  const minSize = mobile ? 24 : 26
  const maxLines = mobile ? 1 : 2
  for (let k = 0; k < 24; k++) {
    const lines = Math.round(el.offsetHeight / (size * .9))
    const tooWide = el.scrollWidth > el.clientWidth + 1
    if (lines <= maxLines && !tooWide) return
    if (size * .95 < minSize) break
    size *= .95
    el.style.fontSize = size.toFixed(1) + 'px'
  }
  // En móvil, si no entra en 1 línea al mínimo, se permiten 2
  if (mobile) {
    el.style.fontSize = ''
    size = parseFloat(getComputedStyle(el).fontSize)
    for (let k = 0; k < 24 && Math.round(el.offsetHeight / (size * .9)) > 2 && size * .95 >= minSize; k++) {
      size *= .95; el.style.fontSize = size.toFixed(1) + 'px'
    }
  }
}

interface Props { drop: Drop }

/** Columna de info del drop. Los elementos `.stg` entran escalonados. */
export const DropInfo = forwardRef<HTMLElement, Props>(function DropInfo({ drop }, ref) {
  const modelRef = useRef<HTMLHeadingElement>(null)
  const no = pad2(DROPS.indexOf(drop) + 1)

  useLayoutEffect(() => {
    const el = modelRef.current!
    fitModel(el)
    const onResize = () => fitModel(el)
    addEventListener('resize', onResize)
    document.fonts?.ready.then(() => { if (el.isConnected) fitModel(el) })
    return () => removeEventListener('resize', onResize)
  }, [drop])

  return (
    <section ref={ref} className="intro" aria-live="polite" aria-label="Drop actual">
      <p className="eyebrow stg"><i />{drop.brand} · DROP {no}</p>
      <h2 ref={modelRef} className="model">
        {drop.name.map((n) => <span key={n} className="stg">{n}</span>)}
      </h2>
      <p className="sub stg">{drop.sub}</p>
      <ul className="stats">
        {drop.stats.map(([v, l]) => <li key={l} className="stg"><b>{v}</b><small>{l}</small></li>)}
      </ul>
      <p className="price stg">
        <small>Precio</small>
        <strong>{fmt(drop.price)}</strong>
        {drop.was && <s aria-label={`Antes ${fmt(drop.was)}`}>{fmt(drop.was)}</s>}
      </p>
    </section>
  )
})
