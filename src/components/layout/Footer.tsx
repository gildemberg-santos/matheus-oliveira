import { ExternalLink } from '@/components/shared/ExternalLink'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { SITE } from '@/constants/site'

export function Footer() {
  return (
    <footer className="bg-bg-inverse text-text-inverse pt-8 pb-6" id="contato">
      <Container className="bg-action text-text-primary mb-16 rounded-[var(--radius-card)] px-4 py-12 md:px-8">
        <Heading as="p" variant="band">
          Vamos criar juntos?
        </Heading>
      </Container>
      <Container>
        <div className="grid gap-[var(--grid-gap)] md:grid-cols-2">
          <div>
            <Heading as="p" variant="band" className="text-text-inverse">
              Conecte-se.
              <span className="block">
                pelo{' '}
                <ExternalLink className="text-action" href={SITE.linkedin}>
                  LinkedIn <span aria-hidden="true">↗</span>
                </ExternalLink>
              </span>
            </Heading>
          </div>
          <div>
            <Eyebrow tone="on-dark">Contato</Eyebrow>
            <p className="text-[clamp(1.25rem,2vw,1.875rem)] leading-[1.12]">
              Fale comigo pelo LinkedIn
            </p>
            <p className="text-text-on-dark-secondary mt-6 text-base">
              {SITE.location}
              <br />
              {SITE.availability}
            </p>
          </div>
        </div>
        <div className="border-text-on-dark-secondary text-text-on-dark-secondary mt-24 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-sm">
          <span>{SITE.copyright}</span>
          <span>
            Desenvolvido por{' '}
            <ExternalLink
              className="text-text-inverse inline-flex min-h-[var(--target-min)] items-center hover:underline"
              href="https://www.linkedin.com/in/gildemberg-santos"
            >
              Gildemberg Santos <span aria-hidden="true">↗</span>
            </ExternalLink>
          </span>
          <a
            href="#"
            className="text-text-inverse inline-flex min-h-[var(--target-min)] items-center hover:underline"
          >
            Voltar ao topo ↑
          </a>
        </div>
      </Container>
    </footer>
  )
}
