import { brand } from '../../content/site'
import { LogoSlot } from './LogoSlot'

/**
 * SÍMBOLO DA MARCA — versão provisória.
 * Substitua o conteúdo do <svg> pelo símbolo oficial da Palmieri & Sena
 * (mantendo viewBox e stroke="currentColor" para herdar as cores do site).
 * Desenho atual: nicho arquitetônico em arco com uma balança abstrata.
 */
export function Monogram({ className = '', strokeWidth = 1 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 40 56" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className} aria-hidden>
      <path d="M4 55V21a16 16 0 0 1 32 0v34" vectorEffect="non-scaling-stroke" />
      <path d="M1 55h38" vectorEffect="non-scaling-stroke" />
      <path d="M20 13v34M10 23h20M14 47h12" vectorEffect="non-scaling-stroke" />
      <path d="M10 23l-3.5 9h7zM30 23l-3.5 9h7z" vectorEffect="non-scaling-stroke" />
      <circle cx="20" cy="11" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

/**
 * Monograma oficial (arquivo em /public/brand, ver brand.logos.monogram);
 * enquanto ele não for enviado, exibe o símbolo provisório acima.
 */
export function BrandMonogram({ className = '', onResolve }: { className?: string; onResolve?: (official: boolean) => void }) {
  return (
    <LogoSlot
      src={brand.logos.monogram}
      alt={brand.name}
      className={`${className} object-contain`}
      fallback={<Monogram className={className} />}
      onResolve={onResolve}
    />
  )
}
