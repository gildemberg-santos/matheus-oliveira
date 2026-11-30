import { Link } from 'react-router-dom'
import { SEO } from '@/components/shared/SEO'
import { Container } from '@/components/ui/Container'

export function NotFound() {
  return (
    <>
      <SEO title="Página não encontrada" />
      <section className="py-[var(--section-space)]">
        <Container className="gap-6">
          <p className="text-text-secondary text-[0.8125rem] tracking-[0.12em] uppercase">404</p>
          <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold">
            Página não encontrada
          </h1>
          <p className="text-text-secondary max-w-[56ch]">
            A página que você tentou acessar não existe ou foi movida.
          </p>
          <Link
            to="/"
            className="bg-bg-inverse text-text-inverse inline-flex min-h-[var(--target-min)] w-fit items-center rounded-[var(--radius-pill)] px-8 py-3.5 text-base no-underline hover:underline"
          >
            Voltar para a home
          </Link>
        </Container>
      </section>
    </>
  )
}
