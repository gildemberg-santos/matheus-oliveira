import { FiArrowUpRight, FiDownload } from 'react-icons/fi'
import { Button } from '@/components/ui/Button'
import { SOCIAL_LINKS } from '@/data/social'

export function SocialLinks() {
  return (
    <div className="grid gap-2">
      <ul className="flex flex-wrap gap-3">
        {SOCIAL_LINKS.map((link) => (
          <li key={link.id}>
            {link.pending || !link.href ? (
              <span>{link.label}</span>
            ) : (
              <Button
                href={link.href}
                external={link.external}
                download={link.download}
                variant={link.variant ?? 'outline'}
              >
                {link.label}
                {link.download ? (
                  <FiDownload aria-hidden="true" />
                ) : (
                  <FiArrowUpRight aria-hidden="true" />
                )}
              </Button>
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
