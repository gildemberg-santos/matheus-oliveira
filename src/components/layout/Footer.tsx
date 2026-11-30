import { Container } from '@/components/ui/Container'
import { SITE } from '@/constants/site'

export function Footer() {
  return (
    <footer className="bg-bg-inverse text-text-inverse pt-8 pb-6" id="contato">
      <Container className="bg-action text-text-primary mb-16 rounded-[var(--radius-card)] px-4 py-12 md:px-8">
        <p className="text-[clamp(2rem,5vw,4.5rem)] leading-[1.12] font-semibold">
          Vamos criar juntos?
        </p>
      </Container>
      <Container>
        <div className="grid gap-[var(--grid-gap)] md:grid-cols-2">
          <div>
            <p className="text-text-inverse text-[clamp(2rem,5vw,4.5rem)] leading-[1.12] font-semibold">
              Conecte-se.
              <span className="block">
                pelo{' '}
                <a
                  className="text-action hover:underline"
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </span>
            </p>
          </div>
          <div>
            <p className="text-text-on-dark-secondary mb-6 text-[0.8125rem] tracking-[0.12em] uppercase">
              Contato
            </p>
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
        <div className="border-text-on-dark-secondary text-text-on-dark-secondary mt-24 flex flex-wrap justify-between gap-4 border-t pt-6 text-sm">
          <span>{SITE.copyright}</span>
          <a
            href="#topo"
            className="text-text-inverse inline-flex min-h-[var(--target-min)] items-center hover:underline"
          >
            Voltar ao topo ↑
          </a>
        </div>
      </Container>
    </footer>
  )
}
