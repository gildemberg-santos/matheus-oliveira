import { EXPERIENCES } from '@/data/experiences'
import type { TimelineItem } from '@/types/content'

export function ExperienceTimeline({ items = EXPERIENCES }: { items?: TimelineItem[] }) {
  return (
    <ol className="border-border-subtle border-t">
      {items.map((item) => (
        <li
          key={`${item.period}-${item.company}-${item.role}`}
          className="border-border-subtle grid gap-1 border-b py-4 text-xl md:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)] md:items-baseline md:gap-4"
        >
          <span className="text-text-secondary text-base">{item.period}</span>
          <span>{item.company}</span>
          <span className="text-text-primary font-semibold">{item.role}</span>
        </li>
      ))}
    </ol>
  )
}
