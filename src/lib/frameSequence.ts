/**
 * Sequência de quadros desenhada num canvas — rotação da escultura controlada
 * pelo scroll. Determinística: cada posição do scroll corresponde a um ângulo;
 * parar o scroll congela a estátua, subir o scroll volta a rotação.
 *
 * Fluidez:
 *  - inércia: a posição exibida persegue a do scroll com amortecimento
 *    (independente da taxa de quadros do monitor);
 *  - posição fracionária: entre dois quadros, o seguinte é sobreposto com
 *    opacidade proporcional — a rotação não "degrau" entre quadros.
 *
 * Quadros gerados por `scripts/extract-hero-frames.sh` em /public/hero-frames.
 */
const BASE = '/hero-frames'
/** tempo (s) para percorrer ~63% da distância até o alvo; menor = mais colado ao scroll */
const SMOOTH = 0.14

type Manifest = { count: number; width: number; height: number }

export type FrameSequence = {
  /** define o alvo da rotação: p de 0 a 1 */
  seek: (p: number) => void
  destroy: () => void
}

export function createFrameSequence(canvas: HTMLCanvasElement, onReady: () => void): FrameSequence {
  const ctx = canvas.getContext('2d', { alpha: false })!
  let frames: (HTMLImageElement | null)[] = []
  let progress = 0 // alvo (0–1)
  let shown = -1 // posição exibida, em quadros (fracionária)
  let drawn = -1 // última posição desenhada
  let dead = false
  let raf = 0
  let last = 0

  const src = (i: number) => `${BASE}/${String(i + 1).padStart(4, '0')}.webp`

  const nearestLoaded = (i: number) => {
    for (let d = 0; d < frames.length; d++) {
      if (frames[i - d]) return i - d
      if (frames[i + d]) return i + d
    }
    return -1
  }

  const paint = (pos: number) => {
    const a = Math.floor(pos)
    const t = pos - a
    const ia = frames[a] ? a : nearestLoaded(a)
    if (ia < 0) return
    ctx.globalAlpha = 1
    ctx.drawImage(frames[ia]!, 0, 0, canvas.width, canvas.height)
    // mistura com o quadro seguinte (só se ambos forem os quadros reais)
    const b = frames[a + 1]
    if (ia === a && b && t > 0.01) {
      ctx.globalAlpha = t
      ctx.drawImage(b, 0, 0, canvas.width, canvas.height)
      ctx.globalAlpha = 1
    }
    drawn = pos
  }

  const tick = (now: number) => {
    raf = 0
    if (dead || !frames.length) return
    const target = progress * (frames.length - 1)
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60
    last = now
    shown = shown < 0 ? target : shown + (target - shown) * (1 - Math.exp(-dt / SMOOTH))
    if (Math.abs(target - shown) < 0.002) shown = target
    if (Math.abs(shown - drawn) > 0.001) paint(shown)
    if (shown !== target) raf = requestAnimationFrame(tick)
    else last = 0
  }

  const wake = () => {
    if (!raf && !dead) raf = requestAnimationFrame(tick)
  }

  const load = (i: number) =>
    new Promise<void>((resolve) => {
      const im = new Image()
      im.decoding = 'async'
      im.src = src(i)
      im.decode().then(
        () => {
          if (!dead) {
            frames[i] = im
            // chegou um quadro vizinho do que está na tela: redesenha
            if (Math.abs(i - shown) < 2) {
              drawn = -1
              paint(shown)
            }
          }
          resolve()
        },
        () => resolve(),
      )
    })

  fetch(`${BASE}/manifest.json`)
    .then((r) => r.json() as Promise<Manifest>)
    .then(async (m) => {
      if (dead) return
      canvas.width = m.width
      canvas.height = m.height
      frames = new Array(m.count).fill(null)
      await load(0)
      shown = progress * (m.count - 1)
      paint(shown)
      onReady()
      // primeiro 1 quadro a cada 8 (rotação disponível cedo), depois os demais
      const order: number[] = []
      const seen = new Set([0])
      for (const step of [8, 4, 2, 1])
        for (let i = 0; i < m.count; i += step) if (!seen.has(i)) seen.add(i), order.push(i)
      const worker = async () => {
        while (order.length && !dead) await load(order.shift()!)
      }
      await Promise.all([worker(), worker(), worker(), worker()])
    })
    .catch(() => onReady())

  return {
    seek(p) {
      progress = Math.min(1, Math.max(0, p))
      wake()
    },
    destroy() {
      dead = true
      cancelAnimationFrame(raf)
    },
  }
}
