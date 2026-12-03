# Matheus Oliveira — Portfólio

Portfólio pessoal de **Matheus Oliveira**, publicado como SPA em React.

## Stack

- React 19 + TypeScript (strict)
- Vite
- React Router
- Tailwind CSS
- Framer Motion
- React Icons
- Zustand
- Axios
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

Equivalentes npm: `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`.

## Rotas

| Rota                       | Conteúdo                              |
| -------------------------- | ------------------------------------- |
| `/`                        | Home: hero, sobre, portfólio e rodapé |
| `/sobre`                   | Trajetória, timeline e propósito      |
| `/projetos/follow-up-24h`  | Case Follow-up                        |
| `/projetos/whatsapp-suite` | Case WhatsApp Suite                   |
| `/projetos/shopbot`        | Case Shopbot                          |
| `*`                        | Página não encontrada                 |

- **Contato:** abre o LinkedIn em nova aba.
- **Projetos:** rola para `/#portfolio`.

## Estrutura

```text
src/
  assets/ components/ pages/ hooks/ services/ context/
  routes/ constants/ data/ types/ utils/ styles/
public/assets/      # imagens, favicon e documentos publicados
docs/               # status e referências
system deginer/     # PDFs de origem, somente leitura
```

## Documentação

- `AGENTS.md` — regras de trabalho e governança.
- `docs/01-status.md` — estado atual, decisões e pendências.
- `docs/00-inventario-pdfs.md` — inventário dos PDFs e referências visuais.
- `docs/fontes/textos-pdfs.md` — texto bruto extraído dos PDFs (fonte).
