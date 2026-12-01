import { principles } from '../content/site'
import { Monogram } from '../components/brand/Monogram'

export function Principles() {
  return (
    <section id="diferenciais" data-header-theme="dark" data-bg="#080808" className="relative overflow-hidden py-28 text-cream md:py-44">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(50% 45% at 18% 20%, rgba(197,164,119,0.07), transparent 70%)' }} />
      <Monogram className="pointer-events-none absolute -right-24 -bottom-24 h-[70vh] w-auto text-champagne/[0.06]" strokeWidth={1} />

      <div className="container-x relative grid gap-16 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-36">
            <span data-fade className="eyebrow flex items-center gap-4 text-champagne">
              <span className="hairline w-10" />
              03 — {principles.eyebrow}
            </span>
            <h2 data-split className="display mt-7 text-[2.8rem] md:text-[4rem] lg:text-[4.8rem]">
              {principles.title.join(' ')}
            </h2>
          </div>
        </div>

        <ol className="md:col-span-6 md:col-start-7">
          {principles.items.map((item, i) => (
            <li key={item.title} className="relative py-10 first:pt-0 md:py-14">
              <div className="flex gap-8 md:gap-12">
                <span
                  data-fade
                  className="font-serif text-[4.5rem] leading-[0.8] font-light text-transparent md:text-[6.5rem]"
                  style={{ WebkitTextStroke: '1px #C5A477' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="pt-1">
                  <h3 data-fade="0.1" className="font-serif text-[1.8rem] font-light md:text-[2.3rem]">
                    {item.title}
                  </h3>
                  <p data-fade="0.2" className="mt-4 max-w-sm text-[0.92rem] leading-[1.8] text-ash">
                    {item.text}
                  </p>
                </div>
              </div>
              <span data-line className="hairline absolute bottom-0 left-0 w-full bg-champagne/20" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
