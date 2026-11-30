import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

type Variant = 'pill' | 'pill-inverse' | 'ghost'
type Common = { variant?: Variant; className?: string; children: ReactNode }
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type AsAnchor = Common &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean }

const variants: Record<Variant, string> = {
  pill: 'inline-flex min-h-[var(--target-min)] items-center gap-2 rounded-[var(--radius-pill)] bg-bg-inverse px-8 py-3.5 text-base text-text-inverse no-underline hover:underline',
  'pill-inverse':
    'inline-flex min-h-[var(--target-min)] items-center gap-2 rounded-[var(--radius-pill)] border border-text-inverse px-4 py-2 text-base text-text-inverse no-underline hover:underline',
  ghost:
    'inline-flex min-h-[var(--target-min)] items-center gap-2 text-base no-underline hover:underline',
}

export function Button(props: AsButton | AsAnchor) {
  const { variant = 'pill', className } = props
  const cls = cn(variants[variant], className)
  if ('href' in props && props.href) {
    const { href, external, children, ...rest } = props as AsAnchor
    if (external || href.startsWith('http')) {
      return (
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
          {children}
        </a>
      )
    }
    return (
      <Link to={href} className={cls} {...(rest as object)}>
        {children}
      </Link>
    )
  }
  const { children, ...rest } = props as AsButton
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  )
}
