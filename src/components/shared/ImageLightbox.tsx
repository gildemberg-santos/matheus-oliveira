import { useCallback, useEffect } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { ProjectImage } from '@/types/content'

type Props = {
  images: ProjectImage[]
  index: number
  isOpen: boolean
  onClose: () => void
  onIndexChange: (index: number) => void
}

export function ImageLightbox({ images, index, isOpen, onClose, onIndexChange }: Props) {
  const reduced = useReducedMotion()

  const hasMultiple = images.length > 1

  const goPrev = useCallback(() => {
    if (!hasMultiple) return
    onIndexChange(index === 0 ? images.length - 1 : index - 1)
  }, [hasMultiple, index, images.length, onIndexChange])

  const goNext = useCallback(() => {
    if (!hasMultiple) return
    onIndexChange(index === images.length - 1 ? 0 : index + 1)
  }, [hasMultiple, index, images.length, onIndexChange])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    // prevent body scroll
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen, onClose, goPrev, goNext])

  if (!isOpen) return null

  const img = images[index]

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Visualização ampliada da imagem"
      style={reduced ? undefined : { animation: 'fade-in 180ms ease-out' }}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Fechar visualização"
        className={`absolute inset-0 bg-black/80 ${reduced ? '' : 'transition-opacity duration-200'}`}
        onClick={onClose}
      />

      {/* Content */}
      <div
        className="relative z-10 flex w-full max-w-[96vw] items-center justify-center px-4 sm:px-10"
        onClick={onClose}
      >
        {/* Prev */}
        {hasMultiple && (
          <button
            type="button"
            className="focus-visible:ring-primary absolute top-1/2 left-1 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:left-2 sm:p-3"
            aria-label="Imagem anterior"
            onClick={(e) => {
              e.stopPropagation()
              goPrev()
            }}
          >
            <svg
              className="h-6 w-6 sm:h-7 sm:w-7"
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
        )}

        {/* Image wrapper */}
        <div
          className={`flex max-h-[90vh] max-w-[90vw] items-center justify-center ${
            reduced ? '' : 'transition-transform duration-200'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            className="max-h-[90vh] max-w-[90vw] object-contain select-none"
            draggable={false}
          />
        </div>

        {/* Next */}
        {hasMultiple && (
          <button
            type="button"
            className="focus-visible:ring-primary absolute top-1/2 right-1 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:right-2 sm:p-3"
            aria-label="Próxima imagem"
            onClick={(e) => {
              e.stopPropagation()
              goNext()
            }}
          >
            <svg
              className="h-6 w-6 sm:h-7 sm:w-7"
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
        )}

        {/* Close button */}
        <button
          type="button"
          className="focus-visible:ring-primary absolute -top-10 right-0 rounded-full bg-white/15 p-2 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:-top-12"
          aria-label="Fechar"
          onClick={(e) => {
            e.stopPropagation()
            onClose()
          }}
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Counter (optional, nice touch) */}
      {hasMultiple && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm text-white/90">
          {index + 1} / {images.length}
        </div>
      )}
    </div>
  )
}
