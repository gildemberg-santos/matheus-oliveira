import { Navigate, useParams } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import { SEO } from '@/components/shared/SEO'
import { getAbsoluteSiteUrl } from '@/utils/siteUrl'
import { Reveal } from '@/components/shared/Reveal'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { ProjectCarousel } from '@/components/sections/ProjectCarousel'
import { getProjectBySlug } from '@/data/projects'
import { SITE } from '@/constants/site'
import type { CaseSection } from '@/types/content'

export function ProjectDetail() {
  const { slug } = useParams()
  const project = slug ? getProjectBySlug(slug) : undefined
  if (!project) return <Navigate to="/404" replace />
  if (project.status !== 'published' || !project.sections) return <Navigate to="/" replace />

  const projectUrl = getAbsoluteSiteUrl(`/projetos/${project.slug}`)
  const heroImage = project.heroImages?.[0]
  const projectImage = heroImage?.src
  const projectImageAlt = heroImage?.alt || undefined
  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name: project.title,
        description: project.description,
        url: projectUrl,
        inLanguage: SITE.lang,
        image: projectImage ? getAbsoluteSiteUrl(projectImage) : undefined,
        author: {
          '@type': 'Person',
          name: SITE.name,
          url: getAbsoluteSiteUrl('/'),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: getAbsoluteSiteUrl('/'),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
    ],
  }

  return (
    <>
      <SEO
        title={project.title}
        description={project.description}
        image={projectImage}
        imageAlt={projectImageAlt}
        imageWidth={heroImage?.width}
        imageHeight={heroImage?.height}
        imageType={projectImage ? 'image/webp' : undefined}
        type="article"
        jsonLd={projectJsonLd}
      />
      <section className="pt-2 pb-[var(--section-space)]" aria-labelledby="titulo-case">
        <Container className="gap-0">
          <Button
            href="/#portfolio"
            variant="ghost"
            className="mt-2 mb-[clamp(0.75rem,2vw,1.5rem)] w-fit"
          >
            ← Voltar para projetos
          </Button>
          <Heading
            as="h1"
            variant="display"
            muted
            id="titulo-case"
            className="mb-[clamp(1.5rem,3.4vw,3rem)] max-w-[24ch]"
          >
            {project.title}
          </Heading>
          {project.subtitle && (
            <p className="text-text-secondary mb-[clamp(1.5rem,3.9vw,4rem)] max-w-[56ch]">
              {project.subtitle}
            </p>
          )}
          {project.tags && (
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Badge>{tag}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      {project.heroImages && (
        <section className="py-[var(--section-space)]" aria-label="Imagens do projeto">
          <div className="mx-auto w-full max-w-[min(100vw-2rem,1600px)] px-[var(--page-gutter)]">
            <ProjectCarousel images={project.heroImages} />
          </div>
        </section>
      )}

      {project.ctaBand && (
        <section
          className="bg-action text-text-primary py-[var(--band-space)]"
          aria-label={project.ctaBand.title}
        >
          <Container className="flex flex-wrap items-center justify-between gap-6">
            <Heading as="h2" variant="cta">
              {project.ctaBand.title}
            </Heading>
            {project.ctaBand.href ? (
              <Button href={project.ctaBand.href} external={project.ctaBand.external}>
                <span>{project.ctaBand.linkLabel}</span>
                <FiArrowUpRight aria-hidden="true" />
              </Button>
            ) : project.ctaBand.note ? (
              <span className="inline-flex items-center gap-2 text-base">
                {project.ctaBand.note}
                <FiArrowUpRight aria-hidden="true" />
              </span>
            ) : null}
          </Container>
        </section>
      )}

      {project.sections.map((section) => (
        <CaseSectionBlock key={section.id} section={section} />
      ))}

      <section className="py-[var(--section-space)]" aria-label="Voltar aos projetos">
        <Container>
          <Button href="/#portfolio" variant="outline">
            VOLTAR ↑
          </Button>
        </Container>
      </section>
    </>
  )
}

function CaseSectionBlock({ section }: { section: CaseSection }) {
  return (
    <section
      className="border-border-subtle border-t py-[var(--section-space)]"
      aria-labelledby={`titulo-${section.id}`}
    >
      <Container>
        <div className="grid items-start gap-[var(--grid-gap)] md:grid-cols-2">
          <Reveal>
            <Eyebrow>{section.label}</Eyebrow>
            <Heading as="h2" variant="case" id={`titulo-${section.id}`}>
              {section.title}
            </Heading>
            {section.meta && <Badge className="mt-6">{section.meta}</Badge>}
          </Reveal>
          <Reveal delay={0.05} className="text-text-secondary grid max-w-[62ch] gap-6">
            {section.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {section.blocks?.map((block, i) => (
              <div key={i} className="grid gap-4">
                {block.heading && (
                  <h3 className="text-text-primary text-[clamp(1.0625rem,1.45vw,1.3125rem)] font-semibold">
                    {block.heading}
                  </h3>
                )}
                {block.paragraphs?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {block.items && (
                  <ul className="grid gap-2">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="before:text-text-secondary relative pl-6 before:absolute before:left-0 before:content-['—']"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
