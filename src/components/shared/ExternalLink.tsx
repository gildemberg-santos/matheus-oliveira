import type { AnchorHTMLAttributes, PropsWithChildren } from 'react'

export function ExternalLink({
  className,
  children,
  ...props
}: PropsWithChildren<AnchorHTMLAttributes<HTMLAnchorElement>>) {
  return (
    <a className={className} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  )
}
