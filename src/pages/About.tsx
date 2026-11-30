import { SEO } from '@/components/shared/SEO'
import { Reveal } from '@/components/shared/Reveal'
import { SocialLinks } from '@/components/shared/SocialLinks'
import { Container } from '@/components/ui/Container'
import { PROFILE } from '@/data/profile'
import { EXPERIENCES } from '@/data/experiences'

export function About() {
  return (
    <>
      <SEO
        title="Sobre"
        description="Trajetória de Matheus Oliveira, Product Designer com mais de 7 anos de experiência em produtos digitais."
      />

      <section className="py-[var(--section-space)]" aria-labelledby="titulo-sobre">
        <Container>
          <div className="grid gap-[var(--grid-gap)]">
            <Reveal>
              <p className="text-text-secondary mb-6 text-[0.8125rem] tracking-[0.12em] uppercase">
                Sobre
              </p>
              <h1
                id="titulo-sobre"
                className="text-text-muted max-w-[18ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold"
              >
                {PROFILE.aboutPage.title}
              </h1>
            </Reveal>

            <div className="grid items-start gap-8 md:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] md:items-center md:gap-12 lg:gap-16">
              <Reveal>
                <figure className="border-border-subtle bg-surface overflow-hidden rounded-[var(--radius-card)] border">
                  <img
                    className="block h-auto w-full object-cover"
                    src="/assets/images/portrait/matheus-sobre.webp"
                    width={568}
                    height={713}
                    alt="Imagem de apresentação de Matheus Oliveira"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </Reveal>
              <Reveal
                delay={0.1}
                className="text-text-secondary grid max-w-[62ch] gap-6 text-base leading-relaxed md:text-[1.0625rem]"
              >
                {PROFILE.aboutPage.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-[var(--section-space)]" aria-labelledby="titulo-trajetoria">
        <Container>
          <div className="grid items-start gap-[var(--grid-gap)] md:grid-cols-2">
            <Reveal>
              <p className="text-text-secondary mb-6 text-[0.8125rem] tracking-[0.12em] uppercase">
                Trajetória
              </p>
              <h2
                id="titulo-trajetoria"
                className="max-w-[20ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold"
              >
                +7 anos adquirindo experiência com Design
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="text-text-secondary grid max-w-[62ch] gap-6">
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
              <SocialLinks />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-[var(--section-space)]" aria-labelledby="titulo-proposito">
        <Container>
          <div className="grid items-start gap-[var(--grid-gap)] md:grid-cols-2">
            <Reveal>
              <p className="text-text-secondary mb-6 text-[0.8125rem] tracking-[0.12em] uppercase">
                Propósito
              </p>
              <h2
                id="titulo-proposito"
                className="max-w-[20ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold"
              >
                O meu propósito sempre foi dar o meu melhor e impactar positivamente.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="text-text-secondary grid max-w-[62ch] gap-6">
              {PROFILE.aboutPage.purpose.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}
