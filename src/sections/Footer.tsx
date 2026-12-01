import { ArrowUp } from 'lucide-react'
import { footer, nav } from '../content/site'
import { Monogram } from '../components/brand/Monogram'
import { Wordmark } from '../components/brand/Wordmark'
import { scrollToTarget } from '../lib/smoothScroll'

/** Rodapé: preto secundário com filetes dourados. */
export function Footer() {
  return (
    <footer data-header-theme="dark" className="relative border-t border-champagne/20 bg-charcoal text-cream">
      <div className="container-x">
        <div className="flex flex-col gap-12 border-b border-champagne/15 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <div className="flex items-center gap-4">
            <Monogram className="h-12 w-auto text-champagne" />
            <Wordmark />
          </div>
          <nav className="flex flex-wrap gap-x-10 gap-y-3" aria-label="Rodapé">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToTarget(n.href)
                }}
                className="text-[0.65rem] tracking-[0.24em] text-ash uppercase transition-colors hover:text-champagne"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="group flex items-center gap-3 text-[0.65rem] tracking-[0.24em] text-ash uppercase transition-colors hover:text-champagne"
          >
            Voltar ao topo
            <ArrowUp className="size-4 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1} />
          </button>
        </div>
        <div className="flex flex-col gap-2 py-8 text-[0.68rem] tracking-[0.06em] text-ash/60 md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} Palmieri &amp; Sena Advocacia. Todos os direitos reservados.</span>
          <span>{footer.legal}</span>
        </div>
      </div>
    </footer>
  )
}
