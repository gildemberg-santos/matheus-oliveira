import { SEO } from '@/components/shared/SEO'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'

export function NotFound() {
  return (
    <>
      <SEO title="Página não encontrada" noindex />
      <section className="py-[var(--section-space)]">
        <Container className="gap-6">
          <PageHeader
            eyebrow="404"
            title="Página não encontrada"
            spacing={false}
            intro="A página que você tentou acessar não existe ou foi movida."
          />
          <Button href="/" className="w-fit">
            Voltar para a home
          </Button>
        </Container>
      </section>
    </>
  )
}
