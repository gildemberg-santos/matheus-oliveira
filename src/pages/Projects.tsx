import { SEO } from '@/components/shared/SEO'
import { Reveal } from '@/components/shared/Reveal'
import { Container } from '@/components/ui/Container'
import { ProjectCard } from '@/components/sections/ProjectCard'
import { PROJECTS } from '@/data/projects'

export function Projects() {
  return (
    <>
      <SEO title="Projetos" description="Cases e projetos de Product Design de Matheus Oliveira." />
      <section className="py-[var(--section-space)]" aria-labelledby="titulo-projetos">
        <Container>
          <Reveal>
            <p className="text-text-secondary mb-6 text-[0.8125rem] tracking-[0.12em] uppercase">
              Portfólio
            </p>
            <h1
              id="titulo-projetos"
              className="max-w-[20ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold"
            >
              Projetos
            </h1>
            <p className="text-text-secondary mt-6 max-w-[56ch]">
              Seleção de cases com conteúdo confirmado pelo titular. Projetos sem conteúdo completo
              aparecem como em preparação.
            </p>
          </Reveal>
          <ul className="mt-[var(--section-space)] grid gap-4">
            {PROJECTS.map((project, i) => (
              <Reveal key={project.id} delay={i * 0.05}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
