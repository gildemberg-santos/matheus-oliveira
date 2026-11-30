import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { SEO } from '@/components/shared/SEO'
import { Container } from '@/components/ui/Container'
import { SITE } from '@/constants/site'

type FormValues = { name: string; email: string; message: string }

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'error'>('idle')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>()

  const onSubmit = async () => {
    // Sem backend confirmado. Não simular sucesso.
    setStatus('error')
  }

  return (
    <>
      <SEO title="Contato" description="Entre em contato com Matheus Oliveira." />
      <section className="py-[var(--section-space)]" aria-labelledby="titulo-contato">
        <Container>
          <div className="grid items-start gap-[var(--grid-gap)] md:grid-cols-2">
            <div>
              <p className="text-text-secondary mb-6 text-[0.8125rem] tracking-[0.12em] uppercase">
                Contato
              </p>
              <h1
                id="titulo-contato"
                className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-semibold"
              >
                Vamos conversar
              </h1>
              <p className="text-text-secondary mt-6 max-w-[56ch]">
                Para contato confirmado, use o LinkedIn. O formulário abaixo só será ativado quando
                houver endpoint de envio aprovado pelo titular.
              </p>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-bg-inverse text-text-inverse mt-8 inline-flex min-h-[var(--target-min)] items-center gap-2 rounded-[var(--radius-pill)] px-8 py-3.5 text-base no-underline hover:underline"
              >
                Falar pelo LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>

            <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
              <label className="grid gap-2 text-sm">
                <span>Nome</span>
                <input
                  className="border-border-subtle bg-surface min-h-[var(--target-min)] rounded border px-4 py-3"
                  autoComplete="name"
                  {...register('name', { required: 'Informe seu nome.' })}
                />
                {errors.name && <span className="text-red-700">{errors.name.message}</span>}
              </label>
              <label className="grid gap-2 text-sm">
                <span>E-mail</span>
                <input
                  type="email"
                  className="border-border-subtle bg-surface min-h-[var(--target-min)] rounded border px-4 py-3"
                  autoComplete="email"
                  {...register('email', {
                    required: 'Informe seu e-mail.',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Informe um e-mail válido.',
                    },
                  })}
                />
                {errors.email && <span className="text-red-700">{errors.email.message}</span>}
              </label>
              <label className="grid gap-2 text-sm">
                <span>Mensagem</span>
                <textarea
                  rows={5}
                  className="border-border-subtle bg-surface rounded border px-4 py-3"
                  {...register('message', { required: 'Escreva sua mensagem.' })}
                />
                {errors.message && <span className="text-red-700">{errors.message.message}</span>}
              </label>
              <button
                type="submit"
                disabled={isSubmitting}
                className="border-text-primary inline-flex min-h-[var(--target-min)] w-fit items-center rounded-[var(--radius-pill)] border px-6 py-3 text-base hover:underline disabled:opacity-60"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar mensagem'}
              </button>
              {status === 'error' && (
                <p role="status" className="text-text-secondary text-sm">
                  Envio ainda não configurado. Use o LinkedIn enquanto o endpoint não for confirmado
                  pelo titular.
                </p>
              )}
            </form>
          </div>
        </Container>
      </section>
    </>
  )
}
