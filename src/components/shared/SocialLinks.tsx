import { SOCIAL_LINKS } from '@/data/social'
import { ExternalLink } from './ExternalLink'

export function SocialLinks() {
  return (
    <div className="grid gap-2">
      <ul className="text-text-secondary flex flex-wrap gap-x-6 gap-y-2 text-base">
        {SOCIAL_LINKS.map((link) => (
          <li key={link.id}>
            {link.pending || !link.href ? (
              <span>{link.label}</span>
            ) : (
              <ExternalLink href={link.href}>
                {link.label} <span aria-hidden="true">↗</span>
              </ExternalLink>
            )}
          </li>
        ))}
      </ul>
      {SOCIAL_LINKS.filter((l) => l.pending && l.note).map((l) => (
        <p key={l.id} className="text-text-secondary text-sm">
          {l.note}
        </p>
      ))}
    </div>
  )
}
