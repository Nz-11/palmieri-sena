
export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isMobileViewport = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

/**
 * Dispositivos modestos (poucos núcleos, pouca memória ou economia de dados):
 * a Hero mantém a câmera e a narrativa, mas desliga partículas, reflexo
 * metálico, inclinação 3D e paralaxe do ponteiro.
 */
export const isLowPowerDevice = (): boolean => {
  if (typeof navigator === 'undefined') return false
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  return (
    (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 4) ||
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) ||
    nav.connection?.saveData === true
  )
}
