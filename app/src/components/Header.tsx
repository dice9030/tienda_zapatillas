import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useCart } from '../context/CartContext'
import { useUI } from '../context/UIContext'
import { useNavGo } from '../hooks/useNavGo'
import { NAV_LINKS, SITE } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { PLAY_INTRO } from '../lib/env'
import { EASE_OUT } from '../lib/spring'
import { LogoMark } from './Logo'

const SECTION_IDS = ['top', 'marcas', 'mas-vendidos', 'envios', 'contacto']

export function Header() {
  const cart = useCart()
  const ui = useUI()
  const reduced = useReducedMotion()
  const navGo = useNavGo()
  const active = useActiveSection(SECTION_IDS)
  const [solid, setSolid] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const countRef = useRef<HTMLElement>(null)
  const prevCount = useRef(cart.count)

  useLayoutEffect(() => {
    if (!PLAY_INTRO || !ref.current) return
    const a = ref.current.animate([{ transform: 'translateY(-100%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 800, easing: EASE_OUT, fill: 'backwards' })
    return () => a.cancel()
  }, [])

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // El contador del carrito "salta" cuando cambia
  useEffect(() => {
    if (cart.count !== prevCount.current && countRef.current && !reduced) {
      countRef.current.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 450, easing: 'ease-out' })
    }
    prevCount.current = cart.count
  }, [cart.count, reduced])

  const isCurrent = (target: string, filter?: string) => {
    if (target !== active) return false
    if (target === 'mas-vendidos') return ui.filter === filter
    return true
  }

  return (
    <header ref={ref} className={'site-nav' + (solid ? ' is-solid' : '')}>
      <a className="logo" href="#top" aria-label={`${SITE.name}, inicio`} onClick={(e) => { e.preventDefault(); navGo('top') }}>
        <LogoMark />
        {SITE.name}
      </a>
      <nav aria-label="Principal">
        <ul className="links">
          {NAV_LINKS.map((l) => {
            const filter = 'filter' in l ? l.filter : undefined
            return (
              <li key={l.label}>
                <a
                  href={'#' + l.target}
                  aria-current={isCurrent(l.target, filter) ? 'page' : undefined}
                  onClick={(e) => { e.preventDefault(); navGo(l.target, filter) }}
                >
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="nav-right">
        <button className="icon-btn search" aria-label="Buscar en el catálogo" onClick={() => navGo('mas-vendidos', 'todos')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        </button>
        <button
          className="cart"
          aria-label={`Carrito, ${cart.count} ${cart.count === 1 ? 'producto' : 'productos'}`}
          aria-haspopup="dialog"
          aria-expanded={cart.isOpen}
          onClick={cart.open}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7Z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>
          <span>Carrito</span><b ref={countRef}>{cart.count}</b>
        </button>
        <button
          className="icon-btn burger"
          aria-label="Abrir menú"
          aria-expanded={ui.menuOpen}
          aria-controls="mobile-menu"
          onClick={() => ui.setMenuOpen(true)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>
        </button>
      </div>
    </header>
  )
}
