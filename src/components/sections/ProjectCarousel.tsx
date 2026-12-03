import { useCallback, useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { ProjectImage } from '@/types/content'

const AUTOPLAY_INTERVAL = 8000
const FADE_DURATION = 0.6

export function ProjectCarousel({ images }: { images: ProjectImage[] }) {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)

  const prev = useCallback(() => {
    setActive((i) => (i === 0 ? images.length - 1 : i - 1))
  }, [images.length])

  const next = useCallback(() => {
    setActive((i) => (i === images.length - 1 ? 0 : i + 1))
  }, [images.length])

  useEffect(() => {
    if (reduced || images.length < 2) return
    const id = setInterval(next, AUTOPLAY_INTERVAL)
    return () => clearInterval(id)
  }, [reduced, next, images.length])

  // Compute translateX using useMemo with proper dependencies
  // The key insight: useMemo recalculates when active OR images changes
  const translatedX = useMemo(() => {
    if (images.length <= 1) return 0
    const width = images[0].width
    return -active * (width + 16)
  }, [active, images])

  // Compute carousel height using useMemo
  const carouselHeight = useMemo(() => {
    if (images.length === 0) return 0
    return images[0]?.height || 0
  }, [images])

  const dotClass =
    'carousel-dot rounded-full bg-white/30 hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 w-2 h-2 transition-colors duration-200'
  const activeDotClass = 'carousel-dot bg-primary w-3 h-3'

  return (
    <div
      className="project-carousel relative"
      aria-label="Carrossel de imagens do projeto"
      role="region"
    >
      {/* Slides container */}
      <div
        className="carousel-track border-border-subtle bg-surface overflow-hidden rounded-[var(--radius-card)] border"
        style={{ height: `${carouselHeight}px`, transform: `translateX(${translatedX}px)` }}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="carousel-slide absolute inset-0 flex items-center justify-center"
            style={{
              opacity: i === active ? 1 : 0,
              transition: `opacity ${FADE_DURATION}s ease-in-out`,
            }}
          >
            <img
              src={img.src}
              width={img.width}
              height={img.height}
              alt={img.alt}
              loading="lazy"
              decoding="async"
              className="h-full max-h-full w-full max-w-full rounded-[var(--radius-card)] object-cover"
            />
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      <button
        type="button"
        className="carousel-prev focus-visible:ring-primary absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-white/20 p-1.5 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        aria-label="Anterior"
        onClick={prev}
        disabled={active === 0}
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 18l-6-6l6-6" />
        </svg>
      </button>
      <button
        type="button"
        className="carousel-next focus-visible:ring-primary absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-white/20 p-1.5 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        aria-label="Próximo"
        onClick={next}
        disabled={active === images.length - 1}
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18l6-6l-6-6" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="carousel-dots absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === active ? activeDotClass : dotClass}
            aria-label={`Slide ${i + 1} de ${images.length}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  )
}
