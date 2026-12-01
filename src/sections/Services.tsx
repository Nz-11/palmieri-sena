import { Briefcase, Building2, Calculator, Check, HandCoins, HeartHandshake, HeartPulse, House, Scale, ShoppingBag, type LucideIcon } from 'lucide-react'
import { WhatsAppIcon } from '../components/brand/WhatsAppIcon'
import { services, social, type ServiceArea, type ServiceIcon } from '../content/site'

const ICONS: Record<ServiceIcon, LucideIcon> = {
  civil: Scale,
  imobiliario: House,
  previdenciario: HandCoins,
  familia: HeartHandshake,
  trabalhista: Briefcase,
  saude: HeartPulse,
  consumidor: ShoppingBag,
  empresarial: Building2,
  tributario: Calculator,
}

function whatsappLink(area: ServiceArea) {
  const name = `${area.prefix} ${area.highlight}`
  const text = services.whatsappMessage.replace('{area}', name)
  return `${social.whatsapp.href}?text=${encodeURIComponent(text)}`
}

/** Cabeçalho do card: fotografia (se houver) ou composição em bronze com o emblema da área. */
function CardHeader({ area }: { area: ServiceArea }) {
  const Icon = ICONS[area.icon]
  return (
    <div className="relative h-44 overflow-hidden md:h-48">
      {area.image ? (
        <img
          src={area.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-silk)] group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-silk)] group-hover:scale-105"
          style={{
            background:
              'radial-gradient(70% 90% at 50% 0%, rgba(197,164,119,0.30), transparent 70%), radial-gradient(60% 60% at 85% 100%, rgba(138,111,72,0.22), transparent 70%), linear-gradient(160deg, #241c13 0%, #120e0a 55%, #0b0907 100%)',
          }}
        >
          {/* emblema grande, discreto, ao fundo */}
          <Icon className="absolute top-1/2 left-1/2 size-28 -translate-x-1/2 -translate-y-[58%] text-champagne/[0.13]" strokeWidth={0.6} />
          {/* filetes concêntricos (eco dos anéis da Hero) */}
          <svg className="absolute inset-0 h-full w-full text-champagne/15" preserveAspectRatio="none" viewBox="0 0 400 200">
            <ellipse cx="200" cy="96" rx="150" ry="78" fill="none" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            <ellipse cx="200" cy="96" rx="196" ry="104" fill="none" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      )}
      {/* overlay para legibilidade */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0d0b09] via-[#0d0b09]/55 to-[#0d0b09]/10" />

      <h3 className="absolute inset-x-0 bottom-6 px-6 text-center font-serif text-[1.85rem] leading-[1.1] font-light text-cream md:text-[2rem]">
        {area.prefix} <em className="text-champagne">{area.highlight}</em>
      </h3>
    </div>
  )
}

function ServiceCard({ area }: { area: ServiceArea }) {
  return (
    <article className="service-card group relative flex h-full flex-col overflow-hidden rounded-[3px] border border-champagne/15 bg-[#0f0d0b]">
      <CardHeader area={area} />

      {/* divisor dourado */}
      <div aria-hidden className="relative h-px bg-gradient-to-r from-transparent via-champagne/70 to-transparent">
        <span className="absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-champagne" />
      </div>

      <div className="flex flex-1 flex-col px-6 pt-7 pb-6 md:px-7">
        <p className="text-center text-[0.86rem] leading-[1.75] text-ash">{area.description}</p>

        {area.services.length > 0 ? (
          <ul className="mt-6 divide-y divide-champagne/10 border-t border-champagne/10">
            {area.services.map((s) => (
              <li key={s} className="flex items-start gap-3.5 py-3 text-[0.86rem] leading-snug text-cream/85">
                <span aria-hidden className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full border border-champagne/50 bg-champagne/10 text-champagne">
                  <Check className="size-3" strokeWidth={2} />
                </span>
                {s}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 border-t border-champagne/10 pt-5 text-center font-serif text-[1.05rem] text-champagne/80 italic">
            {services.emptyServices}
          </p>
        )}

        {/* botão sempre alinhado ao pé do card */}
        <a
          href={whatsappLink(area)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${services.cta} sobre ${area.prefix} ${area.highlight} pelo WhatsApp (abre em nova aba)`}
          className="service-cta relative mt-auto flex items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-[0.68rem] font-semibold tracking-[0.24em] text-ink uppercase"
        >
          <WhatsAppIcon className="relative size-[1.05rem]" />
          <span className="relative">{services.cta}</span>
        </a>
      </div>
    </article>
  )
}

export function Services() {
  return (
    <section id="atuacao" data-header-theme="light" data-bg="#111111" className="relative py-28 text-cream md:py-40">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span data-fade className="eyebrow inline-flex items-center gap-4 text-champagne">
            <span className="hairline w-10" />
            02 — {services.eyebrow}
            <span className="hairline w-10" />
          </span>
          <h2 data-split className="display mt-7 text-[2.8rem] md:text-[4.4rem] lg:text-[5.2rem]">
            {services.title}
          </h2>
          <p data-fade="0.2" className="mx-auto mt-7 max-w-2xl text-[0.98rem] leading-[1.8] text-ash md:text-[1.05rem]">
            {services.subtitle.before}
            <strong className="font-medium text-champagne">{services.subtitle.highlight}</strong>
            {services.subtitle.after}
          </p>
        </div>

        <ul data-stagger className="mt-16 grid gap-6 sm:grid-cols-2 md:mt-24 lg:grid-cols-3 lg:gap-7">
          {services.areas.map((area) => (
            <li key={area.highlight} className="h-full">
              <ServiceCard area={area} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
