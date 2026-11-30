import { SITE } from '@/constants/site'
import type { SocialLink } from '@/types/content'

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'linkedin', label: 'LinkedIn', href: SITE.linkedin, external: true },
  {
    id: 'curriculo',
    label: 'Meu currículo',
    href: '',
    pending: true,
    note: 'Currículo a confirmar pelo titular (B3).',
  },
]
