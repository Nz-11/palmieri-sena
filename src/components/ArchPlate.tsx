import { useId } from 'react'

type Variant = 'arches' | 'colonnade' | 'portrait'

/**
 * Placa arquitetônica: exibe a imagem informada ou, sem imagem, uma
 * composição gráfica (arcos, colunata, retrato) na paleta da marca.
 */
export function ArchPlate({
  image,
  alt = '',
  variant,
  className = '',
  label,
}: {
  image?: string | null
  alt?: string
  variant: Variant
  className?: string
  label?: string
}) {
  const id = useId().replace(/:/g, '')
  if (image) {
    return (
      <div className={`relative overflow-hidden bg-card ${className}`}>
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover [filter:sepia(0.18)_saturate(0.82)_contrast(1.06)_brightness(0.9)]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" />
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden bg-card ${className}`} role="img" aria-label={label ?? 'Composição gráfica'}>
      <svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id={`glow-${id}`} cx="0.25" cy="0.1" r="0.9">
            <stop offset="0" stopColor="#C5A477" stopOpacity="0.55" />
            <stop offset="0.45" stopColor="#3a3022" stopOpacity="0.35" />
            <stop offset="1" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`col-${id}`} x1="0" x2="1">
            <stop offset="0" stopColor="#080808" />
            <stop offset="0.35" stopColor="#3a3226" />
            <stop offset="0.55" stopColor="#DFC18F" stopOpacity="0.45" />
            <stop offset="1" stopColor="#080808" />
          </linearGradient>
          <linearGradient id={`shaft-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#DFC18F" stopOpacity="0.18" />
            <stop offset="1" stopColor="#DFC18F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="400" height="520" fill="#161616" />
        <rect width="400" height="520" fill={`url(#glow-${id})`} />

        {variant === 'arches' &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const s = 1 - i * 0.14
            const w = 300 * s
            const h = 430 * s
            const x = 200 - w / 2
            const y = 520 - h - i * 14
            return (
              <path
                key={i}
                d={`M${x} 520 V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V520`}
                fill="none"
                stroke="#C5A477"
                strokeOpacity={0.75 - i * 0.1}
                strokeWidth={0.8}
              />
            )
          })}

        {variant === 'colonnade' && (
          <>
            {[30, 120, 210, 300].map((x, i) => (
              <g key={x}>
                <rect x={x} y={60} width={52} height={420} fill={`url(#col-${id})`} opacity={0.85 - i * 0.12} />
                <rect x={x - 8} y={48} width={68} height={12} fill="#2a2620" opacity={0.7} />
                <rect x={x - 8} y={480} width={68} height={12} fill="#2a2620" opacity={0.7} />
              </g>
            ))}
            <polygon points="0,0 160,0 400,380 400,520 300,520" fill={`url(#shaft-${id})`} />
            <line x1="0" y1="500" x2="400" y2="500" stroke="#C5A477" strokeOpacity="0.6" strokeWidth="0.8" />
          </>
        )}

        {variant === 'portrait' && (
          <>
            <ellipse cx="200" cy="210" rx="62" ry="78" fill="#2a2620" opacity="0.55" />
            <path d="M70 520 C80 380 140 320 200 320 C260 320 320 380 330 520 Z" fill="#2a2620" opacity="0.45" />
            <path d="M130 520 V120 A70 70 0 0 1 270 120 V520" fill="none" stroke="#C5A477" strokeOpacity="0.35" strokeWidth="0.8" />
          </>
        )}
      </svg>
      {label && (
        <span className="absolute bottom-4 left-4 text-[0.6rem] tracking-[0.3em] text-cream/45 uppercase">{label}</span>
      )}
    </div>
  )
}
