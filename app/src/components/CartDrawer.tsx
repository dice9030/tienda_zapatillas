import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useRef } from 'react'
import { useCart } from '../context/CartContext'
import { imgSm } from '../data/drops'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useScrollLock } from '../hooks/useScrollLock'
import { fmt } from '../lib/format'
import { scrollToId } from '../lib/scroll'
import { WhatsAppIcon } from './icons'

/** Drawer lateral del carrito: lista editable, total en S/ y checkout por WhatsApp. */
export function CartDrawer() {
  const cart = useCart()
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(ref, cart.isOpen, cart.close)
  useScrollLock(cart.isOpen)

  return (
    <AnimatePresence>
      {cart.isOpen && (
        <div className="dark-scope fixed inset-0 z-60">
          <motion.div
            className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: .3 }}
            onClick={cart.close}
            aria-hidden="true"
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            tabIndex={-1}
            className="absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col border-l border-white/10 bg-paso-panel shadow-2xl outline-none"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 40 }}
          >
            <header className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <h2 id="cart-title" className="display-xl text-xl">Tu carrito <span className="text-paso-lime">({cart.count})</span></h2>
              <button className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/5 hover:bg-white/10" aria-label="Cerrar carrito" onClick={cart.close}>
                <X className="size-4" aria-hidden="true" />
              </button>
            </header>

            {cart.items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <ShoppingBag className="size-10 text-paso-lime" aria-hidden="true" />
                <p className="display-xl text-2xl">Tu carrito está vacío</p>
                <p className="text-sm text-white/65">Elige un drop, tu talla y tu cordón para empezar.</p>
                <button
                  className="mt-2 h-11 rounded-xl bg-paso-lime px-5 font-display text-sm font-black tracking-wide text-paso-bg"
                  onClick={() => { cart.close(); requestAnimationFrame(() => scrollToId('mas-vendidos')) }}
                >
                  VER MÁS VENDIDOS
                </button>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-4">
                  <AnimatePresence initial={false}>
                    {cart.items.map((i) => (
                      <motion.li
                        key={i.key}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: .25 }}
                        className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.04] p-3"
                      >
                        <div className="grid h-[68px] w-[84px] shrink-0 place-items-center overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_40%,#2a2a2a,#111)]">
                          <img src={imgSm(i.img)} alt="" width={200} height={113} loading="lazy" className="w-[110%] max-w-none object-contain" style={{ rotate: `${i.tilt}deg` }} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold tracking-[.2em] text-white/60">{i.brand}</p>
                          <p className="truncate font-display text-[15px] font-black italic uppercase">{i.name}</p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/70">
                            Talla EU {i.size} · <i className="inline-block size-2.5 rounded-full ring-1 ring-white/30" style={{ background: i.laceColor }} aria-hidden="true" /> Cordón {i.lace}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-1 rounded-full border border-white/12 bg-white/5 p-[3px]" role="group" aria-label={`Cantidad de ${i.name}`}>
                              <button className="grid size-7 place-items-center rounded-full hover:bg-white/10 disabled:opacity-35" aria-label="Quitar uno" disabled={i.qty <= 1} onClick={() => cart.setQty(i.key, i.qty - 1)}>
                                <Minus className="size-3" aria-hidden="true" />
                              </button>
                              <output className="min-w-5 text-center text-sm font-bold" aria-live="polite">{i.qty}</output>
                              <button className="grid size-7 place-items-center rounded-full hover:bg-white/10 disabled:opacity-35" aria-label="Agregar uno" disabled={i.qty >= 9} onClick={() => cart.setQty(i.key, i.qty + 1)}>
                                <Plus className="size-3" aria-hidden="true" />
                              </button>
                            </div>
                            <span className="font-display text-sm font-black italic">{fmt(i.price * i.qty)}</span>
                          </div>
                        </div>
                        <button className="grid size-8 shrink-0 place-items-center self-start rounded-full text-white/60 hover:bg-white/10 hover:text-white" aria-label={`Quitar ${i.name} talla ${i.size} del carrito`} onClick={() => cart.remove(i.key)}>
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <footer className="border-t border-white/10 px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
                  <dl className="mb-1 flex items-center justify-between text-sm text-white/70">
                    <dt>Envío</dt><dd>Gratis en Lima · 24–48 h</dd>
                  </dl>
                  <dl className="mb-4 flex items-baseline justify-between">
                    <dt className="text-xs font-bold tracking-[.2em] text-white/60 uppercase">Total</dt>
                    <dd className="font-display text-2xl font-black italic">{fmt(cart.total)}</dd>
                  </dl>
                  <a
                    href={cart.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] font-display text-sm font-black tracking-wide text-[#062b14] shadow-[0_12px_26px_-12px_#25D366] transition hover:brightness-105"
                  >
                    <WhatsAppIcon className="size-5" />
                    FINALIZAR POR WHATSAPP
                  </a>
                  <p className="mt-3 text-center text-[11px] text-white/55">Te respondemos para confirmar talla, stock y envío. Aún no se cobra nada.</p>
                  <button className="mx-auto mt-2 block text-xs text-white/60 underline underline-offset-4 hover:text-white" onClick={cart.clear}>Vaciar carrito</button>
                </footer>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
