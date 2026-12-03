import { SEO } from '@/components/shared/SEO'
import { getAbsoluteSiteUrl } from '@/utils/siteUrl'
import { Reveal } from '@/components/shared/Reveal'
import { SocialLinks } from '@/components/shared/SocialLinks'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { PageHeader } from '@/components/ui/PageHeader'
import { ExperienceTimeline } from '@/components/sections/ExperienceTimeline'
import { PROFILE } from '@/data/profile'
import { SITE } from '@/constants/site'

const ABOUT_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: `Sobre — ${SITE.name}`,
  url: getAbsoluteSiteUrl('/sobre'),
  inLanguage: SITE.lang,
  mainEntity: {
    '@type': 'Person',
    name: SITE.name,
    jobTitle: SITE.role,
    description: SITE.description,
    image: getAbsoluteSiteUrl(SITE.ogImage),
    sameAs: [SITE.linkedin],
  },
}

export function About() {
  return (
    <>
      <SEO
        title="Sobre"
        description="Trajetória de Matheus Oliveira, Product Designer com mais de 7 anos de experiência em produtos digitais."
        type="profile"
        jsonLd={ABOUT_JSON_LD}
      />

      <section className="py-[var(--section-space)]" aria-labelledby="titulo-sobre">
        <Container>
          <div className="grid gap-[var(--grid-gap)]">
            <Reveal>
              <PageHeader
                eyebrow="Sobre"
                title={PROFILE.aboutPage.title}
                titleId="titulo-sobre"
                muted
                titleClassName="max-w-[26ch]"
              />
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
          <div className="grid gap-[var(--grid-gap)]">
            <Reveal>
              <PageHeader
                eyebrow="Trajetória"
                title="+7 anos adquirindo experiência com Design"
                titleAs="h2"
                variant="subsection"
                titleId="titulo-trajetoria"
              />
            </Reveal>
            <Reveal delay={0.1} className="text-text-secondary grid gap-6">
              <ExperienceTimeline />
              <SocialLinks />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-[var(--section-space)]" aria-labelledby="titulo-proposito">
        <Container>
          <Reveal>
            <Eyebrow spacing={false}>Propósito</Eyebrow>
          </Reveal>
          <div className="mt-6 grid items-start gap-[var(--grid-gap)] md:grid-cols-2">
            <Reveal>
              <Heading as="h2" variant="subsection" id="titulo-proposito" className="max-w-[20ch]">
                O meu propósito sempre foi dar o meu melhor e impactar positivamente.
              </Heading>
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
