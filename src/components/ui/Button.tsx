import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

type Variant = 'pill' | 'pill-outline' | 'pill-inverse' | 'outline' | 'outline-lg' | 'ghost'
type Common = { variant?: Variant; className?: string; children: ReactNode }
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type AsAnchor = Common &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean }
type AnchorRest = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean }

const variants: Record<Variant, string> = {
  pill: 'inline-flex min-h-[var(--target-min)] items-center gap-2 rounded-[var(--radius-pill)] bg-bg-inverse px-8 py-3.5 text-base text-text-inverse no-underline hover:underline',
  'pill-outline':
    'inline-flex min-h-[var(--target-min)] items-center gap-2 rounded-[var(--radius-pill)] border border-text-primary bg-surface px-8 py-[0.8125rem] text-base text-text-primary no-underline hover:underline',
  'pill-inverse':
    'inline-flex min-h-[var(--target-min)] items-center gap-2 rounded-[var(--radius-pill)] border border-text-inverse px-4 py-2 text-base text-text-inverse no-underline hover:underline',
  outline:
    'inline-flex min-h-[var(--target-min)] items-center gap-2 rounded-[var(--radius-pill)] border border-text-primary px-4 py-2 text-base text-text-primary no-underline hover:underline',
  'outline-lg':
    'inline-flex min-h-[var(--target-min)] items-center gap-2 rounded-[var(--radius-pill)] border border-text-primary px-6 py-3 text-base text-text-primary no-underline hover:underline',
  ghost:
    'inline-flex min-h-[var(--target-min)] items-center gap-2 text-base no-underline hover:underline',
}

export function Button(props: AsButton | AsAnchor) {
  const { variant = 'pill', className, children, ...rest } = props
  const cls = cn(variants[variant], className)
  const anchor = rest as AnchorRest

  if (typeof anchor.href === 'string' && anchor.href) {
    const { href, external, download, ...linkProps } = anchor
    if (download !== undefined) {
      return (
        <a href={href} className={cls} download={download} {...linkProps}>
          {children}
        </a>
      )
    }
    if (external || href.startsWith('http')) {
      return (
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...linkProps}>
          {children}
        </a>
      )
    }
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return (
        <a href={href} className={cls} {...linkProps}>
          {children}
        </a>
      )
    }
    return (
      <Link to={href} className={cls} {...linkProps}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
