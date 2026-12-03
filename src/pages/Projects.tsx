import { SEO } from '@/components/shared/SEO'
import { Reveal } from '@/components/shared/Reveal'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProjectList } from '@/components/sections/ProjectList'

export function Projects() {
  return (
    <>
      <SEO title="Projetos" description="Cases e projetos de Product Design de Matheus Oliveira." />
      <section className="py-[var(--section-space)]" aria-labelledby="titulo-projetos">
        <Container>
          <Reveal>
            <Button href="/#portfolio" variant="ghost" className="mb-8 w-fit">
              ← Voltar para a home
            </Button>
            <PageHeader
              eyebrow="Portfólio"
              title="Projetos"
              titleId="titulo-projetos"
              titleClassName="max-w-[20ch]"
              intro="Seleção de cases com conteúdo confirmado pelo titular. Projetos sem conteúdo completo aparecem como em preparação."
            />
          </Reveal>
          <ProjectList />
        </Container>
      </section>
    </>
  )
}
