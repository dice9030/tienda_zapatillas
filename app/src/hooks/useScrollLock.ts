import { useEffect } from 'react'

let locks = 0
/** Bloquea el scroll del documento mientras `active` sea true (compensa la barra). */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    const html = document.documentElement
    if (locks++ === 0) {
      const sb = window.innerWidth - html.clientWidth
      html.style.overflow = 'hidden'
      if (sb > 0) html.style.paddingRight = sb + 'px'
    }
    return () => {
      if (--locks === 0) { html.style.overflow = ''; html.style.paddingRight = '' }
    }
  }, [active])
}
