import type { NavItem } from '@/types/content'

export const SITE = {
  name: 'Matheus Oliveira',
  role: 'Product Designer',
  title: 'Matheus Oliveira — Product Designer',
  description:
    'Portfólio de Matheus Oliveira, Product Designer com mais de 7 anos de experiência em produtos digitais.',
  locale: 'pt_BR',
  lang: 'pt-BR',
  linkedin: 'https://www.linkedin.com/in/matheus-oliveira-b61917142/',
  resume: '/assets/documents/matheus-oliveira-curriculo.pdf',
  resumeFileName: 'Matheus Oliveira de Almeida - Product UX _ UI Designer.pdf',
  location: "Santa Bárbara D'Oeste - SP",
  availability:
    'Disponível para novos projetos (híbrido na região de Campinas e remoto para todos os lugares).',
  copyright: `© ${new Date().getFullYear()} Matheus Oliveira. Todos os direitos reservados.`,
} as const

export const NAV_ITEMS: NavItem[] = [
  { label: 'Projetos', href: '/#portfolio', hash: 'portfolio' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Contato', href: SITE.linkedin, external: true },
]
