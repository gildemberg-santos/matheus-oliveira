import { FiArrowUpRight } from 'react-icons/fi'
import { SEO } from '@/components/shared/SEO'
import { Reveal } from '@/components/shared/Reveal'
import { Container } from '@/components/ui/Container'
import { ProjectCard } from '@/components/sections/ProjectCard'
import { PROJECTS } from '@/data/projects'
import { PROFILE } from '@/data/profile'

export function Home() {
  return (
    <>
      <SEO />
      <section className="py-[var(--section-space)]" aria-labelledby="titulo-inicio">
        <Container className="grid gap-[var(--section-space)]">
          <div className="grid gap-6">
            <h1
              id="titulo-inicio"
              className="max-w-[26ch] text-[clamp(2.375rem,6.5vw,5.875rem)] leading-[1.05] font-semibold"
            >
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
            </h1>
            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-6">
              <p className="text-text-secondary max-w-[56ch]">{PROFILE.heroIntro}</p>
              <a
                href="#sobre"
                className="inline-flex min-h-[var(--target-min)] items-center text-base no-underline hover:underline md:justify-self-end"
              >
                Esse sou eu ↓
              </a>
            </div>
            <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-end gap-2 md:gap-4">
              <img
                className="w-full"
                src="/assets/images/home/tela-automacoes.webp"
                width={920}
                height={544}
                alt="Tela de automações de disparos do sistema"
                loading="lazy"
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
              <p className="text-text-secondary mb-6 text-[0.8125rem] tracking-[0.12em] uppercase">
                01 / Sobre
              </p>
              <h2
                id="titulo-sobre"
                className="max-w-[20ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold"
              >
                Ideias em movimento.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="text-text-secondary grid max-w-[62ch] gap-6">
              <p className="text-[clamp(1.25rem,2vw,1.875rem)] leading-[1.55]">
                {PROFILE.aboutLead}
              </p>
              <a
                href="/sobre"
                className="bg-bg-inverse text-text-inverse inline-flex min-h-[var(--target-min)] w-fit items-center gap-2 rounded-[var(--radius-pill)] px-8 py-3.5 text-base no-underline hover:underline"
              >
                <span>Mais sobre mim</span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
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
            <p className="text-text-secondary mb-6 text-[0.8125rem] tracking-[0.12em] uppercase">
              02 / Portfólio
            </p>
            <h2
              id="titulo-portfolio"
              className="-mb-4 max-w-[20ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold"
            >
              Cases de trabalho
            </h2>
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
