import { Fragment } from 'react'
import { office } from '../content/site'
import { ArchPlate } from '../components/ArchPlate'

/** Destaca tipograficamente um trecho do parágrafo, sem alterar o texto. */
function Highlighted({ text, mark }: { text: string; mark: string }) {
  const parts = text.split(mark)
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && <em className="font-serif text-[1.12em] text-gold-light not-italic">{mark}</em>}
        </Fragment>
      ))}
    </>
  )
}

/** O Escritório: verde profundo, apresentação editorial do texto institucional. */
export function Office() {
  return (
    <section id="escritorio" data-header-theme="light" data-bg="#253122" className="relative pt-20 pb-28 text-cream md:pt-36 md:pb-44">
      <div className="container-x grid gap-16 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7 md:pt-6 lg:col-span-6">
          <p data-split className="display text-[1.9rem] leading-[1.18] md:text-[2.5rem] lg:text-[3rem]">
            {office.lead}
          </p>

          <div className="relative mt-12 md:mt-16 md:pl-16 lg:pl-24">
            {/* filete dourado vertical que guia a leitura */}
            <span aria-hidden className="absolute top-1 bottom-1 left-0 hidden w-px bg-gradient-to-b from-champagne/60 via-champagne/20 to-transparent md:left-6 md:block lg:left-12" />
            <div className="grid max-w-xl gap-7 text-[0.98rem] leading-[1.9] text-ash md:text-[1.02rem]">
              {office.body.map((p, i) => (
                <p key={i} data-fade={i * 0.12}>
                  <Highlighted text={p} mark={office.highlight} />
                </p>
              ))}
            </div>
            <div data-fade="0.3" className="mt-10 flex items-center gap-5">
              <span data-line className="hairline w-14" />
              <span className="font-serif text-xl text-cream/90 italic">{office.signature}</span>
            </div>
          </div>
        </div>

        <div className="relative md:col-span-5 md:col-start-8 lg:col-start-8">
          <div data-mask className="relative aspect-[4/5] overflow-hidden">
            <div data-parallax="0.16" className="absolute inset-x-0 -top-[10%] h-[120%]">
              <ArchPlate variant="arches" image={office.images.primary} className="h-full w-full" label="Imagem do escritório" />
            </div>
          </div>
          <div data-mask className="relative -mt-24 ml-auto aspect-square w-[52%] overflow-hidden border-[10px] border-ink md:-mt-32 md:-ml-24 md:mr-0">
            <ArchPlate variant="colonnade" image={office.images.secondary} className="h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
