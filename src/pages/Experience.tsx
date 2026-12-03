import { SEO } from '@/components/shared/SEO'
import { Reveal } from '@/components/shared/Reveal'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { ExperienceTimeline } from '@/components/sections/ExperienceTimeline'

export function Experience() {
  return (
    <>
      <SEO
        title="Experiência"
        description="Experiência profissional de Matheus Oliveira em Product Design."
      />
      <section className="py-[var(--section-space)]" aria-labelledby="titulo-experiencia">
        <Container>
          <div className="grid items-start gap-[var(--grid-gap)] md:grid-cols-2">
            <Reveal>
              <PageHeader
                eyebrow="Experiência"
                title="Trajetória profissional"
                titleId="titulo-experiencia"
                titleClassName="max-w-[20ch]"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <ExperienceTimeline />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}
