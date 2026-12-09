import { useEffect, useRef, useState, type ReactNode } from 'react'

type Status = 'pending' | 'ok' | 'missing'

/** Resultado da verificação de cada arquivo (compartilhado entre instâncias). */
const cache = new Map<string, Promise<boolean>>()

function probe(src: string) {
  let p = cache.get(src)
  if (!p) {
    p = new Promise<boolean>((resolve) => {
      const img = new Image()
      img.onload = () => resolve(img.naturalWidth > 0)
      img.onerror = () => resolve(false)
      img.src = src
    })
    cache.set(src, p)
  }
  return p
}

function useAvailable(src: string): Status {
  const [status, setStatus] = useState<Status>('pending')
  useEffect(() => {
    let alive = true
    probe(src).then((ok) => alive && setStatus(ok ? 'ok' : 'missing'))
    return () => {
      alive = false
    }
  }, [src])
  return status
}

/**
 * Espaço reservado para um logotipo oficial (arquivo em /public/brand).
 * Exibe o arquivo quando ele existe; caso contrário, o conteúdo provisório
 * (`fallback`). O logotipo nunca é redesenhado aqui.
 */
export function LogoSlot({
  src,
  alt,
  className = '',
  fallback,
  onResolve,
}: {
  src: string
  alt: string
  className?: string
  fallback: ReactNode
  /** chamado após a renderização final: true = arquivo oficial, false = provisório */
  onResolve?: (official: boolean) => void
}) {
  const status = useAvailable(src)
  const resolved = useRef(onResolve)
  resolved.current = onResolve
  useEffect(() => {
    if (status !== 'pending') resolved.current?.(status === 'ok')
  }, [status])
  if (status === 'missing') return <>{fallback}</>
  return (
    <img
      src={src}
      alt={alt}
      decoding="async"
      draggable={false}
      className={`${className} select-none ${status === 'pending' ? 'invisible' : ''}`}
    />
  )
}
