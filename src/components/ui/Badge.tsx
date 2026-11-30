import { cn } from '@/utils/cn'

export function Badge({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        'border-text-primary text-text-primary inline-flex min-h-[var(--target-min)] items-center rounded-[var(--radius-pill)] border px-4 py-2 text-[1.0625rem] tracking-[0.12em] uppercase',
        className,
      )}
    >
      {children}
    </span>
  )
}
