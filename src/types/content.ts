export type SocialLink = {
  id: string
  label: string
  href: string
  external?: boolean
  download?: string
  variant?: 'pill' | 'pill-outline'
  pending?: boolean
  note?: string
}

export type Project = {
  id: string
  slug: string
  order: string
  category: string
  title: string
  description: string
  href?: string
  external?: boolean
  status: 'published' | 'pending-content' | 'external'
  tags?: string[]
  subtitle?: string
  heroImages?: ProjectImage[]
  ctaBand?: CtaBand
  sections?: CaseSection[]
}

export type ProjectImage = {
  src: string
  width: number
  height: number
  alt: string
  position?: 'lead' | 'top' | 'bottom-left' | 'bottom-right' | 'side'
}

export type CtaBand = {
  title: string
  linkLabel?: string
  href?: string
  external?: boolean
  note?: string
}

export type CaseSection = {
  id: string
  label: string
  title: string
  meta?: string
  paragraphs?: string[]
  blocks?: { heading?: string; paragraphs?: string[]; items?: string[] }[]
}

export type TimelineItem = {
  period: string
  company: string
  role: string
}

export type NavItem = { label: string; href: string; external?: boolean; hash?: string }
