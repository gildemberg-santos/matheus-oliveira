# Matheus Oliveira — Portfólio

Portfólio pessoal de Matheus Oliveira, reconstruído como SPA em React.

**Status em 29/11/2026:** migração aprovada pelo titular (1A, 2B, 3A, 4B). O site vanilla anterior foi movido para `legacy/` como referência durante a migração. A nova base React/Vite/TypeScript/Tailwind está sendo montada com o conteúdo real já existente (Home, Sobre e 3 cases publicados).

## Stack

- React 19 + TypeScript (strict)
- Vite
- React Router
- Tailwind CSS
- Framer Motion
- React Icons
- React Hook Form (preparado para formulários)
- Zustand (estado global/UI)
- Axios (preparado para serviços)
- ESLint + Prettier + Husky + lint-staged

## Comandos

```bash
make install
make dev
make lint
make typecheck
make build
make test
```

Equivalentes npm também disponíveis (`npm run dev`, `npm test`, etc.). `make test`/`npm test` executam lint, typecheck e build.

`npm test` executa lint, typecheck e build.

## Rotas implementadas

| Rota                       | Conteúdo                                                            |
| -------------------------- | ------------------------------------------------------------------- |
| `/`                        | Home com hero, sobre, portfólio e rodapé                            |
| `/sobre`                   | Trajetória, timeline e propósito                                    |
| `/projetos`                | Lista de projetos/cases                                             |
| `/projetos/follow-up-24h`  | Case Follow-up                                                      |
| `/projetos/whatsapp-suite` | Case WhatsApp Suite                                                 |
| `/projetos/shopbot`        | Case Shopbot                                                        |
| `/experiencia`             | Timeline profissional                                               |
| `/blog`                    | Placeholder honesto (sem conteúdo inventado)                        |
| `/contato`                 | Contato via LinkedIn + formulário com validação, sem envio simulado |
| `*` / `/404`               | Página não encontrada                                               |

## Estrutura

```text
src/
  assets/
  components/
    ui/
    layout/
    sections/
    shared/
  pages/
  hooks/
  services/
  context/
  routes/
  constants/
  data/
  types/
  utils/
  styles/
public/assets/      # imagens e favicon usados pela aplicação
legacy/             # site vanilla anterior (referência temporária)
docs/               # inventário, plano, tarefas e fontes
system deginer/     # PDFs de origem, somente leitura
```

## Conteúdo e pendências

- Nome publicado: **Matheus Oliveira**.
- Conteúdo biográfico/numérico vem dos PDFs e confirmações do titular; não inventar dados.
- Pendências herdadas: B2 (conteúdo completo cards 03/05), B3 (currículo, demo ShopBot, link externo WhatsApp Suite), B4 (fonte definitiva), B5 (domínio/canonical/sitemap absoluto), B6 (case onboarding), B8 (revisão de `alt`).
- LinkedIn e artigo Medium do card 05 já estão confirmados e publicados.

## Documentação

- `AGENTS.md` — regras de trabalho e governança do repositório.
- `docs/00-inventario-pdfs.md` — inventário visual/conteúdo dos PDFs.
- `docs/01-plano-implementacao.md` — plano e mapa.
- `docs/02-tarefas.md` — backlog e verificações.
- `docs/03-verificacao-figma.md` — auditoria de coerência visual.
