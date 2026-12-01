/**
 * Camada gráfica independente da Hero: anéis dourados finos que ecoam os
 * círculos da própria fotografia. Fica num plano de profundidade próprio
 * (velocidades de zoom, rotação e paralaxe diferentes das da câmera).
 * Cada anel tem pathLength=1 para ser "desenhado" na abertura.
 */
const RINGS = [
  { r: 250, o: 0.42, w: 0.7 },
  { r: 345, o: 0.26, w: 0.6 },
  { r: 470, o: 0.15, w: 0.6 },
]

export function HeroRings({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
    >
      <g transform="translate(500 470)">
        {RINGS.map((ring) => (
          <circle
            key={ring.r}
            data-ring
            r={ring.r}
            pathLength={1}
            stroke="#C5A477"
            strokeOpacity={ring.o}
            strokeWidth={ring.w}
            vectorEffect="non-scaling-stroke"
            transform="rotate(-90)"
          />
        ))}
        {/* Arco interno e pontos de luz sobre as órbitas */}
        <path
          data-ring
          d="M -205 -118 A 237 237 0 0 1 205 -118"
          pathLength={1}
          stroke="#DFC18F"
          strokeOpacity={0.35}
          strokeWidth={0.8}
          vectorEffect="non-scaling-stroke"
        />
        <circle data-ring-dot cx={250 * Math.cos(-0.5)} cy={250 * Math.sin(-0.5)} r={3} fill="#DFC18F" />
        <circle data-ring-dot cx={345 * Math.cos(2.6)} cy={345 * Math.sin(2.6)} r={2.2} fill="#C5A477" fillOpacity={0.8} />
        <circle data-ring-dot cx={470 * Math.cos(0.9)} cy={470 * Math.sin(0.9)} r={1.8} fill="#C5A477" fillOpacity={0.6} />
      </g>
    </svg>
  )
}
