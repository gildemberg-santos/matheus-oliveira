import { SEO } from '@/components/shared/SEO'
import { Container } from '@/components/ui/Container'

export function Blog() {
  return (
    <>
      <SEO title="Blog" description="Artigos e notas de Matheus Oliveira." />
      <section className="py-[var(--section-space)]" aria-labelledby="titulo-blog">
        <Container className="gap-6">
          <p className="text-text-secondary text-[0.8125rem] tracking-[0.12em] uppercase">Blog</p>
          <h1
            id="titulo-blog"
            className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold"
          >
            Em breve
          </h1>
          <p className="text-text-secondary max-w-[56ch]">
            Esta seção está preparada para receber artigos quando houver conteúdo confirmado pelo
            titular. Nenhum conteúdo foi inventado.
          </p>
        </Container>
      </section>
    </>
  )
}
