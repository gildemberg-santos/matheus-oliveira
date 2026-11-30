import { SEO } from '@/components/shared/SEO'
import { Reveal } from '@/components/shared/Reveal'
import { Container } from '@/components/ui/Container'
import { EXPERIENCES } from '@/data/experiences'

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
              <p className="text-text-secondary mb-6 text-[0.8125rem] tracking-[0.12em] uppercase">
                Experiência
              </p>
              <h1
                id="titulo-experiencia"
                className="max-w-[20ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold"
              >
                Trajetória profissional
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <ol className="border-border-subtle border-t">
                {EXPERIENCES.map((item) => (
                  <li
                    key={`${item.period}-${item.company}-${item.role}`}
                    className="border-border-subtle grid gap-1 border-b py-4 text-xl md:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)] md:items-baseline md:gap-4"
                  >
                    <span className="text-text-secondary text-base">{item.period}</span>
                    <span>{item.company}</span>
                    <span className="text-text-primary font-semibold">{item.role}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}
