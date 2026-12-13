import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { DROPS, SOLD_OUT, type Drop } from '../../data/drops'
import { useCart } from '../../context/CartContext'
import { useUI } from '../../context/UIContext'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrollLock } from '../../hooks/useScrollLock'
import { PLAY_INTRO, SHEET_MQ, params } from '../../lib/env'
import { fmt } from '../../lib/format'
import { scrollToId } from '../../lib/scroll'
import { EASE_OUT } from '../../lib/spring'
import { DropInfo } from './DropInfo'
import { Dock } from './Dock'
import type { Layer } from './layers'
import { ParticlesCanvas } from './ParticlesCanvas'
import { PickCard, type Selection } from './PickCard'
import { ShoeLayer } from './ShoeLayer'
import { WordLayer } from './WordLayer'

const LOCK_MS = 900
const NEXT_SECTION = 'marcas'
const initialIndex = Math.max(0, DROPS.findIndex((d) => d.id === params.get('drop')))

function applyTheme(d: Drop) {
  const r = document.documentElement.style, t = d.theme
  r.setProperty('--bg1', t.bg1); r.setProperty('--bg2', t.bg2); r.setProperty('--bg3', t.bg3)
  r.setProperty('--accent', t.accent); r.setProperty('--accent-ink', t.accentInk); r.setProperty('--ink', t.ink)
  r.setProperty('--ink-dim', t.inkDim); r.setProperty('--word', t.word); r.setProperty('--glass', t.glass)
  r.setProperty('--line', t.line); r.setProperty('--chip', t.chip)
  document.body.classList.toggle('light', t.light)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.bg3)
}

