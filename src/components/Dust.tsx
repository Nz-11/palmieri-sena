import { useEffect, useRef } from 'react'

/**
 * Partículas de poeira dourada suspensas na luz — camada de profundidade
 * à frente da imagem. Canvas 2D leve; pausa fora da tela.
 * `depth` (0–1) é escrito pela timeline de scroll e desloca as partículas
 * mais rápido que a imagem (paralaxe).
 */
export const dustState = { depth: 0, intensity: 0, px: 0, py: 0 }

export function Dust({ active, className = '' }: { active: boolean; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current
    if (!el || !active) return
    const ctx = el.getContext('2d')!
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let w = 0
    let h = 0
    const resize = () => {
      w = el.clientWidth
      h = el.clientHeight
      el.width = w * dpr
      el.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const count = w < 768 ? 34 : 70
    let seed = 11
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const motes = Array.from({ length: count }, () => ({
      x: rand(),
      y: rand(),
      z: 0.3 + rand() * 0.7, // profundidade: maiores e mais rápidas na frente
      r: 0.5 + rand() * 1.6,
      s: 0.002 + rand() * 0.006,
      p: rand() * Math.PI * 2,
    }))

    let raf = 0
    let t = 0
    let visible = true
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(draw)
    })
    io.observe(el)
    const draw = () => {
      if (!visible) {
        raf = 0
        return
      }
      t += 1 / 60
      ctx.clearRect(0, 0, w, h)
      const I = dustState.intensity
      if (I > 0.01) {
        for (const m of motes) {
          m.y -= m.s * 0.06 * m.z
          if (m.y < -0.05) m.y = 1.05
          const x = (m.x + Math.sin(t * 0.3 + m.p) * 0.01 + dustState.px * 0.012 * m.z) * w
          const y = ((m.y - dustState.depth * 0.35 * m.z + 2) % 1.1) * h + dustState.py * 8 * m.z
          const a = I * (0.25 + 0.55 * m.z) * (0.6 + 0.4 * Math.sin(t * 1.3 + m.p))
          const g = ctx.createRadialGradient(x, y, 0, x, y, m.r * 3 * m.z + 1)
          g.addColorStop(0, `rgba(240, 210, 160, ${a})`)
          g.addColorStop(1, 'rgba(197, 164, 119, 0)')
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(x, y, m.r * 3 * m.z + 1, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [active])

  return <canvas ref={canvas} className={className} aria-hidden />
}
