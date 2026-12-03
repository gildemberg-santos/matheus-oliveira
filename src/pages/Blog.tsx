import { SEO } from '@/components/shared/SEO'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'

export function Blog() {
  return (
    <>
      <SEO title="Blog" description="Artigos e notas de Matheus Oliveira." />
      <section className="py-[var(--section-space)]" aria-labelledby="titulo-blog">
        <Container className="gap-6">
          <PageHeader
            eyebrow="Blog"
            title="Em breve"
            titleId="titulo-blog"
            spacing={false}
            intro="Esta seção está preparada para receber artigos quando houver conteúdo confirmado pelo titular. Nenhum conteúdo foi inventado."
          />
        </Container>
      </section>
    </>
  )
}
