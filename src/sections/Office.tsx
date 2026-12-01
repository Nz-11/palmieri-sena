import { office } from '../content/site'
import { ArchPlate } from '../components/ArchPlate'

export function Office() {
  return (
    <section id="escritorio" data-header-theme="light" data-bg="#080808" className="relative pt-20 pb-28 text-cream md:pt-36 md:pb-44">
      <div className="container-x grid gap-16 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-6 md:pt-10">
          <p data-split className="display text-[1.9rem] leading-[1.15] md:text-[2.6rem] lg:text-[3.1rem]">
            {office.lead}
          </p>
          <div className="mt-12 grid gap-6 text-[0.95rem] leading-[1.8] text-ash md:mt-16 md:max-w-md md:pl-24">
            {office.body.map((p, i) => (
              <p key={i} data-fade={i * 0.12}>
                {p}
              </p>
            ))}
            <div data-fade="0.3" className="mt-6 flex items-center gap-5">
              <span data-line className="hairline w-14" />
              <span className="font-serif text-xl italic">{office.signature}</span>
            </div>
          </div>
        </div>

        <div className="relative md:col-span-5 md:col-start-8">
          <div data-mask className="relative aspect-[4/5] overflow-hidden">
            <div data-parallax="0.16" className="absolute inset-x-0 -top-[10%] h-[120%]">
              <ArchPlate variant="arches" image={office.images.primary} className="h-full w-full" label="Imagem do escritório" />
            </div>
          </div>
          <div data-mask className="relative -mt-24 ml-auto aspect-square w-[52%] overflow-hidden border-[10px] border-ink md:-mt-32 md:-ml-24 md:mr-0">
            <ArchPlate variant="colonnade" image={office.images.secondary} className="h-full w-full" />
          </div>
          <span className="eyebrow mt-6 block text-ash/80 md:absolute md:top-1/2 md:-right-10 md:mt-0 md:[writing-mode:vertical-rl]">
            Arquitetura · Método · Permanência
          </span>
        </div>
      </div>

      <div className="container-x mt-28 md:mt-44">
        <div className="mx-auto max-w-4xl text-center">
          <span data-line className="hairline mx-auto mb-10 w-24 origin-center" />
          <p data-split className="display text-[2.2rem] md:text-[3.6rem] lg:text-[4.4rem]">
            Precisão no método. <em className="text-champagne">Serenidade</em> na condução.
          </p>
        </div>
      </div>
    </section>
  )
}
