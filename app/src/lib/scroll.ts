import { isReducedNow } from '../hooks/useReducedMotion'

/** Desplaza la página hasta la sección con ese id ("top" = arriba del todo). */
export function scrollToId(id: string) {
  const behavior: ScrollBehavior = isReducedNow() ? 'auto' : 'smooth'
  if (id === 'top') { window.scrollTo({ top: 0, behavior }); return }
  const el = document.getElementById(id)
  if (!el) return
  const navH = window.innerWidth < 768 ? 60 : 68
  const top = el.getBoundingClientRect().top + window.scrollY - (id === 'marcas' ? 0 : navH)
  window.scrollTo({ top, behavior })
}
