import { memo, useEffect, useLayoutEffect, useRef } from 'react'
import { EASE_OUT } from '../../lib/spring'

interface Props {
  word: string
  enter: 'intro' | 'enter' | 'none'
  leaving: boolean
  reduced: boolean
  onGone: () => void
}

/** La palabra se ajusta al ancho: ~92 % en desktop, ~104 % en móvil (se recorta como en el video). */
function fitWord(el: HTMLElement) {
  const w0 = innerWidth, mobile = w0 < 768, maxVw = mobile ? 30 : w0 < 1280 ? 21 : 19.5
  el.style.fontSize = '100px'
  const w = el.offsetWidth || 1, target = w0 * (mobile ? 1.04 : .92)
  el.style.fontSize = Math.min(maxVw * w0 / 100, target / w * 100).toFixed(1) + 'px'
}

export const WordLayer = memo(function WordLayer({ word, enter, leaving, reduced, onGone }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const el = ref.current!
    fitWord(el)
    const onResize = () => fitWord(el)
    addEventListener('resize', onResize)
    document.fonts?.ready.then(() => { if (el.isConnected) fitWord(el) })
    let anim: Animation | null = null
    if (enter === 'intro') {
      anim = el.animate([{ transform: 'translateY(24%)', filter: 'blur(22px)', opacity: 0 }, { transform: 'none', filter: 'blur(0)', opacity: 1 }],
        { duration: 1100, delay: 750, easing: EASE_OUT, fill: 'backwards' })
    } else if (enter === 'enter') {
      anim = reduced
        ? el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 })
        : el.animate([{ transform: 'translateY(26%)', filter: 'blur(20px)', opacity: 0 }, { transform: 'translateY(0)', filter: 'blur(0)', opacity: 1 }],
          { duration: 900, delay: 340, easing: EASE_OUT, fill: 'backwards' })
    }
    return () => { removeEventListener('resize', onResize); anim?.cancel() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Sale hacia arriba, desfasada ~100 ms respecto a la zapatilla
  useEffect(() => {
    if (!leaving) return
    if (reduced) { onGone(); return }
    const out = ref.current!.animate(
      [{ transform: 'translateY(0)', filter: 'blur(0)', opacity: 1 }, { transform: 'translateY(-22%)', filter: 'blur(18px)', opacity: 0 }],
      { duration: 560, delay: 100, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' })
    out.onfinish = onGone
    return () => { out.onfinish = null; out.cancel() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaving])

  return <p ref={ref} className="word">{word}</p>
})
