import type { CSSProperties, ReactNode } from 'react'
import { social } from '../content/site'
import { WhatsAppIcon } from './brand/WhatsAppIcon'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[1.2rem] md:size-[1.3rem]" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FloatButton({ href, label, index, wa = false, children }: { href: string; label: string; index: number; wa?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (abre em nova aba)`}
      className="float-btn group relative flex size-12 items-center justify-center rounded-full md:size-[3.5rem]"
      style={{ '--i': index } as CSSProperties}
    >
      {/* halo discreto (WhatsApp) + filete (dourado; verde no WhatsApp) + núcleo */}
      {wa && <span aria-hidden className="float-btn-pulse absolute inset-0 rounded-full" />}
      <span aria-hidden className={`float-btn-ring absolute inset-0 rounded-full ${wa ? 'float-btn-ring--wa' : ''}`} />
      <span aria-hidden className={`float-btn-core absolute inset-[1.5px] rounded-full ${wa ? 'float-btn-core--wa' : ''}`} />
      {/* reflexo que atravessa no hover */}
      <span aria-hidden className="absolute inset-[1.5px] overflow-hidden rounded-full">
        <span className="float-btn-sheen absolute inset-y-0 -left-full w-full" />
      </span>
      <span className={`relative transition-colors duration-500 ${wa ? 'text-ivory' : 'text-champagne group-hover:text-gold-light'}`}>{children}</span>

      {/* tooltip (somente dispositivos com mouse / foco por teclado) */}
      <span
        role="tooltip"
        className="pointer-events-none absolute top-1/2 right-[calc(100%+0.9rem)] hidden -translate-y-1/2 translate-x-2 rounded-full border border-champagne/25 bg-ink/90 px-4 py-2 text-[0.62rem] tracking-[0.2em] whitespace-nowrap text-cream uppercase opacity-0 backdrop-blur-md transition-[opacity,translate] duration-500 ease-[var(--ease-silk)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 [@media(pointer:fine)]:block"
      >
        {label}
      </span>
    </a>
  )
}

/**
 * Botões flutuantes de contato: canto inferior direito, empilhados.
 * Aparecem após a abertura do site (`show`); ficam abaixo do header/menu (z-40).
 */
export function FloatingContact({ show }: { show: boolean }) {
  return (
    <nav
      aria-label="Contato rápido"
      data-show={show || undefined}
      className="float-contact fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col gap-3 md:right-7 md:bottom-7 md:gap-4"
    >
      <FloatButton href={social.instagram.href} label={social.instagram.label} index={0}>
        <InstagramIcon />
      </FloatButton>
      <FloatButton href={social.whatsapp.href} label={social.whatsapp.label} index={1} wa>
        <WhatsAppIcon className="size-[1.4rem] md:size-[1.5rem]" />
      </FloatButton>
    </nav>
  )
}
