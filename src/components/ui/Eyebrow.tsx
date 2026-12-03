import type { PropsWithChildren } from 'react'
import { cn } from '@/utils/cn'

export type EyebrowTone = 'secondary' | 'on-dark' | 'inherit'

type Props = PropsWithChildren<{
  tone?: EyebrowTone
  spacing?: boolean
  className?: string
}>

const tones: Record<EyebrowTone, string> = {
  secondary: 'text-text-secondary',
  'on-dark': 'text-text-on-dark-secondary',
  inherit: '',
}

export function Eyebrow({ tone = 'secondary', spacing = true, className, children }: Props) {
  return (
    <p
      className={cn(
        'text-[0.8125rem] tracking-[0.12em] uppercase',
        tones[tone],
        spacing && 'mb-6',
        className,
      )}
    >
      {children}
    </p>
  )
}
