import { team, type TeamMember } from '../content/site'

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

/** Apresentação da profissional: nome em composição tipográfica + texto de apresentação. */
function Profile({ m }: { m: TeamMember }) {
  return (
    <article className="relative grid gap-12 md:gap-14 lg:grid-cols-12 lg:items-end lg:gap-10">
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
      </div>

      <div className="relative lg:col-span-5 lg:pb-3">
        <p data-fade="0.15" className="font-serif text-[1.45rem] leading-snug text-cream/90 italic md:text-[1.75rem]">
          {m.role}
        </p>
        {m.registry && (
          <p data-fade="0.2" className="mt-4 text-[0.7rem] tracking-[0.2em] text-ash/80 uppercase">
            {m.registry}
          </p>
        )}
        <p data-fade="0.25" className="mt-8 border-l border-champagne/40 pl-6 text-[1.02rem] leading-[1.85] text-cream/80 md:mt-10 md:text-[1.08rem]">
          {m.intro}
        </p>
      </div>
    </article>
  )
}

export function Team() {
  const many = team.members.length > 1
  return (
    <section id="equipe" data-header-theme="light" data-bg="#394b35" className="relative overflow-hidden py-28 text-cream md:py-44">
      {/* moldura discreta da seção */}
      <div aria-hidden className="pointer-events-none absolute inset-x-6 inset-y-10 border border-champagne/[0.14] md:inset-x-10 md:inset-y-14" />

      <div className="container-x relative">
        <span data-fade className="eyebrow flex items-center gap-4 text-champagne">
          <span className="hairline w-10" />
          03 — {many ? team.eyebrow.many : team.eyebrow.one}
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
