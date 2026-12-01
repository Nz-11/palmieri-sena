import { brand } from '../../content/site'

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className="font-serif text-[1.08rem] font-medium tracking-[0.18em] uppercase">
        {brand.first} <span className="text-champagne">&amp;</span> {brand.second}
      </span>
      <span className="mt-1.5 text-[0.55rem] font-medium tracking-[0.62em] text-champagne uppercase">{brand.descriptor}</span>
    </span>
  )
}
