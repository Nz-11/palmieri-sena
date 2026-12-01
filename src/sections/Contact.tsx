import { ArrowUpRight } from 'lucide-react'
import { contact } from '../content/site'
import { Monogram } from '../components/brand/Monogram'

const digits = (s: string) => s.replace(/[^\d+]/g, '')

/** Contato: preto principal, tipografia creme e CTA dourado. */
export function Contact() {
  const info = [
    { label: 'E-mail', lines: [contact.email], href: `mailto:${contact.email}` },
    { label: 'Telefone', lines: [contact.phone, `WhatsApp ${contact.whatsapp}`], href: `tel:${digits(contact.phone)}` },
    { label: 'Endereço', lines: contact.address, href: contact.mapUrl ?? undefined },
    { label: 'Atendimento', lines: [contact.hours] },
  ]

  return (
    <section id="contato" data-header-theme="dark" data-bg="#080808" className="relative overflow-hidden py-28 text-cream md:py-44">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(55% 50% at 82% 18%, rgba(197,164,119,0.08), transparent 70%)' }} />
      <Monogram className="pointer-events-none absolute top-24 -right-20 h-[62vh] w-auto text-champagne/[0.05]" />
      <div className="container-x relative">
        <span data-fade className="eyebrow flex items-center gap-4 text-champagne">
          <span className="hairline w-10" />
          05 — {contact.eyebrow}
        </span>

        <div className="mt-8 grid gap-12 md:grid-cols-12 md:items-end">
          <h2 data-split className="display text-[3rem] md:col-span-8 md:text-[5.4rem] lg:text-[7rem]">
            {contact.title[0]} <em className="text-champagne">{contact.title[1]}</em>
          </h2>
          <div className="md:col-span-4">
            <p data-fade className="text-[0.95rem] leading-[1.8] text-ash">
              {contact.text}
            </p>
            <a
              data-fade="0.15"
              href={`mailto:${contact.email}`}
              className="group relative mt-10 inline-flex items-center gap-6 overflow-hidden border border-champagne/70 bg-champagne/[0.06] px-8 py-5 text-gold-light text-[0.7rem] font-medium tracking-[0.28em] uppercase"
            >
              <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-champagne transition-transform duration-700 ease-[var(--ease-silk)] group-hover:scale-x-100" />
              <span className="relative transition-colors duration-500 group-hover:text-ink">{contact.cta}</span>
              <ArrowUpRight className="relative size-4 transition-[color,transform] duration-500 group-hover:rotate-45 group-hover:text-ink" strokeWidth={1.25} />
            </a>
          </div>
        </div>

        <div data-stagger className="mt-24 grid gap-10 border-t border-champagne/15 pt-12 sm:grid-cols-2 md:mt-32 lg:grid-cols-4">
          {info.map((item) => (
            <div key={item.label}>
              <span className="eyebrow text-champagne">{item.label}</span>
              <div className="mt-4 space-y-1 font-serif text-[1.3rem] leading-snug font-light">
                {item.href ? (
                  <a
                    href={item.href}
                    className="block transition-colors hover:text-champagne"
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                  >
                    {item.lines.map((l) => (
                      <span key={l} className="block break-words">
                        {l}
                      </span>
                    ))}
                  </a>
                ) : (
                  item.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
