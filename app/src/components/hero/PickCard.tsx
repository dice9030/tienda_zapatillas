import { forwardRef, type RefObject } from 'react'
import { SIZES, SOLD_OUT, type Drop } from '../../data/drops'
import { fmt } from '../../lib/format'
import { scrollToId } from '../../lib/scroll'

export interface Selection { size: number; lace: number; qty: number }

interface Props {
  drop: Drop
  sel: Selection
  onSize: (size: number, el: HTMLElement) => void
  onLace: (lace: number, el: HTMLElement) => void
  onQty: (qty: number) => void
  onAdd: () => void
  added: boolean
  /** Modo bottom sheet (tablet / móvil) */
  sheet: boolean
  open: boolean
  onClose: () => void
  addRef: RefObject<HTMLButtonElement | null>
  qtyRef: RefObject<HTMLOutputElement | null>
}

/** Tarjeta "ELIGE TU PAR": lateral en desktop, bottom sheet en tablet y móvil. */
export const PickCard = forwardRef<HTMLElement, Props>(function PickCard(
  { drop, sel, onSize, onLace, onQty, onAdd, added, sheet, open, onClose, addRef, qtyRef }, ref,
) {
  const sold = SOLD_OUT[drop.id] || []
  const hidden = sheet && !open
  return (
    <aside
      ref={ref}
      id="pick-card"
      className={'card' + (open ? ' open' : '')}
      aria-label="Elige tu par"
      role={sheet ? 'dialog' : undefined}
      aria-modal={sheet && open ? true : undefined}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      tabIndex={-1}
    >
      <div className="sheet-handle" aria-hidden="true" />
      <div className="card-head">
        <h3>ELIGE TU PAR</h3>
        <a href="#guia-tallas" onClick={(e) => { e.preventDefault(); if (sheet) onClose(); scrollToId('guia-tallas') }}>Guía de tallas</a>
        <button className="sheet-close" aria-label="Cerrar" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </div>
      <div className="field">
        <div className="field-label"><span>Talla (EU)</span><output>EU {sel.size}</output></div>
        <div className="sizes" role="group" aria-label="Talla">
          {SIZES.map((s) => {
            const out = sold.includes(s)
            return (
              <button
                key={s}
                className="size"
                aria-pressed={s === sel.size}
                disabled={out}
                aria-label={out ? `Talla ${s} agotada` : `Talla ${s}`}
                onClick={(e) => onSize(s, e.currentTarget)}
              >
                {s}
              </button>
            )
          })}
        </div>
      </div>
      <div className="field">
        <div className="field-label"><span>Cordón</span><output>{drop.laces[sel.lace][0]}</output></div>
        <div className="laces" role="group" aria-label="Color de cordón">
          {drop.laces.map(([n, c], i) => (
            <button key={n} className="lace" aria-pressed={i === sel.lace} onClick={(e) => onLace(i, e.currentTarget)}>
              <i style={{ background: c }} />{n}
            </button>
          ))}
        </div>
      </div>
      <div className="field row">
        <div className="field-label" style={{ margin: 0 }}><span id="qty-label">Cantidad</span></div>
        <div className="qty" role="group" aria-labelledby="qty-label">
          <button aria-label="Quitar uno" disabled={sel.qty <= 1} onClick={() => onQty(sel.qty - 1)}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
          </button>
          <output ref={qtyRef} aria-live="polite">{sel.qty}</output>
          <button aria-label="Agregar uno" disabled={sel.qty >= 9} onClick={() => onQty(sel.qty + 1)}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          </button>
        </div>
      </div>
      <dl className="summary">
        <div><dt>Envío</dt><dd>Gratis en Lima · 24–48 h</dd></div>
        <div><dt>Cambios</dt><dd>30 días</dd></div>
        <div className="total"><dt>Total</dt><dd>{fmt(drop.price * sel.qty)}</dd></div>
      </dl>
      <button ref={addRef} className="add" onClick={onAdd}>
        <span aria-live="polite">{added ? '¡AÑADIDO!' : 'AÑADIR AL CARRITO'}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </button>
    </aside>
  )
})
