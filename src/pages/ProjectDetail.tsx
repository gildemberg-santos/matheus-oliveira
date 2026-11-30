import { Link, Navigate, useParams } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import { SEO } from '@/components/shared/SEO'
import { Reveal } from '@/components/shared/Reveal'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { CaseBanner } from '@/components/sections/CaseBanner'
import { getProjectBySlug } from '@/data/projects'
import type { CaseSection } from '@/types/content'

export function ProjectDetail() {
  const { slug } = useParams()
  const project = slug ? getProjectBySlug(slug) : undefined
  if (!project) return <Navigate to="/404" replace />
  if (project.status !== 'published' || !project.sections) return <Navigate to="/" replace />

  return (
    <>
      <SEO title={project.title} description={project.description} />
      <section className="pt-2 pb-[var(--section-space)]" aria-labelledby="titulo-case">
        <Container className="gap-0">
          <Link
            to="/projetos"
            className="mt-2 mb-[clamp(0.75rem,2vw,1.5rem)] inline-flex min-h-[var(--target-min)] w-fit items-center text-base no-underline hover:underline"
          >
            ← Voltar para projetos
          </Link>
          <h1
            id="titulo-case"
            className="text-text-muted mb-[clamp(1.5rem,3.4vw,3rem)] max-w-[24ch] text-[clamp(2.375rem,6.5vw,5.875rem)] leading-[1.05] font-semibold"
          >
            {project.title}
          </h1>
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
          <Container>
            <CaseBanner images={project.heroImages} />
          </Container>
        </section>
      )}

      {project.ctaBand && (
        <section
          className="bg-action text-text-primary py-[var(--band-space)]"
          aria-label={project.ctaBand.title}
        >
          <Container className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="text-[clamp(2.25rem,5.4vw,4.875rem)] leading-[1.12] font-semibold">
              {project.ctaBand.title}
            </h2>
            {project.ctaBand.href ? (
              project.ctaBand.external ? (
                <a
                  href={project.ctaBand.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-bg-inverse text-text-inverse inline-flex min-h-[var(--target-min)] items-center gap-2 rounded-[var(--radius-pill)] px-8 py-3.5 text-base no-underline hover:underline"
                >
                  <span>{project.ctaBand.linkLabel}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to={project.ctaBand.href}
                  className="bg-bg-inverse text-text-inverse inline-flex min-h-[var(--target-min)] items-center gap-2 rounded-[var(--radius-pill)] px-8 py-3.5 text-base no-underline hover:underline"
                >
                  <span>{project.ctaBand.linkLabel}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              )
            ) : project.ctaBand.note ? (
              <span className="text-base">{project.ctaBand.note}</span>
            ) : null}
          </Container>
        </section>
      )}

      {project.sections.map((section) => (
        <CaseSectionBlock key={section.id} section={section} />
      ))}

      <section className="py-[var(--section-space)]" aria-label="Voltar aos projetos">
        <Container>
          <Link
            to="/projetos"
            className="border-text-primary text-text-primary inline-flex min-h-[var(--target-min)] items-center rounded-[var(--radius-pill)] border px-4 py-2 text-base no-underline hover:underline"
          >
            VOLTAR ↑
          </Link>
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
            <p className="text-text-secondary mb-6 text-[0.8125rem] tracking-[0.12em] uppercase">
              {section.label}
            </p>
            <h2
              id={`titulo-${section.id}`}
              className="text-[clamp(2rem,4.7vw,4.25rem)] leading-[1.12] font-semibold"
            >
              {section.title}
            </h2>
            {section.meta && (
              <p className="border-text-primary text-text-primary mt-6 inline-flex min-h-[var(--target-min)] items-center rounded-[var(--radius-pill)] border px-4 py-2 text-[1.0625rem] tracking-[0.12em] uppercase">
                {section.meta}
              </p>
            )}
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
