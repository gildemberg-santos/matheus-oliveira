import type { AnchorHTMLAttributes, PropsWithChildren } from 'react'
import { cn } from '@/utils/cn'

export function ExternalLink({
  className,
  children,
  ...props
}: PropsWithChildren<AnchorHTMLAttributes<HTMLAnchorElement>>) {
  return (
    <a
      className={cn(
        'inline-flex min-h-[var(--target-min)] items-center gap-1 no-underline hover:underline',
        className,
      )}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  )
}
