import { SITE } from '@/constants/site'
import type { SocialLink } from '@/types/content'

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'curriculo',
    label: 'Meu currículo',
    href: SITE.resume,
    download: SITE.resumeFileName,
    variant: 'pill',
  },
  {
    id: 'linkedin',
    label: 'Meu LinkedIn',
    href: SITE.linkedin,
    external: true,
    variant: 'pill-outline',
  },
]
