import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useUI } from '../../context/UIContext'
import { BRANDS } from '../../data/catalog'
import { scrollToId } from '../../lib/scroll'
import { Eyebrow, Reveal } from './Reveal'

const MARQUEE = ['100 % originales', 'Envío gratis en Lima', 'Cambios en 30 días', 'Nike', 'Adidas', 'Puma', 'Drops cada mes']

/** Wordmarks de texto estilizados (no son los logos oficiales). */
const WORDMARK: Record<string, string> = {
  nike: 'font-display italic font-black [font-stretch:125%] tracking-[-.02em] uppercase',
  adidas: 'font-display not-italic font-extrabold [font-stretch:100%] tracking-[-.05em] lowercase',
  puma: 'font-display italic font-black [font-stretch:62%] tracking-[.02em] uppercase',
}
const TONE: Record<string, string> = {
  nike: 'from-[#3f6118]/70',
  adidas: 'from-[#2563eb]/45',
  puma: 'from-[#d4a017]/45',
}

export function Brands() {
  const { setFilter } = useUI()
  return (
    <section id="marcas" aria-labelledby="marcas-title" className="dark-scope relative scroll-mt-0 bg-paso-bg pb-20 md:pb-28">
      <div className="overflow-hidden border-y border-black/20 bg-paso-lime py-3 text-paso-bg" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center">
              {MARQUEE.map((t) => (
                <li key={t} className="flex items-center gap-6 px-6 font-display text-lg font-black italic uppercase [font-stretch:115%] md:text-xl">
                  {t}<span className="text-[10px]">◆</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-[var(--pad)] pt-20 md:pt-28">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <div>
            <Eyebrow>Marcas</Eyebrow>
            <h2 id="marcas-title" className="display-xl text-[clamp(38px,6vw,88px)]">Tres marcas,<br />un solo paso</h2>
          </div>
          <p className="max-w-[38ch] text-sm leading-relaxed text-white/70 md:text-base">
            Trabajamos con pares originales de Nike, Adidas y Puma. Cada drop llega en tiradas cortas: cuando se acaba, se acaba.
          </p>
        </Reveal>

        <ul className="grid gap-4 md:grid-cols-3">
          {BRANDS.map((b, i) => (
            <Reveal as="li" key={b.id} delay={i * .08}>
                <motion.button
                  className={`group relative flex h-[220px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${TONE[b.id]} to-paso-panel to-60% p-6 text-left md:h-[300px] md:p-8`}
                  whileHover="hover"
                  onClick={() => { setFilter('todos'); scrollToId('mas-vendidos') }}
                  aria-label={`Ver modelos ${b.label}`}
                >
                  <span className="text-[11px] font-bold tracking-[.2em] text-white/65 uppercase">{b.note}</span>
                  <motion.span
                    className={`block text-[clamp(64px,8vw,120px)] leading-[.8] ${WORDMARK[b.id]}`}
                    variants={{ hover: { x: 8, skewX: -4 } }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  >
                    {b.label}
                  </motion.span>
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    Ver modelos
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </motion.button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
