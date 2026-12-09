import { ArrowUpRight } from 'lucide-react'
import { contact, social } from '../content/site'

/** Trecho final do título exibido em itálico (apenas tipografia; o texto não muda). */
const TITLE_ACCENT = 'com uma conversa.'

/** Contato: bege institucional, título em verde e botão de destaque (WhatsApp, verde). */
export function Contact() {
  const [before] = contact.title.split(TITLE_ACCENT)
  const hasAccent = contact.title.endsWith(TITLE_ACCENT)

  return (
    <section id="contato" data-header-theme="dark" data-bg="#e5d8c8" className="relative overflow-hidden py-28 text-green-ink md:py-44">
      {/* brilho e arcos dourados discretos (eco dos anéis da Hero) */}
      {/* o brilho nasce abaixo da borda superior: durante a transição de cor do fundo
          (verde → bege) ele não aparece sobre o verde da seção anterior */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(55% 60% at 82% 38%, rgba(251,247,240,0.7), transparent 70%)',
          maskImage: 'linear-gradient(to bottom, transparent 0%, #000 40%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 40%)',
        }}
      />
      <svg aria-hidden viewBox="0 0 600 600" className="pointer-events-none absolute -right-40 -bottom-56 h-[40rem] w-[40rem] text-champagne/40 md:-right-24 md:-bottom-72 md:h-[56rem] md:w-[56rem]">
        {[290, 225, 160].map((r) => (
          <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>

      <div className="container-x relative">
        <span data-fade className="eyebrow flex items-center gap-4 text-gold-deep">
          <span className="hairline w-10" />
          04 — {contact.eyebrow}
        </span>

        <div className="mt-8 grid gap-12 md:grid-cols-12 md:items-end md:gap-10">
          <h2 data-split className="display text-[2.7rem] leading-[1.02] text-forest md:col-span-8 md:text-[4.6rem] lg:text-[6rem]">
            {hasAccent ? (
              <>
                {before}
                <em className="text-moss">{TITLE_ACCENT}</em>
              </>
            ) : (
              contact.title
            )}
          </h2>
          <div className="md:col-span-4 md:pb-3">
            <span data-line className="hairline mb-8 w-16" />
            <p data-fade className="text-[1rem] leading-[1.85] text-green-mute md:text-[1.05rem]">
              {contact.text}
            </p>
            <a
              data-fade="0.15"
              href={social.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${contact.cta} pelo WhatsApp (abre em nova aba)`}
              className="service-cta group relative mt-10 inline-flex items-center gap-5 overflow-hidden rounded-full py-5 pr-7 pl-9 text-[0.72rem] font-semibold tracking-[0.28em] text-ivory uppercase"
            >
              <span className="relative">{contact.cta}</span>
              <span aria-hidden className="relative flex size-8 items-center justify-center rounded-full border border-champagne/60 transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-silk)] group-hover:rotate-45 group-hover:border-champagne group-hover:bg-champagne/20">
                <ArrowUpRight className="size-4" strokeWidth={1.5} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
