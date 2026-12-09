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
              'radial-gradient(70% 90% at 50% 0%, rgba(197,164,119,0.26), transparent 70%), radial-gradient(60% 60% at 85% 100%, rgba(89,105,76,0.55), transparent 70%), linear-gradient(160deg, #46593f 0%, #394b35 50%, #2a3727 100%)',
          }}
        >
          {/* emblema grande, discreto, ao fundo */}
          <Icon className="absolute top-1/2 left-1/2 size-28 -translate-x-1/2 -translate-y-[58%] text-champagne/[0.2]" strokeWidth={0.6} />
          {/* filetes concêntricos (eco dos anéis da Hero) */}
          <svg className="absolute inset-0 h-full w-full text-champagne/25" preserveAspectRatio="none" viewBox="0 0 400 200">
            <ellipse cx="200" cy="96" rx="150" ry="78" fill="none" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            <ellipse cx="200" cy="96" rx="196" ry="104" fill="none" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      )}
      {/* overlay para legibilidade */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#263322] via-[#263322]/45 to-transparent" />

      <h3 className="absolute inset-x-0 bottom-6 px-6 text-center font-serif text-[1.85rem] leading-[1.1] font-light text-cream md:text-[2rem]">
        {area.prefix} <em className="text-champagne">{area.highlight}</em>
      </h3>
    </div>
  )
}

function ServiceCard({ area }: { area: ServiceArea }) {
  return (
    <article className="service-card group relative flex h-full flex-col overflow-hidden rounded-[3px] border border-forest/10 bg-[#fffdf9]">
      <CardHeader area={area} />

      {/* divisor dourado */}
      <div aria-hidden className="relative h-px bg-gradient-to-r from-transparent via-champagne/70 to-transparent">
        <span className="absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-champagne" />
      </div>

      <div className="flex flex-1 flex-col px-6 pt-7 pb-6 md:px-7">
        <p className="text-center text-[0.86rem] leading-[1.75] text-green-mute">{area.description}</p>

        {area.services.length > 0 ? (
          <ul className="mt-6 divide-y divide-forest/10 border-t border-forest/10">
            {area.services.map((s) => (
              <li key={s} className="flex items-start gap-3.5 py-3 text-[0.86rem] leading-snug text-green-ink">
                <span aria-hidden className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full border border-champagne/60 bg-champagne/10 text-gold-deep">
                  <Check className="size-3" strokeWidth={2} />
                </span>
                {s}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 mb-6 border-t border-forest/10 pt-5 text-center font-serif text-[1.05rem] text-gold-deep italic">
            {services.emptyServices}
          </p>
        )}

        {/* botão sempre alinhado ao pé do card */}
        <a
          href={whatsappLink(area)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${services.cta} sobre ${area.prefix} ${area.highlight} pelo WhatsApp (abre em nova aba)`}
          className="service-cta relative mt-auto flex items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-[0.68rem] font-semibold tracking-[0.24em] text-ivory uppercase"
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
    <section id="atuacao" data-header-theme="light" data-bg="#fbf7f0" className="relative py-28 text-green-ink md:py-40">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span data-fade className="eyebrow inline-flex items-center gap-4 text-gold-deep">
            <span className="hairline w-10" />
            02 — {services.eyebrow}
            <span className="hairline w-10" />
          </span>
          <h2 data-split className="display mt-7 text-[2.8rem] text-forest md:text-[4.4rem] lg:text-[5.2rem]">
            {services.title}
          </h2>
          <p data-fade="0.2" className="mx-auto mt-7 max-w-2xl text-[0.98rem] leading-[1.8] text-green-mute md:text-[1.05rem]">
            {services.subtitle.before}
            <strong className="font-semibold text-forest">{services.subtitle.highlight}</strong>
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
