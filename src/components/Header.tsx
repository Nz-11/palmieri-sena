import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, contact, social } from '../content/site'
import { BrandMonogram } from './brand/Monogram'
import { scrollToTarget, setScrollLocked } from '../lib/smoothScroll'
import { gsap } from '../lib/gsap'

export function Header() {
  const [open, setOpen] = useState(false)
  const overlay = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 40) document.documentElement.dataset.scrolled = ''
      else delete document.documentElement.dataset.scrolled
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el = overlay.current
    if (!el) return
    if (first.current) {
      first.current = false
      return
    }
    setScrollLocked(open)
    const ctx = gsap.context(() => {
      if (open) {
        gsap.set(el, { display: 'flex' })
        gsap.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' })
        gsap.fromTo('[data-menu-item]', { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.07, delay: 0.35, ease: 'expo.out' })
      } else {
        gsap.to(el, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.7,
          ease: 'expo.inOut',
          onComplete: () => void gsap.set(el, { display: 'none' }),
        })
      }
    }, el)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      ctx.kill()
    }
  }, [open])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const wasOpen = open
    setOpen(false)
    // aguarda o fechamento do menu antes de rolar
    window.setTimeout(() => scrollToTarget(href), wasOpen ? 450 : 0)
  }

  return (
    <>
      <header
        data-intro="header"
        className="site-header fixed inset-x-0 top-0 z-50 text-cream transition-[color,background-color,backdrop-filter] duration-700 ease-[var(--ease-silk)] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-36 before:bg-gradient-to-b before:from-[#141c12]/80 before:via-[#141c12]/35 before:to-transparent before:opacity-0 before:transition-opacity before:duration-700 in-hero:before:opacity-100 in-hero:[text-shadow:0_1px_14px_rgba(0,0,0,0.55)] scrolled:border-b scrolled:border-champagne/15 scrolled:bg-ink/[0.94] scrolled:backdrop-blur-md in-hero:border-transparent in-hero:bg-transparent in-hero:backdrop-blur-none"
      >
        <div className="container-x flex items-center justify-between py-6 transition-[padding] duration-700 scrolled:py-4">
          {/* Cabeçalho: somente o monograma da marca */}
          <a href="#top" onClick={go('#top')} className="group flex items-center" aria-label="Palmieri & Sena — início">
            <BrandMonogram className="h-10 w-auto text-champagne transition-[filter,transform] duration-700 ease-[var(--ease-silk)] group-hover:scale-[1.04] group-hover:drop-shadow-[0_0_10px_rgba(197,164,119,0.45)] md:h-11" />
          </a>

          <nav className="hidden items-center gap-10 lg:flex" aria-label="Principal">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={go(item.href)}
                className="group relative py-1 text-[0.7rem] font-medium tracking-[0.24em] uppercase transition-colors duration-500 hover:text-champagne"
              >
                {item.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-champagne transition-transform duration-700 ease-[var(--ease-silk)] group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="relative z-[70] flex items-center gap-3 text-[0.65rem] tracking-[0.3em] uppercase lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className={open ? 'text-cream' : ''}>{open ? 'Fechar' : 'Menu'}</span>
            {open ? <X className="size-5 text-cream" strokeWidth={1} /> : <Menu className="size-5" strokeWidth={1} />}
          </button>
        </div>
      </header>

      <div
        ref={overlay}
        id="mobile-menu"
        className="fixed inset-0 z-[55] hidden flex-col justify-between bg-ink px-6 pt-32 pb-10 text-cream"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <nav className="flex flex-col gap-4">
          {nav.map((item, i) => (
            <a key={item.href} href={item.href} onClick={go(item.href)} className="line-mask">
              <span data-menu-item className="flex items-baseline gap-5">
                <span className="text-[0.65rem] tracking-[0.3em] text-champagne">0{i + 1}</span>
                <span className="font-serif text-5xl font-light">{item.label}</span>
              </span>
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-1 text-sm text-cream/60">
          <span className="hairline mb-5 w-16" />
          <a href={social.whatsapp.href} target="_blank" rel="noopener noreferrer">
            WhatsApp {contact.whatsapp}
          </a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </div>
    </>
  )
}
