import type { PropsWithChildren } from 'react'
import { cn } from '@/utils/cn'

type HeadingTag = 'h1' | 'h2' | 'h3' | 'p'
export type HeadingVariant =
  'display' | 'page' | 'subsection' | 'section' | 'case' | 'card' | 'cta' | 'band'

type Props = PropsWithChildren<{
  as?: HeadingTag
  variant?: HeadingVariant
  muted?: boolean
  id?: string
  className?: string
}>

const section = 'text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold'

const variants: Record<HeadingVariant, string> = {
  display: 'text-[clamp(2.375rem,6.5vw,5.875rem)] leading-[1.05] font-semibold',
  page: section,
  subsection: 'text-[clamp(1.75rem,4.5vw,4rem)] leading-[1.12] font-semibold',
  section,
  case: 'text-[clamp(2rem,4.7vw,4.25rem)] leading-[1.12] font-semibold',
  card: 'text-[clamp(1.75rem,3.9vw,3.5rem)] leading-[1.12] font-semibold',
  cta: 'text-[clamp(2.25rem,5.4vw,4.875rem)] leading-[1.12] font-semibold',
  band: 'text-[clamp(2rem,5vw,4.5rem)] leading-[1.12] font-semibold',
}

export function Heading({
  as: Tag = 'h2',
  variant = 'section',
  muted,
  id,
  className,
  children,
}: Props) {
  return (
    <Tag id={id} className={cn(variants[variant], muted && 'text-text-muted', className)}>
      {children}
    </Tag>
  )
}
