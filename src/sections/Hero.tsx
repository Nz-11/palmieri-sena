import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { brand, hero } from '../content/site'
import { Dust, dustState } from '../components/Dust'
import { HeroRings } from '../components/HeroRings'
import { LogoSlot } from '../components/brand/LogoSlot'
import { BrandMonogram } from '../components/brand/Monogram'
import { isLowPowerDevice } from '../lib/device'
import { createFrameSequence, type FrameSequence } from '../lib/frameSequence'

/**
 * Trecho do scroll (em unidades da timeline, 0–10) em que a escultura gira.
 * A rotação vem de /public/hero-frames (scripts/extract-hero-frames.sh).
 */
const SPIN = { start: 0, end: 7.6 }

/** Cor do fundo da própria fotografia — integra imagem e página sem emenda. */
const IMAGE_BG = '#0e0d0c'
/** Verde profundo do site (--color-ink): onde a Hero assenta ao final. */
const PAGE_GREEN = '#253122'
/**
 * Véu verde em modo "screen": eleva apenas os pretos da fotografia para o
 * verde institucional profundo, preservando o bronze e as luzes douradas.
 */
const GREEN_LIFT = '#13210f'

/**
 * Enquadramento da "câmera": o ponto (fx, fy) da imagem (0–1) é levado
 * à posição (sx, sy) da tela (0–1) com zoom s.
 */
type Shot = { fx: number; fy: number; s: number; sx: number; sy: number; r?: number; rx?: number; ry?: number }

// A escultura gira sobre o próprio eixo: a câmera apenas desloca o enquadramento
// com suavidade para abrir espaço aos textos (sem inclinações 3D).
const SHOTS: Record<'desktop' | 'mobile', Record<'base' | 'face' | 'scales' | 'plate', Shot>> = {
  desktop: {
    base: { fx: 0.5, fy: 0.5, s: 1.0, sx: 0.5, sy: 0.5 },
    face: { fx: 0.5, fy: 0.42, s: 1.18, sx: 0.66, sy: 0.5 },
    scales: { fx: 0.5, fy: 0.45, s: 1.12, sx: 0.34, sy: 0.5 },
    plate: { fx: 0.5, fy: 0.5, s: 0.74, sx: 0.725, sy: 0.5 },
  },
  mobile: {
    base: { fx: 0.5, fy: 0.5, s: 0.7, sx: 0.5, sy: 0.68 },
    face: { fx: 0.5, fy: 0.4, s: 0.85, sx: 0.5, sy: 0.66 },
    scales: { fx: 0.5, fy: 0.42, s: 0.8, sx: 0.5, sy: 0.36 },
    plate: { fx: 0.5, fy: 0.51, s: 0.5, sx: 0.5, sy: 0.705 },
  },
}

/** Máscara radial de abertura: --reveal (0–140) abre a escultura a partir do foco de luz. */
const REVEAL_MASK =
  'radial-gradient(ellipse 70% 80% at 50% 38%, #000 calc(var(--reveal, 140) * 1%), transparent calc(var(--reveal, 140) * 1% + 45%))'

const PLATE_CLIP = { desktop: 'inset(12% 5% 12% 50%)', mobile: 'inset(46% 6% 5% 6%)' }

