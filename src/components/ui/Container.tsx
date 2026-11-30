import type { PropsWithChildren } from 'react'
import { cn } from '@/utils/cn'

type Props = PropsWithChildren<{ className?: string; as?: 'div' | 'section' | 'header' | 'footer' }>

export function Container({ className, children, as: Tag = 'div' }: Props) {
  return (
    <Tag
      className={cn('mx-auto w-full max-w-[var(--content-max)] px-[var(--page-gutter)]', className)}
    >
      {children}
    </Tag>
  )
}
