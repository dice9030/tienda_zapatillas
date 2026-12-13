import { Package, RefreshCcw, ShieldCheck, Truck, type LucideIcon } from 'lucide-react'
import { BENEFITS } from '../../data/site'
import { Eyebrow, Reveal } from './Reveal'

const ICONS: Record<string, LucideIcon> = { truck: Truck, package: Package, refresh: RefreshCcw, shield: ShieldCheck }

/** Equivalencias referenciales (horma estándar Nike); confirmar por modelo. */
const SIZE_GUIDE: [number, string, string, string][] = [
  [38, '5.5', '7', '24'], [39, '6.5', '8', '24.5'], [40, '7', '8.5', '25'], [41, '8', '9.5', '26'],
  [42, '8.5', '10', '26.5'], [43, '9.5', '11', '27.5'], [44, '10', '11.5', '28'], [45, '11', '12.5', '29'],
]

export function Shipping() {
  return (
    <section id="envios" aria-labelledby="envios-title" className="dark-scope scroll-mt-[68px] border-t border-white/10 bg-[#101010] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-[var(--pad)]">
        <Reveal className="mb-10 md:mb-14">
          <Eyebrow>Envíos y cambios</Eyebrow>
          <h2 id="envios-title" className="display-xl text-[clamp(38px,6vw,88px)]">Compra sin<br />dar un mal paso</h2>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => {
            const Icon = ICONS[b.icon]
            return (
              <Reveal as="li" key={b.title} delay={i * .07} className="rounded-3xl border border-white/10 bg-paso-panel p-6 md:p-7">
                <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-paso-lime text-paso-bg shadow-[0_10px_24px_-12px_#c6ff00]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-black italic uppercase [font-stretch:112%]">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{b.text}</p>
              </Reveal>
            )
          })}
        </ul>

        <Reveal id="guia-tallas" className="mt-16 scroll-mt-[88px] grid gap-8 rounded-3xl border border-white/10 bg-paso-panel p-6 md:mt-20 md:grid-cols-[1fr_1.6fr] md:p-10">
          <div>
            <h3 className="display-xl text-[clamp(28px,3.4vw,44px)]">Guía de tallas</h3>
            <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-white/70">
              Mide tu pie de talón a la punta del dedo más largo y elige el largo en cm más cercano. Si estás entre dos tallas, escoge la mayor.
            </p>
            <p className="mt-3 text-xs text-white/55">Equivalencias referenciales: pueden variar según el modelo.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <caption className="sr-only">Equivalencia de tallas EU, US y centímetros</caption>
              <thead>
                <tr className="border-b border-white/15 text-[11px] tracking-[.16em] text-white/60 uppercase">
                  <th scope="col" className="py-2.5 pr-4 font-bold">EU</th>
                  <th scope="col" className="py-2.5 pr-4 font-bold">US hombre</th>
                  <th scope="col" className="py-2.5 pr-4 font-bold">US mujer</th>
                  <th scope="col" className="py-2.5 font-bold">Largo (cm)</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_GUIDE.map(([eu, m, w, cm]) => (
                  <tr key={eu} className="border-b border-white/[.07]">
                    <th scope="row" className="py-2.5 pr-4 font-display font-black italic">{eu}</th>
                    <td className="py-2.5 pr-4 text-white/80">{m}</td>
                    <td className="py-2.5 pr-4 text-white/80">{w}</td>
                    <td className="py-2.5 text-white/80">{cm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
