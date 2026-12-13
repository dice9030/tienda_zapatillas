import { useEffect, useLayoutEffect, useRef } from 'react'
import type { DropId } from '../../data/drops'
import { FxEngine } from './fx/engine'

interface Props {
  theme: DropId
  /** Dirección del último cambio (1 siguiente, -1 anterior) */
  dir: number
  reduced: boolean
  /** false cuando el hero no está en pantalla: se pausa el bucle */
  active: boolean
}

/**
 * Canvas a pantalla completa del hero: partículas y flotantes por tema.
 * DPR limitado a 2, se pausa con la pestaña oculta o fuera de pantalla,
 * y con prefers-reduced-motion dibuja un único fotograma estático.
 */
export function ParticlesCanvas({ theme, dir, reduced, active }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const engine = useRef<FxEngine | null>(null)
  const first = useRef(true)
  const live = useRef({ active, reduced })
  useLayoutEffect(() => { live.current = { active, reduced } }, [active, reduced])

  // Montaje: motor, tamaño y puntero
  useEffect(() => {
    const cv = ref.current!
    const fx = new FxEngine(cv)
    engine.current = fx
    const parent = cv.parentElement!
    const ro = new ResizeObserver(() => {
      const r = parent.getBoundingClientRect()
      if (r.width && r.height) fx.resize(Math.round(r.width), Math.round(r.height))
    })
    ro.observe(parent)
    const onMove = (e: PointerEvent) => fx.setPointer(e.clientX, e.clientY)
    const onVis = () => {
      if (document.hidden) fx.stop()
      else if (live.current.active) fx.start()
    }
    addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    return () => {
      ro.disconnect()
      removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVis)
      fx.stop()
      engine.current = null
      first.current = true
    }
  }, [])

  // Cambio de tema
  useEffect(() => {
    const fx = engine.current
    if (!fx) return
    fx.setTheme(theme, dir, first.current)
    first.current = false
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme])

  // Movimiento reducido y visibilidad
  useEffect(() => {
    const fx = engine.current
    if (!fx) return
    fx.reduced = reduced
    if (active && !document.hidden) fx.start()
    else fx.stop()
    if (reduced) fx.renderStatic()
  }, [reduced, active])

  return <canvas ref={ref} className="fx" aria-hidden="true" />
}
