import { useEffect, useRef, useState, type PropsWithChildren } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

type RevealTag = 'div' | 'li'

type Props = PropsWithChildren<{ as?: RevealTag; delay?: number; className?: string }>

export function Reveal({ as: Tag = 'div', children, delay = 0, className }: Props) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const canObserve = typeof IntersectionObserver !== 'undefined'

  useEffect(() => {
    if (reduced || !canObserve) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -80px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reduced, canObserve])

  if (reduced) return <Tag className={className}>{children}</Tag>

  const shown = visible || !canObserve

  return (
    <Tag
      ref={ref as never}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(24px)',
        transition: `opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
      }}
    >
      {children}
    </Tag>
  )
}
