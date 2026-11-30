import type { PropsWithChildren, ReactNode } from 'react'
import { Container } from './Container'
import { cn } from '@/utils/cn'

type Props = PropsWithChildren<{
  id?: string
  className?: string
  innerClassName?: string
  labelledBy?: string
  label?: string
  title?: ReactNode
  titleId?: string
  titleAs?: 'h1' | 'h2' | 'h3'
  titleClassName?: string
}>

export function Section({
  id,
  className,
  innerClassName,
  labelledBy,
  label,
  title,
  titleId,
  titleAs: Title = 'h2',
  titleClassName,
  children,
}: Props) {
  return (
    <section
      id={id}
      className={cn('py-[var(--section-space)]', className)}
      aria-labelledby={labelledBy ?? titleId}
    >
      <Container className={cn('grid gap-[var(--section-space)]', innerClassName)}>
        {(label || title) && (
          <div>
            {label && (
              <p className="text-text-secondary mb-6 text-[0.8125rem] tracking-[0.12em] uppercase">
                {label}
              </p>
            )}
            {title && (
              <Title id={titleId} className={titleClassName}>
                {title}
              </Title>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  )
}
