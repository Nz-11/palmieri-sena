import { useCallback, useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { BrandMonogram } from './brand/Monogram'

/** Abertura: o símbolo é desenhado enquanto a imagem da Hero carrega. */
export function Loader({ ready, onDone }: { ready: boolean; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const idle = useRef<gsap.core.Tween | null>(null)
  const ctx = useRef<gsap.Context | null>(null)

  useEffect(() => {
    ctx.current = gsap.context(() => {
      gsap.from('[data-loader-mark]', { autoAlpha: 0, scale: 0.94, duration: 1.6, ease: 'power2.out' })
      gsap.from('[data-loader-text]', { autoAlpha: 0, y: 10, duration: 1.2, delay: 0.4 })
      idle.current = gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 0.7, duration: 3.5, ease: 'power2.out' })
    }, root)
    return () => {
      ctx.current?.revert()
      ctx.current = null
    }
  }, [])

  // o traço é desenhado no símbolo provisório (SVG) assim que ele é montado;
  // o arquivo oficial, quando existir, apenas surge com o fade acima
  const drawMark = useCallback((official: boolean) => {
    if (official) return
    ctx.current?.add(() => {
      gsap.from('[data-loader-mark] path', { strokeDasharray: 140, strokeDashoffset: 140, duration: 2, ease: 'power2.inOut', stagger: 0.12 })
    })
  }, [])

  useEffect(() => {
    if (!ready) return
    idle.current?.kill()
    const tl = gsap.timeline({ onComplete: onDone })
    tl.to(bar.current, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' })
      .to('[data-loader-inner]', { autoAlpha: 0, y: -12, duration: 0.7, ease: 'power2.in' }, '+=0.15')
      .to(root.current, { autoAlpha: 0, duration: 1, ease: 'power2.inOut' }, '-=0.2')
    return () => {
      tl.kill()
    }
  }, [ready, onDone])

  return (
    <div ref={root} className="fixed inset-0 z-[80] flex items-center justify-center bg-abyss text-cream" aria-hidden>
      <div data-loader-inner className="flex flex-col items-center">
        <span data-loader-mark className="block">
          <BrandMonogram className="h-16 w-auto text-champagne" onResolve={drawMark} />
        </span>
        <span data-loader-text className="mt-7 font-serif text-sm tracking-[0.42em] uppercase">
          Palmieri &amp; Sena
        </span>
        <span className="mt-6 block h-px w-28 overflow-hidden bg-cream/10">
          <span ref={bar} className="block h-full origin-left bg-champagne" />
        </span>
      </div>
    </div>
  )
}
