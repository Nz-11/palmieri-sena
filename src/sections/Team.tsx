import { Fragment } from 'react'
import { social, team, type TeamMember } from '../content/site'
import { WhatsAppIcon } from '../components/brand/WhatsAppIcon'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI']

/** Trechos entre *asteriscos* viram destaque dourado. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*(.+?)\*/g).map((part, i) =>
        i % 2 ? (
          <em key={i} className="text-champagne not-italic">
            {part}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

/** Losango dourado usado como ornamento. */
function Diamond({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`block size-1.5 rotate-45 bg-champagne ${className}`} />
}

/** Arcos concêntricos discretos ao fundo do nome (eco dos anéis da Hero). */
function Arcs() {
  return (
    <svg aria-hidden viewBox="0 0 600 600" className="pointer-events-none absolute -top-24 -left-40 h-[38rem] w-[38rem] text-champagne/[0.09] md:-top-32 md:-left-48 md:h-[52rem] md:w-[52rem]">
      {[290, 230, 170].map((r) => (
        <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      <line x1="300" y1="0" x2="300" y2="600" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function Profile({ m }: { m: TeamMember }) {
  const wa = `${social.whatsapp.href}?text=${encodeURIComponent(m.whatsappMessage)}`
  return (
    <article className="relative">
      <div className="relative grid gap-14 md:gap-16 lg:grid-cols-12 lg:gap-10">
        {/* ── Identidade: nome, especialidade, experiência ── */}
        <div className="relative lg:col-span-7">
          <Arcs />
          <h3 data-split className="display relative text-[3.1rem] leading-[0.98] sm:text-[4.2rem] md:text-[5.4rem] lg:text-[5.6rem] xl:text-[6.4rem]">
            {m.nameLines.map((line, i) => (
              <span key={line} className={`block ${i === m.highlightLine ? 'text-champagne italic' : ''}`}>
                {line}
              </span>
            ))}
          </h3>
          <span data-line className="relative mt-9 block h-px w-24 origin-left bg-champagne md:mt-11" />
          <p data-fade="0.15" className="relative mt-7 max-w-md font-serif text-[1.45rem] leading-snug text-cream/85 italic md:text-[1.7rem]">
            {m.role}
          </p>
          {m.registry && (
            <p data-fade="0.2" className="relative mt-4 text-[0.7rem] tracking-[0.2em] text-ash/80 uppercase">
              {m.registry}
            </p>
          )}

          {m.experience && (
            <div data-fade="0.25" className="relative mt-12 inline-flex items-center gap-6 border border-champagne/25 py-5 pr-8 pl-6 md:mt-14">
              {/* cantos dourados */}
              <span aria-hidden className="absolute -top-px -left-px size-3 border-t border-l border-champagne" />
              <span aria-hidden className="absolute -right-px -bottom-px size-3 border-r border-b border-champagne" />
              <span className="font-serif text-[3.6rem] leading-none font-light text-champagne md:text-[4.4rem]">{m.experience.value}</span>
              <span className="max-w-[9rem] text-[0.68rem] leading-[1.7] tracking-[0.22em] text-cream/80 uppercase">{m.experience.label}</span>
            </div>
          )}
        </div>

        {/* ── Apresentação e texto institucional ── */}
        <div className="relative lg:col-span-5 lg:pt-4">
          <p data-fade className="text-[1.02rem] leading-[1.85] text-cream/85 md:text-[1.08rem]">
            {m.intro}
          </p>
          <ol data-stagger className="mt-10 border-t border-champagne/15">
            {m.blocks.map((b, i) => (
              <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-4 border-b border-champagne/15 py-6">
                <span className="pt-0.5 font-serif text-sm text-champagne">{ROMAN[i] ?? i + 1}</span>
                <p className="text-[0.92rem] leading-[1.8] text-ash">
                  <Rich text={b} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ── Frase de destaque + contato ── */}
      <div className="relative mt-20 md:mt-28">
          {m.quote && (
            <figure data-fade className="relative mx-auto max-w-4xl px-2 text-center">
              <div aria-hidden className="flex items-center justify-center gap-4">
                <span className="h-px w-16 bg-gradient-to-r from-transparent to-champagne/70 md:w-28" />
                <Diamond />
                <span className="h-px w-16 bg-gradient-to-l from-transparent to-champagne/70 md:w-28" />
              </div>
              <blockquote className="display mt-9 text-[2.2rem] leading-[1.12] md:text-[3.6rem] lg:text-[4.2rem]">
                <span className="text-champagne">“</span>
                {m.quote}
                <span className="text-champagne">”</span>
              </blockquote>
            </figure>
          )}
          <div data-fade="0.15" className="mt-12 flex justify-center">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${team.cta} pelo WhatsApp (abre em nova aba)`}
              className="service-cta relative inline-flex items-center gap-3 overflow-hidden rounded-full px-8 py-4 text-[0.7rem] font-semibold tracking-[0.24em] text-ink uppercase"
            >
              <WhatsAppIcon className="relative size-[1.1rem]" />
              <span className="relative">{team.cta}</span>
            </a>
          </div>
      </div>
    </article>
  )
}

export function Team() {
  const many = team.members.length > 1
  return (
    <section id="equipe" data-header-theme="light" data-bg="#111111" className="relative overflow-hidden py-28 text-cream md:py-44">
      {/* moldura discreta da seção */}
      <div aria-hidden className="pointer-events-none absolute inset-x-6 inset-y-10 border border-champagne/[0.07] md:inset-x-10 md:inset-y-14" />

      <div className="container-x relative">
        <span data-fade className="eyebrow flex items-center gap-4 text-champagne">
          <span className="hairline w-10" />
          04 — {many ? team.eyebrow.many : team.eyebrow.one}
        </span>

        <div className="mt-12 space-y-32 md:mt-16 md:space-y-44">
          {team.members.map((m) => (
            <Profile key={m.name} m={m} />
          ))}
        </div>
      </div>
    </section>
  )
}
