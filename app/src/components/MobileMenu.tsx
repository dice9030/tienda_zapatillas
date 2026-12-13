import { useCallback, useRef } from 'react'
import { useUI } from '../context/UIContext'
import { NAV_LINKS } from '../data/site'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useScrollLock } from '../hooks/useScrollLock'
import { useNavGo } from '../hooks/useNavGo'

export function MobileMenu() {
  const ui = useUI()
  const navGo = useNavGo()
  const ref = useRef<HTMLElement>(null)
  const { setMenuOpen } = ui
  const close = useCallback(() => setMenuOpen(false), [setMenuOpen])
  useFocusTrap(ref, ui.menuOpen, close)
  useScrollLock(ui.menuOpen)

  return (
    <nav
      ref={ref}
      id="mobile-menu"
      className={'menu' + (ui.menuOpen ? ' on' : '')}
      aria-label="Menú móvil"
      aria-hidden={!ui.menuOpen}
      inert={!ui.menuOpen || undefined}
    >
      <button className="icon-btn" aria-label="Cerrar menú" onClick={close}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
      {NAV_LINKS.map((l) => (
        <a
          key={l.label}
          href={'#' + l.target}
          onClick={(e) => { e.preventDefault(); navGo(l.target, 'filter' in l ? l.filter : undefined) }}
        >
          {l.label}
        </a>
      ))}
    </nav>
  )
}
