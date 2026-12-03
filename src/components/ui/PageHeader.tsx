import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { Eyebrow } from './Eyebrow'
import { Heading, type HeadingVariant } from './Heading'

type Props = {
  eyebrow: string
  title: ReactNode
  titleId?: string
  titleAs?: 'h1' | 'h2'
  variant?: HeadingVariant
  muted?: boolean
  titleClassName?: string
  intro?: ReactNode
  introClassName?: string
  spacing?: boolean
  className?: string
}

export function PageHeader({
  eyebrow,
  title,
  titleId,
  titleAs = 'h1',
  variant = 'page',
  muted,
  titleClassName,
  intro,
  introClassName,
  spacing = true,
  className,
}: Props) {
  return (
    <div className={className}>
      <Eyebrow spacing={spacing}>{eyebrow}</Eyebrow>
      <Heading as={titleAs} variant={variant} muted={muted} id={titleId} className={titleClassName}>
        {title}
      </Heading>
      {intro && (
        <p className={cn('text-text-secondary max-w-[56ch]', spacing && 'mt-6', introClassName)}>
          {intro}
        </p>
      )}
    </div>
  )
}
