# 01 — Status do projeto

**Atualizado em:** 03/12/2026
**Estado:** projeto concluído como V1 em React SPA. Migração do vanilla consolidada e pasta `legacy/` removida.

## Resumo

- **Produto:** portfólio pessoal de Matheus Oliveira (SPA).
- **Stack:** React 19 + TypeScript strict + Vite + React Router + Tailwind CSS + Framer Motion + React Icons + Zustand + Axios (preparado) + ESLint/Prettier/Husky/lint-staged.
- **Conteúdo:** apenas dados confirmados pelo titular; sem conteúdo inventado.

## Rotas

| Rota                       | Conteúdo                              |
| -------------------------- | ------------------------------------- |
| `/`                        | Home: hero, sobre, portfólio e rodapé |
| `/sobre`                   | Trajetória, timeline e propósito      |
| `/projetos/follow-up-24h`  | Case Follow-up                        |
| `/projetos/whatsapp-suite` | Case WhatsApp Suite                   |
| `/projetos/shopbot`        | Case Shopbot                          |
| `*`                        | Página não encontrada                 |

Observações:

- "Contato" no menu abre o LinkedIn em nova aba.
- "Projetos" no menu rola para `/#portfolio`.
- Não há páginas dedicadas de listagem de projetos, experiência ou blog.

## Estrutura

```text
src/
  assets/ components/ pages/ hooks/ services/ context/
  routes/ constants/ data/ types/ utils/ styles/
public/assets/      # imagens, favicon e documentos publicados
docs/               # documentação de referência e status
system deginer/     # PDFs de origem, somente leitura
```

## Decisões confirmadas

- Nome de exibição: **Matheus Oliveira**.
- Migração aprovada: React SPA (1A, 2B, 3A, 4B); vanilla removido após consolidação.
- LinkedIn confirmado: `https://www.linkedin.com/in/matheus-oliveira-b61917142/`.
- Currículo publicado: `public/assets/documents/matheus-oliveira-curriculo.pdf`.
- Artigo Medium do card 05 confirmado: `https://medium.com/@matheuuusalmeida98/democratizando-e-agilizando-a-assist%C3%AAncia-veicular-com-a-vw-play-27e5518b2b72`.

## Pendências externas

| ID  | Pendência                                                             | Situação | Impacto                                                                                                         |
| --- | --------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------- |
| B2  | Conteúdo completo dos cases "Unificando produtos" e "Seguro veicular" | Parcial  | Card 03/05 têm título/categoria/descrição na home; faltam páginas próprias. Card 05 já tem link externo Medium. |
| B3  | Demo do ShopBot e link externo do WhatsApp Suite                      | Parcial  | Não usar link falso; manter CTA ausente ou texto honesto até confirmação.                                       |
| B4  | Fonte tipográfica definitiva                                          | Aberto   | Pilha do sistema usada provisoriamente.                                                                         |
| B5  | Domínio definitivo                                                    | Aberto   | Sem canonical/og:image absoluto/sitemap/robots com URL final antes do domínio.                                  |
| B6  | Case onboarding (`Shopbot.pdf`)                                       | Aberto   | Publicar apenas se o titular aprovar e fornecer/conferir conteúdo.                                              |
| B8  | Revisão de `alt` pelo titular                                         | Aberto   | Capturas de case podem ser decorativas quando apropriado; retrato precisa de revisão.                           |

## Verificação

- Migração React, rotas, layout acessível, dados centralizados e limpeza de legacy concluídos.
- Verificação automatizada registrada em 03/12/2026 (headless 375/768/1280): 56/56 checks passaram, sem overflow horizontal, sem erros de console/request failed; teclado e `prefers-reduced-motion` verificados.
- `npm test` (lint + typecheck + build) foi usado como verificação padrão durante as mudanças.
- Pendente: validação visual humana final e pendências externas B2/B3/B4/B5/B6/B8.

## Referências

- `docs/00-inventario-pdfs.md` — inventário visual/conteúdo dos PDFs e decisões de origem.
- `docs/fontes/textos-pdfs.md` — texto bruto extraído dos PDFs (fonte, não cópia final).
- `AGENTS.md` — regras de trabalho e governança.
