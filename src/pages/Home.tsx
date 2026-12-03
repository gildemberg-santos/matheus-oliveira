import { FiArrowUpRight } from 'react-icons/fi'
import { SEO } from '@/components/shared/SEO'
import { getAbsoluteSiteUrl } from '@/utils/siteUrl'
import { Reveal } from '@/components/shared/Reveal'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { ProjectList } from '@/components/sections/ProjectList'
import { PROFILE } from '@/data/profile'
import { PUBLISHED_PROJECTS } from '@/data/projects'
import { SITE } from '@/constants/site'

const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: SITE.name,
      url: getAbsoluteSiteUrl('/'),
      inLanguage: SITE.lang,
      description: SITE.description,
    },
    {
      '@type': 'Person',
      name: SITE.name,
      url: getAbsoluteSiteUrl('/'),
      image: getAbsoluteSiteUrl(SITE.ogImage),
      jobTitle: SITE.role,
      description: SITE.description,
      sameAs: [SITE.linkedin],
      knowsAbout: ['Product Design', 'UX Design', 'UI Design'],
    },
    {
      '@type': 'ItemList',
      name: 'Cases de trabalho',
      itemListElement: PUBLISHED_PROJECTS.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        url: getAbsoluteSiteUrl(`/projetos/${project.slug}`),
      })),
    },
  ],
}

export function Home() {
  return (
    <>
      <SEO jsonLd={HOME_JSON_LD} />
      <section className="py-[var(--section-space)]" aria-labelledby="titulo-inicio">
        <Container className="grid gap-[var(--section-space)]">
          <div className="grid gap-6">
            <Heading as="h1" variant="display" id="titulo-inicio" className="max-w-[26ch]">
              {PROFILE.heroTitleLines.map((line) => (
                <span key={line.text} className="text-text-muted block">
                  {typeof line.highlight === 'string' ? (
                    <>
                      <span className="text-text-primary">{line.highlight}</span>
                      {line.text.replace(line.highlight, '')}
                    </>
                  ) : (
                    line.text
                  )}
                </span>
              ))}
            </Heading>
            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-6">
              <p className="text-text-secondary max-w-[56ch]">{PROFILE.heroIntro}</p>
              <Button href="#sobre" variant="ghost" className="md:justify-self-end">
                Esse sou eu ↓
              </Button>
            </div>
            <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-end gap-2 md:gap-4">
              <img
                className="w-full"
                src="/assets/images/home/tela-automacoes.webp"
                width={920}
                height={544}
                alt="Tela de automações de disparos do sistema"
                fetchPriority="high"
                decoding="async"
              />
              <img
                className="w-full"
                src="/assets/images/portrait/matheus-apresentacao.webp"
                width={768}
                height={1024}
                alt="Imagem de apresentação de Matheus Oliveira"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-[var(--section-space)]" id="sobre" aria-labelledby="titulo-sobre">
        <Container>
          <div className="grid items-start gap-[var(--grid-gap)] md:grid-cols-2">
            <Reveal>
              <Eyebrow>01 / Sobre</Eyebrow>
              <Heading id="titulo-sobre" className="max-w-[20ch]">
                Ideias em movimento.
              </Heading>
            </Reveal>
            <Reveal delay={0.1} className="text-text-secondary grid max-w-[62ch] gap-6">
              <p className="text-[clamp(1.25rem,2vw,1.875rem)] leading-[1.55]">
                {PROFILE.aboutLead}
              </p>
              <Button href="/sobre" className="w-fit">
                <span>Mais sobre mim</span>
                <FiArrowUpRight aria-hidden="true" />
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>

      <section
        className="py-[var(--section-space)]"
        id="portfolio"
        aria-labelledby="titulo-portfolio"
      >
        <Container>
          <Reveal>
            <Eyebrow>02 / Portfólio</Eyebrow>
            <Heading id="titulo-portfolio" className="-mb-4 max-w-[20ch]">
              Cases de trabalho
            </Heading>
          </Reveal>
          <ProjectList />
        </Container>
      </section>
    </>
  )
}
