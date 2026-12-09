import { ArrowUp } from 'lucide-react'
import { brand, contact, footer, nav, social } from '../content/site'
import { BrandMonogram } from '../components/brand/Monogram'
import { LogoSlot } from '../components/brand/LogoSlot'
import { Wordmark } from '../components/brand/Wordmark'
import { scrollToTarget } from '../lib/smoothScroll'

/** Rodapé: verde profundo, informações essenciais e filetes dourados. */
export function Footer() {
  const info = [
    { label: 'WhatsApp', value: contact.whatsapp, href: social.whatsapp.href, external: true },
    { label: 'E-mail', value: contact.email, href: `mailto:${contact.email}` },
    { label: 'Atendimento', value: contact.coverage },
    { label: 'Horários', value: contact.hours },
  ]

  return (
    <footer data-header-theme="dark" className="relative border-t border-champagne/25 bg-charcoal text-cream">
      <div className="container-x md:pr-24 lg:pr-28">
        <div className="grid gap-14 border-b border-champagne/15 py-16 md:py-24 lg:grid-cols-12 lg:gap-10">
          <div data-fade className="lg:col-span-3">
            <LogoSlot
              src={brand.logos.full}
              alt={`${brand.name} ${brand.descriptor}`}
              className="h-24 w-auto object-contain md:h-28"
              fallback={
                <div className="flex items-center gap-4">
                  <BrandMonogram className="h-12 w-auto text-champagne" />
                  <Wordmark />
                </div>
              }
            />
          </div>

          <dl data-stagger className="grid gap-10 sm:grid-cols-2 lg:col-span-9 lg:gap-8 xl:grid-cols-4">
            {info.map((item) => (
              <div key={item.label} className="border-t border-champagne/20 pt-5">
                <dt className="eyebrow text-champagne">{item.label}</dt>
                <dd className="mt-3 font-serif text-[1.25rem] leading-snug font-light text-cream/90">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="[overflow-wrap:anywhere] transition-colors sm:whitespace-nowrap duration-500 hover:text-gold-light"
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-8 border-b border-champagne/10 py-8 md:flex-row md:items-center md:justify-between">
          <nav className="flex flex-wrap gap-x-10 gap-y-3" aria-label="Rodapé">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToTarget(n.href)
                }}
                className="text-[0.65rem] tracking-[0.24em] text-ash uppercase transition-colors hover:text-champagne"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="group flex items-center gap-3 self-start text-[0.65rem] tracking-[0.24em] text-ash uppercase transition-colors hover:text-champagne md:self-auto"
          >
            Voltar ao topo
            <ArrowUp className="size-4 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1} />
          </button>
        </div>
        <div className="flex flex-col gap-2 py-8 pr-16 text-[0.68rem] tracking-[0.06em] text-ash/70 md:flex-row md:justify-between md:pr-0">
          <span>© {new Date().getFullYear()} Palmieri &amp; Sena Advocacia. Todos os direitos reservados.</span>
          {footer.legal && <span>{footer.legal}</span>}
        </div>
      </div>
    </footer>
  )
}
