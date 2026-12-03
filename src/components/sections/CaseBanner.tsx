import { useCallback, useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { ProjectImage } from '@/types/content'

const SLOTS_4 = ['lead', 'top', 'bottom-left', 'bottom-right'] as const
const SLOTS_2 = ['lead', 'side'] as const
const INTERVAL = 6000

export function CaseBanner({ images }: { images: ProjectImage[] }) {
  const reduced = useReducedMotion()
  const slots = images.length === 2 ? SLOTS_2 : SLOTS_4
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const tick = useCallback(() => setActive((a) => (a + 1) % images.length), [images.length])

  useEffect(() => {
    if (reduced || paused || images.length < 2) return
    const id = window.setInterval(tick, INTERVAL)
    return () => window.clearInterval(id)
  }, [reduced, paused, images.length, tick])

  useEffect(() => {
    const onVis = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const positioned = useMemo(
    () =>
      images.map((img, i) => ({ ...img, slot: slots[(i - active + slots.length) % slots.length] })),
    [images, active, slots],
  )

  return (
    <div
      className="case-banner grid grid-cols-2 gap-3 md:h-[clamp(20rem,34vw,30rem)] md:[grid-auto-rows:minmax(0,1fr)] md:grid-cols-12 md:grid-rows-2"
      data-case-banner
    >
      {positioned.map((img, i) => (
        <figure
          key={img.src}
          data-position={img.slot}
          className={slotClass(img.slot, images.length === 2)}
        >
          <button
            type="button"
            className="absolute inset-0 z-10 h-full w-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-offset-[-3px]"
            aria-label={`Destacar imagem ${i + 1} de ${images.length}`}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            <span className="sr-only">Destacar imagem {i + 1}</span>
          </button>
          <img
            src={img.src}
            width={img.width}
            height={img.height}
            alt={img.alt}
            loading={i === active ? 'eager' : 'lazy'}
            fetchPriority={i === active ? 'high' : 'auto'}
            decoding="async"
            className="block h-full w-full object-cover"
          />
        </figure>
      ))}
    </div>
  )
}

function slotClass(slot: string, two: boolean) {
  const base =
    'relative m-0 overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-surface'
  const map: Record<string, string> = {
    lead: 'col-span-2 row-span-2 md:col-span-7 md:row-span-2',
    top: 'col-span-1 row-span-1 md:col-span-5 md:row-span-1',
    'bottom-left': 'col-span-1 row-span-1 md:col-span-3 md:col-start-8 md:row-start-2',
    'bottom-right': 'col-span-2 row-span-1 md:col-span-2 md:col-start-11 md:row-start-2',
    side: two
      ? 'col-span-2 row-span-1 md:col-span-5 md:col-start-8 md:row-span-2'
      : 'col-span-2 row-span-1',
  }
  return `${base} ${map[slot] || ''}`
}
