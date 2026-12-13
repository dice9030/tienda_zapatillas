import { AnimatePresence, motion } from 'motion/react'
import { Check, Ruler, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { useCart } from '../../context/CartContext'
import { useUI, type CatalogFilter } from '../../context/UIContext'
import { CATALOG, SOLD_OUT_EXTRA, type Product } from '../../data/catalog'
import { SIZES, SOLD_OUT, imgMd } from '../../data/drops'
import { fmt, pad2 } from '../../lib/format'
import { Eyebrow, Reveal } from './Reveal'

const FILTERS: { id: CatalogFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'hombre', label: 'Hombre' },
  { id: 'mujer', label: 'Mujer' },
]

function ProductCard({ p, rank }: { p: Product; rank: number }) {
  const cart = useCart()
  const ui = useUI()
  const [open, setOpen] = useState(false)
  const [added, setAdded] = useState<number | null>(null)
  const timer = useRef(0)
  const panelId = useId()
  const sold = SOLD_OUT[p.id] || SOLD_OUT_EXTRA[p.id] || []
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const quickAdd = (size: number) => {
    const [lace, laceColor] = p.laces[0]
    cart.add({ productId: p.id, brand: p.brand, name: p.name, img: p.img, tilt: p.tilt, size, lace, laceColor, price: p.price, qty: 1 })
    setAdded(size)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => { setAdded(null); setOpen(false) }, 1200)
  }

  return (
    <motion.article
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-paso-panel"
      initial="rest"
      whileHover="hover"
      animate="rest"
      aria-labelledby={`${panelId}-name`}
    >
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{ background: `radial-gradient(110% 90% at 50% 45%, ${p.tone[0]} 0%, ${p.tone[1]} 70%, #0b0b0b 100%)` }}
      >
        <span className="absolute top-3 left-3 z-10 font-display text-xs font-black italic text-white/80">#{pad2(rank)}</span>
        {p.tag && (
          <span className="absolute top-3 right-3 z-10 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-bold tracking-[.14em] text-white uppercase backdrop-blur">
            {p.tag}
          </span>
        )}
        <motion.img
          src={imgMd(p.img)}
          alt={`${p.brand} ${p.name}`}
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
          className="absolute inset-x-[4%] top-[14%] w-[92%] max-w-none object-contain drop-shadow-[0_18px_16px_rgba(0,0,0,.4)]"
          variants={{
            rest: { rotate: p.tilt * .5, y: 0, scale: 1 },
            hover: { rotate: p.tilt * 1.6, y: -8, scale: 1.06 },
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          draggable={false}
        />

      </div>

      <div className="flex flex-1 flex-col gap-1 p-4 md:p-5">
        <p className="text-[10px] font-bold tracking-[.2em] text-white/60">{p.brand}</p>
        <h3 id={`${panelId}-name`} className="display-xl text-[clamp(16px,1.5vw,20px)] leading-[1]">{p.name}</h3>
        <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <span className="font-display text-lg font-black whitespace-nowrap italic">{fmt(p.price)}</span>
          {p.was && <s className="text-xs whitespace-nowrap text-white/55">{fmt(p.was)}</s>}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
          <button
            ref={toggleRef}
            className="flex h-9 grow items-center justify-center gap-1.5 rounded-full bg-paso-lime whitespace-nowrap px-3.5 text-xs font-bold text-paso-bg shadow-[0_8px_20px_-10px_#c6ff00] transition hover:brightness-105"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            <Ruler className="size-3.5" aria-hidden="true" />
            Talla rápida
          </button>
          {p.dropId && (
            <button
              className="h-9 grow rounded-full border border-white/15 px-3.5 whitespace-nowrap text-xs font-semibold text-white/80 hover:border-white/40 hover:text-white"
              onClick={() => ui.goToDrop.current?.(p.dropId!)}
            >
              Ver drop
            </button>
          )}
        </div>
      </div>

      {/* Panel de talla rápida */}
      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            className="absolute inset-x-2 bottom-2 z-20 rounded-2xl border border-white/12 bg-black/75 p-2.5 backdrop-blur-md"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: .22 }}
          >
            <div className="mb-2 flex items-center justify-between px-0.5">
              <span className="text-[10px] font-bold tracking-[.16em] text-white/70 uppercase">Elige talla (EU)</span>
              <button
                className="grid size-6 place-items-center rounded-full hover:bg-white/10"
                aria-label="Cerrar tallas"
                onClick={() => { setOpen(false); toggleRef.current?.focus() }}
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-1.5" role="group" aria-label={`Tallas de ${p.name}`}>
              {SIZES.map((s) => {
                const out = sold.includes(s)
                const ok = added === s
                return (
                  <button
                    key={s}
                    disabled={out}
                    onClick={() => quickAdd(s)}
                    aria-label={out ? `Talla ${s} agotada` : `Añadir talla ${s} al carrito`}
                    className={
                      'h-8 rounded-lg border text-xs font-semibold transition-colors ' +
                      (ok
                        ? 'border-paso-lime bg-paso-lime text-paso-bg'
                        : 'border-white/12 bg-white/5 hover:border-paso-lime/70 disabled:cursor-not-allowed disabled:line-through disabled:opacity-40')
                    }
                  >
                    {ok ? <Check className="mx-auto size-3.5" aria-hidden="true" /> : s}
                  </button>
                )
              })}
            </div>
            <p className="sr-only" aria-live="polite">{added ? `Talla ${added} añadida al carrito` : ''}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}

export function BestSellers() {
  const { filter, setFilter } = useUI()
  const list = CATALOG.map((p, i) => ({ p, rank: i + 1 })).filter(
    ({ p }) => filter === 'todos' || p.gender === filter || p.gender === 'unisex',
  )

  return (
    <section id="mas-vendidos" aria-labelledby="mv-title" className="dark-scope scroll-mt-[68px] bg-paso-bg pt-4 pb-20 md:pt-6 md:pb-28">
      <div className="mx-auto max-w-[1440px] px-[var(--pad)]">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div>
            <Eyebrow>Más vendidos</Eyebrow>
            <h2 id="mv-title" className="display-xl text-[clamp(38px,6vw,88px)]">Los que más<br />pisan Lima</h2>
          </div>
          <div className="flex gap-1 rounded-full border border-white/10 bg-white/5 p-1" role="group" aria-label="Filtrar por categoría">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={
                  'h-9 rounded-full px-4 text-sm font-semibold transition-colors ' +
                  (filter === f.id ? 'bg-paso-lime text-paso-bg' : 'text-white/70 hover:text-white')
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map(({ p, rank }, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                exit={{ opacity: 0, scale: .96 }}
                transition={{ duration: .6, delay: (i % 5) * .06, ease: [.16, 1, .3, 1] }}
              >
                <ProductCard p={p} rank={rank} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