export function Hero() {
  const reduced = useReducedMotion()
  const isSheet = useMediaQuery(SHEET_MQ)
  const cart = useCart()
  const ui = useUI()

  const [index, setIndex] = useState(initialIndex)
  const [dir, setDir] = useState(1)
  const [textIndex, setTextIndex] = useState(initialIndex)
  const [shoes, setShoes] = useState<Layer[]>(() => [{ key: 0, i: initialIndex, enter: PLAY_INTRO ? 'intro' : 'none', leaving: false, dir: 1 }])
  const [words, setWords] = useState<Layer[]>(() => [{ key: 0, i: initialIndex, enter: PLAY_INTRO ? 'intro' : 'none', leaving: false, dir: 1 }])
  const [sel, setSel] = useState<Selection>({ size: 42, lace: 0, qty: 1 })
  const [added, setAdded] = useState(false)
  const [heroVisible, setHeroVisible] = useState(true)

  const heroRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const introRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLElement>(null)
  const dockRef = useRef<HTMLDivElement>(null)
  const pickRef = useRef<HTMLButtonElement>(null)
  const exploreRef = useRef<HTMLButtonElement>(null)
  const addRef = useRef<HTMLButtonElement>(null)
  const qtyRef = useRef<HTMLOutputElement>(null)

  const indexRef = useRef(index)
  const lockedRef = useRef(false)
  const keyRef = useRef(0)
  const staggerPending = useRef<{ delay: number; outs: Animation[] } | null>(null)
  const reducedRef = useRef(reduced)
  const overlayRef = useRef(false)
  const overlay = ui.menuOpen || ui.sheetOpen || cart.isOpen
  useLayoutEffect(() => { reducedRef.current = reduced; overlayRef.current = overlay }, [reduced, overlay])

  const drop = DROPS[index]
  const textDrop = DROPS[textIndex]

  /* ---------- Tema ---------- */
  useLayoutEffect(() => applyTheme(DROPS[index]), [index])
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', params.has('reduce'))
  }, [])

  // Precarga del drop siguiente
  useEffect(() => {
    const next = DROPS[(index + 1) % DROPS.length]
    const img = new Image()
    img.decoding = 'async'
    img.src = next.img
  }, [index])

  /* ---------- Animaciones auxiliares ---------- */
  const micro = useCallback((el: Element | null) => {
    if (el && !reducedRef.current) el.animate([{ transform: 'scale(1)' }, { transform: 'scale(.9)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'ease-out' })
  }, [])
  const pulse = useCallback((el: Element | null) => {
    if (el && !reducedRef.current) el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 420, delay: 300, easing: 'ease-out' })
  }, [])
  const staggerIn = useCallback((delay = 0) => {
    const els = introRef.current ? [...introRef.current.querySelectorAll('.stg')] : []
    const red = reducedRef.current
    els.forEach((el, i) => el.animate(
      red ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(22px)', filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
      { duration: red ? 200 : 620, delay: red ? 0 : delay + i * 60, easing: EASE_OUT, fill: 'backwards' }))
  }, [])

  /* ---------- Cambio de drop ---------- */
  const go = useCallback((target: number, d?: number) => {
    if (lockedRef.current) return
    const n = DROPS.length
    target = (target + n) % n
    const cur = indexRef.current
    if (target === cur) return
    const dd = d ?? (target > cur ? 1 : -1)
    lockedRef.current = true
    setTimeout(() => (lockedRef.current = false), LOCK_MS)
    indexRef.current = target
    setIndex(target)
    setDir(dd)

    const k = ++keyRef.current
    const enter = { key: k, i: target, enter: 'enter' as const, leaving: false, dir: dd }
    setShoes((prev) => [...prev.map((l) => ({ ...l, leaving: true, dir: dd })), enter])
    setWords((prev) => [...prev.map((l) => ({ ...l, leaving: true, dir: dd })), enter])

    // Texto: sale rápido y entra escalonado
    const red = reducedRef.current
    const els = introRef.current ? [...introRef.current.querySelectorAll('.stg')] : []
    const outs = els.map((el, i) => el.animate(
      [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-12px)' }],
      { duration: red ? 120 : 260, delay: red ? 0 : i * 20, easing: 'ease-in', fill: 'forwards' }))
    Promise.all(outs.map((a) => a.finished))
      .then(() => { staggerPending.current = { delay: 60, outs }; setTextIndex(target) })
      .catch(() => { outs.forEach((a) => a.cancel()); setTextIndex(target) })

    const sold = SOLD_OUT[DROPS[target].id] || []
    setSel((s) => (sold.includes(s.size) ? { ...s, size: 42 } : s))
    pulse(addRef.current); pulse(pickRef.current)
  }, [pulse])

  // Tras pintar el texto nuevo: quitar la salida y escalonar la entrada
  useLayoutEffect(() => {
    const p = staggerPending.current
    if (!p) return
    staggerPending.current = null
    p.outs.forEach((a) => a.cancel())
    staggerIn(p.delay)
  }, [textIndex, staggerIn])

  // Otras secciones pueden pedir un drop ("Ver drop" en el catálogo)
  const goToDropRef = ui.goToDrop
  useEffect(() => {
    const slotRef = goToDropRef
    slotRef.current = (id: string) => {
      const i = DROPS.findIndex((d) => d.id === id)
      if (i < 0) return
      scrollToId('top')
      setTimeout(() => go(i), window.scrollY > 0 ? 450 : 0)
    }
    return () => { slotRef.current = null }
  }, [go, goToDropRef])

  const removeShoe = useCallback((key: number) => setShoes((p) => p.filter((l) => l.key !== key)), [])
  const removeWord = useCallback((key: number) => setWords((p) => p.filter((l) => l.key !== key)), [])

  /* ---------- Entrada inicial ---------- */
  useLayoutEffect(() => {
    if (!PLAY_INTRO) return
    const anims: Animation[] = []
    staggerIn(500)
    if (cardRef.current && !matchMedia(SHEET_MQ).matches) {
      anims.push(cardRef.current.animate([{ opacity: 0, translate: '30px -50%' }, { opacity: 1, translate: '0 -50%' }], { duration: 800, delay: 800, easing: EASE_OUT, fill: 'backwards' }))
    }
    if (dockRef.current) anims.push(dockRef.current.animate([{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: 950, easing: EASE_OUT, fill: 'backwards' }))
    if (pickRef.current) anims.push(pickRef.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 1000, fill: 'backwards' }))
    if (exploreRef.current) anims.push(exploreRef.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 1200, fill: 'backwards' }))
    return () => anims.forEach((a) => a.cancel())
  }, [staggerIn])

  /* ---------- Visibilidad del hero (pausa canvas y tilt) ---------- */
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting), { threshold: 0 })
    io.observe(heroRef.current!)
    return () => io.disconnect()
  }, [])

  /* ---------- Tilt 3D con el mouse ---------- */
  useEffect(() => {
    if (reduced || !heroVisible) return
    let rx = 0, ry = 0, tx = 0, ty = 0, raf = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1
    }
    const onLeave = () => { tx = ty = 0 }
    const step = () => {
      rx += (-ty * 7 - rx) * .07; ry += (tx * 12 - ry) * .07
      const el = stageRef.current?.querySelector<HTMLElement>('.shoe:not([data-leaving]) .shoe-tilt')
      if (el) el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(${(tx * 10).toFixed(1)}px, ${(ty * 6).toFixed(1)}px, 0)`
      raf = requestAnimationFrame(step)
    }
    addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced, heroVisible])

  /* ---------- Rueda / trackpad, teclado y swipe ---------- */
  useEffect(() => {
    let acc = 0, last = 0, consumed = false, exiting = false
    const last_ = DROPS.length - 1
    const leaveHero = () => { exiting = true; scrollToId(NEXT_SECTION) }

    const onWheel = (e: WheelEvent) => {
      if (overlayRef.current || e.ctrlKey) return
      const now = performance.now()
      if (now - last > 220) { consumed = false; exiting = false; acc = 0 } // nuevo gesto
      last = now
      if (exiting) { e.preventDefault(); return } // deja terminar el scroll suave
      // Fuera de "arriba del todo" el scroll es normal; el gesto que nos
      // devuelve arriba no cambia de drop (se ignora su inercia).
      if (window.scrollY > 1) { consumed = true; return }
      e.preventDefault()
      if (consumed || lockedRef.current) return
      acc += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (Math.abs(acc) > 40) {
        const d = Math.sign(acc), i = indexRef.current
        consumed = true; acc = 0
        if (d > 0 && i === last_) { leaveHero(); return } // tras ONYX se libera el scroll
        if (d < 0 && i === 0) return
        go(i + d, d)
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (overlayRef.current || e.altKey || e.ctrlKey || e.metaKey) return
      const t = e.target as HTMLElement | null
      if (t?.closest('input, textarea, select, [contenteditable="true"]')) return
      if (window.scrollY > 1) return
      const i = indexRef.current
      const onControl = !!t?.closest('button, a')
      if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1, 1) }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1, -1) }
      else if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !onControl)) {
        e.preventDefault()
        if (lockedRef.current) return
        if (i === last_) scrollToId(NEXT_SECTION); else go(i + 1, 1)
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        if (i > 0) go(i - 1, -1)
      }
    }

    // Swipe horizontal (el vertical queda libre para el scroll nativo)
    const hero = heroRef.current!
    let sx = 0, sy = 0, st = 0
    const onTouchStart = (e: TouchEvent) => { const p = e.touches[0]; sx = p.clientX; sy = p.clientY; st = Date.now() }
    const onTouchEnd = (e: TouchEvent) => {
      if (overlayRef.current) return
      const p = e.changedTouches[0], dx = p.clientX - sx, dy = p.clientY - sy
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2 && Date.now() - st < 800) {
        const d = dx < 0 ? 1 : -1
        go(indexRef.current + d, d)
      }
    }

    addEventListener('wheel', onWheel, { passive: false })
    addEventListener('keydown', onKey)
    hero.addEventListener('touchstart', onTouchStart, { passive: true })
    hero.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      removeEventListener('wheel', onWheel)
      removeEventListener('keydown', onKey)
      hero.removeEventListener('touchstart', onTouchStart)
      hero.removeEventListener('touchend', onTouchEnd)
    }
  }, [go])

  /* ---------- Tarjeta / bottom sheet ---------- */
  const { setSheetOpen } = ui
  const closeSheet = useCallback(() => setSheetOpen(false), [setSheetOpen])
  const sheetOpen = isSheet && ui.sheetOpen
  useEffect(() => { if (!isSheet) setSheetOpen(false) }, [isSheet, setSheetOpen])
  useEffect(() => { if (params.has('sheet') && matchMedia(SHEET_MQ).matches) setSheetOpen(true) }, [setSheetOpen])
  useFocusTrap(cardRef, sheetOpen, closeSheet)
  useScrollLock(sheetOpen)

  const onSize = (size: number, el: HTMLElement) => { setSel((s) => ({ ...s, size })); micro(el) }
  const onLace = (lace: number, el: HTMLElement) => { setSel((s) => ({ ...s, lace })); micro(el) }
  const onQty = (q: number) => { setSel((s) => ({ ...s, qty: Math.max(1, Math.min(9, q)) })); micro(qtyRef.current) }
  const addTimer = useRef(0)
  const onAdd = () => {
    const [lace, laceColor] = drop.laces[sel.lace]
    cart.add({
      productId: drop.id, brand: drop.brand, name: drop.name.join(' '), img: drop.img, tilt: drop.tilt,
      size: sel.size, lace, laceColor, price: drop.price, qty: sel.qty,
    })
    setAdded(true)
    micro(addRef.current)
    clearTimeout(addTimer.current)
    addTimer.current = window.setTimeout(() => {
      setAdded(false)
      if (matchMedia(SHEET_MQ).matches) closeSheet()
    }, 1100)
  }
  useEffect(() => {
    const t = addTimer
    return () => clearTimeout(t.current)
  }, [])

  const card = (
    <PickCard
      ref={cardRef}
      drop={drop}
      sel={sel}
      onSize={onSize}
      onLace={onLace}
      onQty={onQty}
      onAdd={onAdd}
      added={added}
      sheet={isSheet}
      open={sheetOpen}
      onClose={closeSheet}
      addRef={addRef}
      qtyRef={qtyRef}
    />
  )

  return (
    <section
      ref={heroRef}
      id="top"
      className="hero"
      aria-roledescription="carrusel"
      aria-label="Drops de zapatillas"
    >
      <div className="bg" aria-hidden="true" />
      <div className="word-layer" aria-hidden="true">
        {words.map((l) => (
          <WordLayer key={l.key} word={DROPS[l.i].word} enter={l.enter} leaving={l.leaving} reduced={reduced} onGone={() => removeWord(l.key)} />
        ))}
      </div>
      <ParticlesCanvas theme={drop.id} dir={dir} reduced={reduced} active={heroVisible} />
      <div ref={stageRef} className="stage">
        {shoes.map((l) => (
          <ShoeLayer key={l.key} drop={DROPS[l.i]} enter={l.enter} leaving={l.leaving} dir={l.dir} reduced={reduced} onGone={() => removeShoe(l.key)} />
        ))}
      </div>
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="ui">
        <DropInfo ref={introRef} drop={textDrop} />

        {isSheet && createPortal(<div className={'scrim' + (sheetOpen ? ' on' : '')} onClick={closeSheet} aria-hidden="true" />, document.body)}
        {isSheet ? createPortal(card, document.body) : card}

        <Dock ref={dockRef} index={index} onGo={go} />

        <button ref={exploreRef} className="explore" onClick={() => scrollToId(NEXT_SECTION)} aria-label="Explorar: bajar a marcas y más vendidos">
          <span className="ico">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
          </span>
          Explorar
        </button>

        <button
          ref={pickRef}
          className="pick"
          aria-controls="pick-card"
          aria-expanded={sheetOpen}
          aria-haspopup="dialog"
          onClick={() => setSheetOpen(true)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 17h18M6 17V9l4-3 3 4h5l3 4v3" /></svg>
          ELEGIR TALLA · <span>{fmt(drop.price)}</span>
        </button>
      </div>
    </section>
  )
}
