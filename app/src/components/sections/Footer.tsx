import { Clock, Mail, MapPin } from 'lucide-react'
import { NAV_LINKS, SITE } from '../../data/site'
import { useNavGo } from '../../hooks/useNavGo'
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from '../icons'
import { LogoMark } from '../Logo'
import { Reveal } from './Reveal'

const YEAR = new Date().getFullYear()
const waUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hola ${SITE.name}, tengo una consulta.`)}`

export function Footer() {
  const navGo = useNavGo()
  const socials = [
    { label: 'Instagram', href: SITE.socials.instagram, Icon: InstagramIcon },
    { label: 'TikTok', href: SITE.socials.tiktok, Icon: TikTokIcon },
    { label: 'Facebook', href: SITE.socials.facebook, Icon: FacebookIcon },
  ]
  return (
    <footer id="contacto" className="dark-scope relative overflow-hidden border-t border-white/10 bg-paso-bg">
      <div className="mx-auto max-w-[1440px] px-[var(--pad)] pt-20 pb-10 md:pt-28">
        <Reveal className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
          <h2 className="display-xl text-[clamp(40px,7vw,104px)]">
            ¿Dudas con<br />tu talla? <span className="text-paso-lime">Escríbenos</span>
          </h2>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 shrink-0 items-center gap-3 rounded-full bg-[#25D366] px-7 font-display text-sm font-black tracking-wide text-[#062b14] shadow-[0_14px_30px_-14px_#25D366] transition hover:brightness-105"
          >
            <WhatsAppIcon className="size-5" />
            WHATSAPP {SITE.whatsappLabel}
          </a>
        </Reveal>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="logo" onClick={(e) => { e.preventDefault(); navGo('top') }} aria-label={`${SITE.name}, volver arriba`}>
              <LogoMark />{SITE.name}
            </a>
            <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-white/65">
              Zapatillas Nike, Adidas y Puma originales. Seis drops, un solo paso.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-[11px] font-bold tracking-[.2em] text-white/60 uppercase">Tienda</h3>
            <address className="space-y-3 text-sm not-italic text-white/80">
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-white">
                <MapPin className="mt-0.5 size-4 shrink-0 text-paso-lime" aria-hidden="true" />{SITE.address}
              </a>
              <a href={`mailto:${SITE.email}`} className="flex gap-2.5 hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-paso-lime" aria-hidden="true" />{SITE.email}
              </a>
            </address>
          </div>
          <div>
            <h3 className="mb-4 text-[11px] font-bold tracking-[.2em] text-white/60 uppercase">Horario</h3>
            <dl className="space-y-2 text-sm">
              {SITE.hours.map(([d, h]) => (
                <div key={d} className="flex gap-2.5">
                  <Clock className="mt-0.5 size-4 shrink-0 text-paso-lime" aria-hidden="true" />
                  <dt className="text-white/65">{d}</dt>
                  <dd className="ml-auto font-semibold sm:ml-2">{h}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="mb-4 text-[11px] font-bold tracking-[.2em] text-white/60 uppercase">Síguenos</h3>
            <ul className="flex gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${SITE.name} en ${label}`}
                    className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 transition hover:border-paso-lime hover:text-paso-lime">
                    <Icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
            <nav aria-label="Pie de página" className="mt-6">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
                {NAV_LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={'#' + l.target} className="hover:text-white"
                      onClick={(e) => { e.preventDefault(); navGo(l.target, 'filter' in l ? l.filter : undefined) }}>{l.label}</a>
                  </li>
                ))}
                <li><a href="#envios" className="hover:text-white" onClick={(e) => { e.preventDefault(); navGo('envios') }}>Envíos</a></li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <p>© {YEAR} {SITE.name}. Todos los derechos reservados.</p>
          <p>Nike, Adidas y Puma son marcas de sus respectivos dueños. {SITE.name} es revendedor independiente.</p>
        </div>
      </div>
      <p aria-hidden="true" className="pointer-events-none -mb-[.18em] text-center font-display text-[26vw] leading-[.8] font-black italic text-white/[.04] select-none [font-stretch:125%]">
        PASO
      </p>
    </footer>
  )
}
