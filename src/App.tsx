import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from './lib/gsap'
import { prefersReducedMotion } from './lib/device'
import { setScrollLocked, startSmoothScroll } from './lib/smoothScroll'
import { initReveals } from './lib/reveals'
import { Header } from './components/Header'
import { Loader } from './components/Loader'
import { Hero } from './sections/Hero'
import { Office } from './sections/Office'
import { Services } from './sections/Services'
import { Principles } from './sections/Principles'
import { Team } from './sections/Team'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { FloatingContact } from './components/FloatingContact'

export default function App() {
  const [reduced] = useState(prefersReducedMotion)
  const [sceneReady, setSceneReady] = useState(false)
  const [fontsReady, setFontsReady] = useState(false)
  const [loaderDone, setLoaderDone] = useState(false)
  const content = useRef<HTMLDivElement>(null)
  const pageBg = useRef<HTMLDivElement>(null)

  const onSceneReady = useCallback(() => setSceneReady(true), [])
  const onLoaderDone = useCallback(() => setLoaderDone(true), [])

  // Fontes + cena prontas; o timeout garante que o loader nunca fique preso
  useEffect(() => {
    document.fonts.ready.then(() => setFontsReady(true))
    const safety = window.setTimeout(() => {
      setFontsReady(true)
      setSceneReady(true)
    }, 8000)
    return () => window.clearTimeout(safety)
  }, [])

  // Scroll suave (desativado com prefers-reduced-motion)
  useEffect(() => {
    if (reduced) return
    return startSmoothScroll()
  }, [reduced])

  // Trava o scroll durante a abertura
  useEffect(() => {
    if (!loaderDone) {
      window.scrollTo(0, 0)
      setScrollLocked(true)
      return
    }
    setScrollLocked(false)
    ScrollTrigger.refresh()
  }, [loaderDone])

  // Revelações das seções e cor do header por seção
  useEffect(() => {
    const root = content.current
    if (!fontsReady || !root) return
    const cleanReveals = reduced ? () => {} : initReveals(root)
    const triggers = Array.from(root.querySelectorAll<HTMLElement>('[data-header-theme]')).map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 70px',
        end: 'bottom 70px',
        onToggle: (self) => {
          if (self.isActive) document.documentElement.dataset.header = el.dataset.headerTheme
        },
      }),
    )

    // Fundo contínuo: cada seção declara sua cor (data-bg) e o GSAP
    // interpola a camada global enquanto ela entra na tela (scrub, reversível)
    const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-bg]'))
    const bgTweens = sections.slice(1).map((el, i) =>
      gsap.fromTo(
        pageBg.current,
        { backgroundColor: () => sections[i].dataset.bg ?? '#080808' },
        {
          backgroundColor: () => el.dataset.bg ?? '#080808',
          ease: 'none',
          immediateRender: false,
          scrollTrigger: { trigger: el, start: 'top 72%', end: 'top 38%', scrub: true, invalidateOnRefresh: true },
        },
      ),
    )

    // Em desenvolvimento, recalcula as cores após cada atualização a quente
    const onHot = () => ScrollTrigger.refresh()
    import.meta.hot?.on('vite:afterUpdate', onHot)

    return () => {
      import.meta.hot?.off?.('vite:afterUpdate', onHot)
      triggers.forEach((t) => t.kill())
      bgTweens.forEach((t) => {
        t.scrollTrigger?.kill()
        t.kill()
      })
      cleanReveals()
    }
  }, [fontsReady, reduced])

  return (
    <>
      {!loaderDone && <Loader ready={sceneReady && fontsReady} onDone={onLoaderDone} />}
      <Header />
      <main>
        <Hero reduced={reduced} play={loaderDone} onReady={onSceneReady} />
        <div ref={content}>
          <Office />
          <Services />
          <Principles />
          <Team />
          <Contact />
          <Footer />
        </div>
      </main>
      <FloatingContact show={loaderDone} />
      <div ref={pageBg} className="page-bg" aria-hidden />
      <div className="grain" aria-hidden />
    </>
  )
}