function Chars({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`line-mask inline-block ${className}`}>
      {[...text].map((ch, i) => (
        <span key={i} data-wm-char className="inline-block will-change-transform">
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </span>
  )
}

type Props = {
  reduced: boolean
  /** dispara a animação de abertura (após o loader) */
  play: boolean
  /** imagem decodificada e pronta para exibir */
  onReady: () => void
}

export function Hero({ reduced, play, onReady }: Props) {
  // fallback para dispositivos modestos (decidido uma única vez)
  const lite = useRef(isLowPowerDevice()).current
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const cam = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const seq = useRef<FrameSequence | null>(null)
  const counter = useRef<HTMLSpanElement>(null)

  // Sequência da rotação: libera o loader quando o 1º quadro está desenhado
  useEffect(() => {
    if (!canvas.current) return
    let done = false
    const ready = () => {
      if (done) return
      done = true
      onReady()
    }
    const s = createFrameSequence(canvas.current, ready)
    seq.current = s
    return () => {
      s.destroy()
      seq.current = null
    }
  }, [onReady])

  // Converte um enquadramento em valores GSAP (recalculados a cada refresh/resize)
  const shotVars = (shot: Shot) => ({
    x: () => (shot.sx - 0.5) * stage.current!.clientWidth - (shot.fx - 0.5) * cam.current!.offsetWidth * shot.s,
    y: () => (shot.sy - 0.5) * stage.current!.clientHeight - (shot.fy - 0.5) * cam.current!.offsetHeight * shot.s,
    xPercent: -50, // centraliza a câmera no palco (ver .hero-cam)
    yPercent: -50,
    scale: shot.s,
    rotation: shot.r ?? 0,
    rotationX: lite ? 0 : (shot.rx ?? 0),
    rotationY: lite ? 0 : (shot.ry ?? 0),
  })

  // Estado inicial (antes do primeiro paint)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add({ mobile: '(max-width: 767px)', desktop: '(min-width: 768px)' }, (c) => {
        gsap.set(cam.current, shotVars(SHOTS[c.conditions?.mobile ? 'mobile' : 'desktop'].base))
      })
      dustState.intensity = 0
      if (reduced) {
        gsap.set('[data-light]', { opacity: 0.3 })
        return
      }
      gsap.set('[data-shade]', { autoAlpha: 1 })
      gsap.set('[data-intro-cam]', { scale: 1.16, yPercent: 3, '--reveal': 0 })
      gsap.set('[data-ring]', { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap.set('[data-ring-dot]', { autoAlpha: 0 })
      gsap.set('[data-rings]', { autoAlpha: 0, scale: 0.94 })
      gsap.set('[data-light]', { opacity: 0 })
      gsap.set('[data-hero-logo]', { autoAlpha: 0, y: 18, scale: 0.96 })
      gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 18 })
      // o cabeçalho fica fora da seção: alvo resolvido no documento
      gsap.set(document.querySelector('[data-intro="header"]'), { autoAlpha: 0, y: -14 })
    }, section)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  // Abertura cinematográfica: a luz revela a escultura enquanto a câmera recua
  useEffect(() => {
    if (!play || reduced) return
    const ctx = gsap.context(() => {
      const header = document.querySelector('[data-intro="header"]')
      // a tipografia provisória só existe enquanto o logotipo oficial não for enviado
      const wordmark = !!section.current?.querySelector('[data-wm-char]')
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.to('[data-shade]', { autoAlpha: 0, duration: 1.6, ease: 'power2.inOut' }, 0)
        // a luz dourada nasce antes da escultura
        .fromTo('[data-light]', { opacity: 0 }, { opacity: 0.7, duration: 1.8, ease: 'power2.out' }, 0.15)
        // a escultura é revelada por uma máscara radial que se abre a partir da luz
        .to('[data-intro-cam]', { '--reveal': 140, duration: 3.4, ease: 'power2.inOut' }, 0.55)
        .set('[data-intro-cam]', { maskImage: 'none', webkitMaskImage: 'none' })
        .to('[data-intro-cam]', { scale: 1, yPercent: 0, duration: 4.2, ease: 'power3.out' }, 0.3)
        // anéis dourados desenhados num plano próprio
        .to('[data-rings]', { autoAlpha: 1, scale: 1, duration: 3.2, ease: 'power2.out' }, 1.5)
        .to('[data-ring]', { strokeDashoffset: 0, duration: 2.8, stagger: 0.22, ease: 'power2.inOut' }, 1.5)
        .to('[data-ring-dot]', { autoAlpha: 1, duration: 1.2, stagger: 0.2 }, 3.2)
        .fromTo(
          '[data-sweep]',
          { backgroundPosition: '130% 0%', autoAlpha: 1 },
          { backgroundPosition: '-40% 0%', duration: 3.2, ease: 'power2.inOut' },
          0.5,
        )
        .to('[data-sweep]', { autoAlpha: 0, duration: 0.8 }, 3.3)
        .to('[data-light]', { opacity: 0.4, duration: 2.4, ease: 'sine.inOut' }, 2.2)
        .to(dustState, { intensity: 1, duration: 3, ease: 'power1.inOut' }, 1)
        // logotipo (monograma + PALMIERI & SENA): o conteúdo do espaço pode ser o
        // arquivo oficial ou o provisório, por isso os estados iniciais vêm daqui
        .to('[data-hero-logo]', { autoAlpha: 1, y: 0, scale: 1, duration: 2.2, ease: 'power3.out' }, 1.8)
      if (wordmark) {
        tl.fromTo('[data-wm-char]', { yPercent: 115 }, { yPercent: 0, duration: 1.8, stagger: 0.035 }, 2.0)
          .fromTo('[data-wm-desc]', { autoAlpha: 0, letterSpacing: '1.4em' }, { autoAlpha: 1, letterSpacing: '0.75em', duration: 2.4 }, 2.6)
          .fromTo('[data-hero-rule]', { scaleX: 0 }, { scaleX: 1, duration: 1.8, ease: 'expo.inOut' }, 2.8)
      }
      if (header) tl.to(header, { autoAlpha: 1, y: 0, duration: 1.4, ease: 'power3.out' }, 3.1)
      tl.to('[data-hero-fade]', { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.14, ease: 'power3.out' }, 3.4)

    }, section)
    return () => ctx.revert()
  }, [play, reduced])

  // Paralaxe do ponteiro (somente dispositivos com mouse)
  useEffect(() => {
    if (reduced || lite || !window.matchMedia('(pointer: fine)').matches) return
    const xTo = gsap.quickTo('[data-pointer]', 'x', { duration: 1.6, ease: 'power3.out' })
    const yTo = gsap.quickTo('[data-pointer]', 'y', { duration: 1.6, ease: 'power3.out' })
    const rxTo = gsap.quickTo('[data-rings-pointer]', 'x', { duration: 2, ease: 'power3.out' })
    const ryTo = gsap.quickTo('[data-rings-pointer]', 'y', { duration: 2, ease: 'power3.out' })
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      xTo(-nx * 18)
      yTo(-ny * 12)
      rxTo(nx * 34)
      ryTo(ny * 22)
      dustState.px = nx * 2
      dustState.py = ny * 2
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced])

  // Timeline vinculada ao scroll — totalmente reversível
  useLayoutEffect(() => {
    if (reduced) {
      const root = section.current!
      // Movimento reduzido: sem câmera nem textos animados, mas a rotação continua —
      // ela é comandada pelo próprio scroll do usuário (nada se move sozinho).
      const header = ScrollTrigger.create({
        trigger: section.current,
        start: 'top top',
        end: 'bottom 80px',
        onToggle: (self) => document.documentElement.toggleAttribute('data-in-hero', self.isActive),
      })
      const spin = ScrollTrigger.create({
        trigger: section.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          seq.current?.seek(self.progress)
          // sem animação: a assinatura apenas sai de cena quando os textos sobem
          const hide = self.progress > 0.06
          root.querySelectorAll<HTMLElement>('[data-hero-left], [data-hero-right]').forEach((el) => {
            el.style.visibility = hide ? 'hidden' : ''
          })
        },
      })
      return () => {
        header.kill()
        spin.kill()
      }
    }
    const root = section.current!
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add({ mobile: '(max-width: 767px)', desktop: '(min-width: 768px)' }, (c) => {
        const mobile = !!c.conditions?.mobile
        const shots = SHOTS[mobile ? 'mobile' : 'desktop']

        gsap.set('[data-ch1-line], [data-ch2-word], [data-outro-line]', { yPercent: 115 })
        gsap.set('[data-ch1-fade], [data-outro-fade]', { autoAlpha: 0, y: 16 })
        gsap.set('[data-ch2-fade], [data-plate-line]', { autoAlpha: 0 })
        gsap.set('[data-ch2-rule]', { scaleX: 0 })

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true, // vínculo direto; o Lenis já suaviza o scroll
            invalidateOnRefresh: true,
            onLeave: () => document.documentElement.removeAttribute('data-in-hero'),
            onUpdate: (self) => {
              const p = self.progress
              document.documentElement.dataset.header = 'dark'
              document.documentElement.toggleAttribute('data-in-hero', self.isActive && p < 0.8)
              dustState.depth = p
              if (counter.current) counter.current.textContent = `0${Math.min(4, Math.floor(p * 4) + 1)}`
            },
          },
        })

        // ── Rotação da escultura: quadro a quadro, vinculada linearmente ao scroll
        const spin = { p: 0 }
        tl.fromTo(
          spin,
          { p: 0 },
          { p: 1, duration: SPIN.end - SPIN.start, onUpdate: () => seq.current?.seek(spin.p) },
          SPIN.start,
        )

        // ── Câmera: plano geral → rosto → balança → quadro editorial
        tl.fromTo(cam.current, shotVars(shots.base), { ...shotVars(shots.face), duration: 2.8, ease: 'sine.inOut' }, 1.2)
          .to(cam.current, { ...shotVars(shots.scales), duration: 2, ease: 'sine.inOut' }, 4.6)
          .to(cam.current, { ...shotVars(shots.plate), duration: 2.2, ease: 'power2.inOut' }, 7.2)

        // ── Luz dourada dinâmica (overlay: aquece o bronze sem alterar a cor original)
        tl.fromTo(
          '[data-light]',
          { '--lx': '50%', '--ly': '6%', opacity: 0.4 },
          { '--lx': '58%', '--ly': '16%', opacity: 0.85, duration: 2.8, ease: 'sine.inOut' },
          1.2,
        )
          .to('[data-light]', { '--lx': '30%', '--ly': '34%', opacity: 0.7, duration: 2, ease: 'sine.inOut' }, 4.6)
          .to('[data-light]', { '--lx': '60%', '--ly': '10%', opacity: 0.3, duration: 2, ease: 'sine.inOut' }, 7.4)

        // ── Reflexo metálico: uma faixa de luz atravessa o bronze conforme a câmera gira
        if (!lite) {
          tl.fromTo('[data-sheen]', { xPercent: -8, autoAlpha: 0 }, { xPercent: -30, autoAlpha: 1, duration: 2.8, ease: 'sine.inOut' }, 1.2)
            .to('[data-sheen]', { xPercent: -56, autoAlpha: 0.8, duration: 2, ease: 'sine.inOut' }, 4.6)
            .to('[data-sheen]', { xPercent: -70, autoAlpha: 0, duration: 1.2, ease: 'sine.in' }, 6.6)
        }

        // ── Anéis: plano intermediário — giram e aproximam-se mais devagar que a câmera
        tl.fromTo(
          '[data-rings-scroll]',
          { scale: 1, rotation: 0, xPercent: 0 },
          { scale: mobile ? 1.25 : 1.45, rotation: 14, xPercent: mobile ? 0 : 6, duration: 6, ease: 'sine.inOut' },
          1.2,
        ).to('[data-rings-scroll]', { autoAlpha: 0, scale: mobile ? 1.4 : 1.7, duration: 1.2, ease: 'power1.in' }, 7.2)

        // ── Vinheta: fecha nos planos próximos, abre na transição
        tl.fromTo('[data-vignette]', { opacity: 0.8 }, { opacity: 1, duration: 2.8, ease: 'sine.inOut' }, 1.2)
          .to('[data-vignette]', { opacity: 0.85, duration: 2, ease: 'sine.inOut' }, 4.6)
          .to('[data-vignette]', { opacity: 0.35, duration: 1.8, ease: 'sine.inOut' }, 7.4)

        // ── Sombras laterais para legibilidade dos capítulos
        tl.fromTo('[data-shade-left]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 1.8)
          .to('[data-shade-left]', { autoAlpha: 0, duration: 1 }, 4.4)
          .fromTo('[data-shade-right]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 4.8)
          .to('[data-shade-right]', { autoAlpha: 0, duration: 0.8 }, 7.2)

        // ── 0–20%: marca e headline se afastam em direções opostas
        tl.to('[data-hero-left]', { autoAlpha: 0, x: mobile ? 0 : -80, y: mobile ? -40 : 0, duration: 1.4 }, 0.5)
          .to('[data-hero-right]', { autoAlpha: 0, x: mobile ? 0 : 80, y: mobile ? 40 : 0, duration: 1.4 }, 0.7)
          .to('[data-mobile-fade]', { autoAlpha: 0, duration: 1.4 }, 0.7)

        // ── 25–45%: capítulo I (o rosto)
        tl.to('[data-ch1-line]', { yPercent: 0, duration: 1, stagger: 0.18, ease: 'power3.out' }, 2.6)
          .to('[data-ch1-fade]', { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power2.out' }, 3)
          .to('[data-ch1]', { autoAlpha: 0, y: -50, duration: 0.7 }, 4.3)

        // ── 50–72%: capítulo II (a balança)
        tl.to('[data-ch2-fade]', { autoAlpha: 1, duration: 0.8, stagger: 0.2 }, 5.2)
          .to('[data-ch2-word]', { yPercent: 0, duration: 0.9, stagger: 0.28, ease: 'power3.out' }, 5.3)
          .to('[data-ch2-rule]', { scaleX: 1, duration: 0.9, stagger: 0.28, ease: 'power2.inOut' }, 5.3)
          .to('[data-ch2]', { autoAlpha: 0, y: -50, duration: 0.6 }, 6.9)

        // ── 74–100%: a fotografia se recolhe num quadro sobre o creme
        tl.fromTo(
          '[data-frame]',
          { clipPath: 'inset(0% 0% 0% 0%)' },
          { clipPath: PLATE_CLIP[mobile ? 'mobile' : 'desktop'], duration: 1.9, ease: 'power2.inOut' },
          7.6,
        )
          // Luz dourada que se abre atrás do quadro enquanto o fundo assenta no verde do site
          .to(
            stage.current,
            {
              keyframes: [
                { backgroundColor: '#2b3222', duration: 0.5 },
                { backgroundColor: '#343826', duration: 0.5 },
                { backgroundColor: '#2a3424', duration: 0.45 },
                { backgroundColor: PAGE_GREEN, duration: 0.45 },
              ],
              ease: 'sine.inOut',
            },
            7.6,
          )
          .fromTo('[data-bloom]', { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'sine.out' }, 7.6)
          .to('[data-bloom]', { autoAlpha: 0, scale: 1.25, duration: 1.1, ease: 'sine.inOut' }, 8.5)
          .to('[data-progress]', { autoAlpha: 0, duration: 0.6 }, 7.4)
          .to(dustState, { intensity: 0.35, duration: 1.5 }, 7.6)
          .fromTo('[data-plate-line]', { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 1, ease: 'power2.out' }, 8.8)
          .to('[data-outro-fade]', { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 8.7)
          .to('[data-outro-line]', { yPercent: 0, duration: 1, stagger: 0.15, ease: 'power3.out' }, 8.8)

        // Barra de progresso + pausa final antes da próxima seção
        tl.fromTo('[data-progress-fill]', { scaleX: 0 }, { scaleX: 1, duration: 7.4 }, 0)
        tl.to({}, { duration: 0.4 }, 9.6)

        return () => {
          delete document.documentElement.dataset.header
          document.documentElement.removeAttribute('data-in-hero')
        }
      })
    }, root)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  return (
    <section
      id="top"
      ref={section}
      className={reduced ? 'relative' : 'relative h-[440vh] md:h-[560vh]'}
      aria-label="Apresentação"
    >
      <div ref={stage} className="sticky top-0 h-[100svh] w-full overflow-hidden" style={{ backgroundColor: IMAGE_BG }}>
        {/* Brilho dourado da transição (atrás do quadro) */}
        <div
          data-bloom
          aria-hidden
          className="pointer-events-none invisible absolute inset-0"
          style={{ background: 'radial-gradient(60% 70% at 70% 50%, rgba(232, 200, 150, 0.85), rgba(197, 164, 119, 0.35) 40%, transparent 72%)' }}
        />

        {/* ── Fotografia (camadas de câmera) ── */}
        <div data-frame className="absolute inset-0 isolate overflow-hidden" style={{ backgroundColor: IMAGE_BG }}>
          <div
            data-intro-cam
            className="absolute inset-0 will-change-transform [perspective:1800px]"
            style={{
              WebkitMaskImage: REVEAL_MASK,
              maskImage: REVEAL_MASK,
            }}
          >
            <div ref={cam} className="hero-cam will-change-transform">
              <div data-drift className="h-full w-full">
                <div data-pointer className="h-full w-full">
                  <div className="hero-photo relative isolate h-full w-full">
                  <canvas
                    ref={canvas}
                    role="img"
                    aria-label="Escultura em bronze da Justiça, vendada, segurando a balança e a espada, girando sob luz dourada"
                    width={1920}
                    height={1080}
                    className="block h-full w-full select-none"
                  />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Plano gráfico independente: anéis dourados */}
          <div data-rings className="pointer-events-none absolute inset-0 mix-blend-screen">
            <div data-rings-scroll className="absolute inset-0 will-change-transform">
              <div data-rings-pointer className="absolute inset-0">
                <HeroRings className="absolute inset-0 h-full w-full" />
              </div>
            </div>
          </div>

          {/* Reflexo metálico (transform apenas — sem repaint) */}
          {!reduced && !lite && (
            <div
              data-sheen
              aria-hidden
              className="pointer-events-none invisible absolute inset-y-0 left-0 w-[300%] mix-blend-soft-light will-change-transform"
              style={{
                background:
                  'linear-gradient(105deg, transparent 30%, rgba(255, 214, 150, 0.0) 38%, rgba(255, 214, 150, 0.55) 44%, rgba(255, 236, 200, 0.75) 46%, rgba(255, 214, 150, 0.55) 48%, transparent 56%)',
              }}
            />
          )}

          {/* Luz dourada dinâmica e varredura de abertura */}
          <div
            data-light
            className="pointer-events-none absolute inset-0 mix-blend-overlay"
            style={{
              background:
                'radial-gradient(42% 55% at var(--lx, 50%) var(--ly, 6%), rgba(255, 178, 96, 0.75), rgba(197, 164, 119, 0.18) 45%, transparent 72%)',
            }}
          />
          <div
            data-sweep
            className="pointer-events-none invisible absolute inset-0 mix-blend-overlay"
            style={{
              backgroundImage: 'linear-gradient(100deg, transparent 35%, rgba(255, 200, 130, 0.85) 50%, transparent 65%)',
              backgroundSize: '250% 100%',
            }}
          />

          {/* Profundidade: poeira dourada à frente da escultura */}
          <Dust active={!reduced && !lite} className="pointer-events-none absolute inset-0 h-full w-full" />

          {/* Sombras de leitura e vinheta */}
          <div
            data-shade-left
            className="pointer-events-none invisible absolute inset-0 bg-gradient-to-b from-[#0e0d0c]/90 via-[#0e0d0c]/40 to-transparent md:bg-gradient-to-r"
          />
          <div
            data-shade-right
            className="pointer-events-none invisible absolute inset-0 bg-gradient-to-t from-[#0e0d0c]/90 via-[#0e0d0c]/40 to-transparent md:bg-gradient-to-l"
          />
          <div
            data-vignette
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(130% 95% at 50% 42%, transparent 52%, rgba(8, 7, 6, 0.7) 100%)' }}
          />
          <div data-mobile-fade className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#0e0d0c] via-[#0e0d0c]/70 to-transparent md:hidden" />
          {/* Paleta institucional: pretos da cena elevados ao verde profundo */}
          <div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-screen" style={{ backgroundColor: GREEN_LIFT }} />
          <div data-shade className="pointer-events-none invisible absolute inset-0 bg-[#121a10]" />
        </div>

        {/* Filete dourado do quadro final */}
        <div
          data-plate-line
          aria-hidden
          className="pointer-events-none invisible absolute top-[calc(46%-10px)] right-[calc(6%-10px)] bottom-[calc(5%-10px)] left-[calc(6%-10px)] border border-champagne/60 md:top-[calc(12%-16px)] md:right-[calc(5%-16px)] md:bottom-[calc(12%-16px)] md:left-[calc(50%-16px)]"
        />

        {/* ── Abertura: assinatura à esquerda, indicação de rolagem à direita ── */}
        <div className="absolute inset-0 z-30 text-cream">
          <div className="container-x flex h-full flex-col justify-between pt-28 pb-10 md:flex-row md:items-center md:pt-0 md:pb-0">
            {/* Aplicação de destaque: monograma + PALMIERI & SENA.
                Com o arquivo oficial (brand.logos.full) ele ocupa este espaço;
                sem ele, monograma provisório + nome em tipografia. */}
            <div data-hero-left className="flex flex-col items-center text-center md:items-start md:text-left">
              <h1 className="sr-only">
                {brand.name} {brand.descriptor}
              </h1>
              <div data-hero-logo>
                <LogoSlot
                  src={brand.logos.full}
                  alt=""
                  className="w-[72vw] max-w-[min(26rem,31svh)] object-contain drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)] md:w-[27vw] md:min-w-[15rem] md:max-w-[30rem]"
                  fallback={
                    <div aria-hidden className="flex flex-col items-center md:items-start">
                      <BrandMonogram className="mb-3 h-11 w-auto text-champagne md:mb-8 md:h-[5.5vw] md:max-h-24 md:min-h-14" />
                      <span className="display flex flex-col items-center text-[11vw] leading-[0.9] tracking-[0.02em] md:items-start md:text-[6.2vw]">
                        <Chars text={brand.first.toUpperCase()} />
                        <span className="flex gap-[0.22em]">
                          <Chars text="&" className="text-champagne italic" />
                          <Chars text={brand.second.toUpperCase()} />
                        </span>
                      </span>
                      <span className="mt-4 flex items-center justify-center gap-4 md:mt-7 md:justify-start">
                        <span data-hero-rule className="hairline hidden w-12 md:block" />
                        <span data-wm-desc className="text-[0.62rem] font-medium tracking-[0.75em] text-champagne uppercase md:text-xs">
                          {brand.descriptor}
                        </span>
                      </span>
                    </div>
                  }
                />
              </div>
            </div>

            <div data-hero-right className="flex flex-col items-start md:max-w-[22rem] md:items-end md:text-right">
              {!reduced && (
                <span data-hero-fade className="hidden items-center gap-4 text-cream/70 md:flex">
                  <span className="text-[0.58rem] tracking-[0.36em] uppercase">{hero.scrollLabel}</span>
                  <span className="scroll-cue-line block h-10 w-px bg-cream/15" />
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Progresso da narrativa */}
        {!reduced && (
          <div data-progress className="absolute bottom-7 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-4 text-cream/60 md:flex">
            <span data-hero-fade className="flex items-center gap-4 font-serif text-sm">
              <span ref={counter}>01</span>
              <span className="relative block h-px w-28 bg-cream/20">
                <span data-progress-fill className="absolute inset-0 origin-left bg-champagne" />
              </span>
              <span>04</span>
            </span>
          </div>
        )}

        {/* ── Capítulo I: o rosto ── */}
        {!reduced && (
          <div data-ch1 className="absolute inset-x-0 top-24 z-30 text-cream md:top-1/2 md:-translate-y-1/2">
            <div className="container-x">
              <div className="md:max-w-[48%]">
                <span data-ch1-fade className="eyebrow invisible flex items-center gap-4 text-champagne opacity-0">
                  <span className="hairline w-10" />
                  {hero.chapterOne.eyebrow}
                </span>
                <p className="display mt-5 text-[7vw] leading-[1.06] sm:text-[2.2rem] md:text-[clamp(1.7rem,3.3vw,3.7rem)]">
                  {hero.chapterOne.lines.map((l, i) => (
                    <span key={l} className="line-mask">
                      <span data-ch1-line className={`block whitespace-nowrap ${i >= hero.chapterOne.accentFrom ? 'text-champagne italic' : ''}`}>
                        {l}
                      </span>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── Capítulo II: a balança ── */}
        {!reduced && (
          <div data-ch2 className="absolute inset-x-0 bottom-14 z-30 text-cream md:top-1/2 md:bottom-auto md:-translate-y-1/2">
            <div className="container-x flex justify-end">
              <div className="flex flex-col items-end gap-3 pr-14 md:pr-0">
                <span data-ch2-fade className="eyebrow invisible mb-3 text-champagne opacity-0">
                  {hero.chapterTwo.eyebrow}
                </span>
                {hero.chapterTwo.words.map((w, i) => (
                  <div key={w} className="flex items-center gap-3 md:gap-5">
                    <span data-ch2-rule className="hairline w-6 md:w-16" />
                    <span data-ch2-fade className="invisible text-[0.6rem] tracking-[0.3em] text-cream/50 opacity-0">
                      0{i + 1}
                    </span>
                    <span className="line-mask">
                      <span data-ch2-word className="display block text-[1.95rem] md:text-[3.4rem] lg:text-[4rem]">
                        {w}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Encerramento: transição para O Escritório ── */}
        {!reduced && (
          <div className="absolute inset-x-0 top-24 z-30 text-cream md:top-1/2 md:-translate-y-1/2">
            <div className="container-x">
              <div className="md:max-w-[44%]">
                <span data-outro-fade className="eyebrow invisible flex items-center gap-4 text-champagne opacity-0">
                  <span className="hairline w-10" />
                  {hero.outro.eyebrow}
                </span>
                <p className="display mt-6 text-[7.4vw] leading-[1.04] sm:text-[2.4rem] md:text-[clamp(1.8rem,3.3vw,3.8rem)]">
                  {hero.outro.lines.map((l, i) => (
                    <span key={l} className="line-mask">
                      <span data-outro-line className={`block whitespace-nowrap ${i === 2 ? 'text-champagne italic' : ''}`}>
                        {l}
                      </span>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Movimento reduzido: os mesmos textos, estáticos, rolando sobre a escultura */}
      {reduced && (
        <div className="relative z-30 -mt-[30svh] text-cream">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-ink/80 to-ink" />
          <div className="container-x relative grid gap-[28vh] pt-[30svh] pb-[24vh]">
            <div className="max-w-2xl">
              <span className="eyebrow flex items-center gap-4 text-champagne">
                <span className="hairline w-10" />
                {hero.chapterOne.eyebrow}
              </span>
              <p className="display mt-5 text-[2rem] leading-[1.1] md:text-[3.2rem]">
                {hero.chapterOne.lines.map((l, i) => (
                  <span key={l} className={i >= hero.chapterOne.accentFrom ? 'text-champagne italic' : ''}>
                    {l}{' '}
                  </span>
                ))}
              </p>
            </div>
            <div className="flex flex-col items-end gap-3 self-end pr-14 md:pr-20">
              <span className="eyebrow mb-3 text-champagne">{hero.chapterTwo.eyebrow}</span>
              {hero.chapterTwo.words.map((w, i) => (
                <div key={w} className="flex items-center gap-5">
                  <span className="hairline w-10 md:w-16" />
                  <span className="text-[0.6rem] tracking-[0.3em] text-cream/50">0{i + 1}</span>
                  <span className="display text-[2.2rem] md:text-[3.4rem]">{w}</span>
                </div>
              ))}
            </div>
            <div className="max-w-2xl">
              <span className="eyebrow flex items-center gap-4 text-champagne">
                <span className="hairline w-10" />
                {hero.outro.eyebrow}
              </span>
              <p className="display mt-6 text-[2rem] leading-[1.1] md:text-[3.2rem]">
                {hero.outro.lines.map((l, i) => (
                  <span key={l} className={i === 2 ? 'text-champagne italic' : ''}>
                    {l}{' '}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
