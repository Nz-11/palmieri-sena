import { gsap, ScrollTrigger, SplitText } from './gsap'

/**
 * Revelações declarativas por atributos, aplicadas a todas as seções
 * após o hero:
 *  data-split            → linhas reveladas por máscara
 *  data-fade             → surgimento suave (valor opcional = atraso)
 *  data-line             → linha dourada desenhada da esquerda
 *  data-mask             → imagem revelada por clip-path
 *  data-parallax="0.15"  → parallax moderado
 *  data-stagger          → filhos diretos em cascata
 */
export function initReveals(root: HTMLElement): () => void {
  const splits: SplitText[] = []

  const ctx = gsap.context(() => {
    root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
      const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' })
      splits.push(split)
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.3,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      })
    })

    root.querySelectorAll<HTMLElement>('[data-fade]').forEach((el) => {
      gsap.from(el, {
        autoAlpha: 0,
        y: 28,
        duration: 1.2,
        delay: parseFloat(el.dataset.fade || '0') || 0,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })

    root.querySelectorAll<HTMLElement>('[data-stagger]').forEach((el) => {
      gsap.from(el.children, {
        autoAlpha: 0,
        y: 36,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      })
    })

    root.querySelectorAll<HTMLElement>('[data-line]').forEach((el) => {
      gsap.from(el, {
        scaleX: 0,
        duration: 1.6,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    })

    root.querySelectorAll<HTMLElement>('[data-mask]').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.8,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        },
      )
    })

    root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      const amount = parseFloat(el.dataset.parallax || '0.15')
      gsap.fromTo(
        el,
        { yPercent: -amount * 50 },
        {
          yPercent: amount * 50,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
  }, root)

  ScrollTrigger.refresh()

  return () => {
    ctx.revert()
    splits.forEach((s) => s.revert())
  }
}
