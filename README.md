# Matheus Oliveira — Portfólio

Portfólio pessoal de Matheus Oliveira, reconstruído como SPA em React.

**Status:** V1 concluída em React SPA. Conteúdo real preservado (Home, Sobre e 3 cases publicados). Pendências externas registradas em `docs/01-status.md`.

## Stack

- React 19 + TypeScript (strict)
- Vite
- React Router
- Tailwind CSS
- Framer Motion
- React Icons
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

Equivalentes npm também disponíveis (`npm run dev`, `npm test` etc.). `make test`/`npm test` executam lint, typecheck e build.

## Rotas implementadas

| Rota                       | Conteúdo                                 |
| -------------------------- | ---------------------------------------- |
| `/`                        | Home com hero, sobre, portfólio e rodapé |
| `/sobre`                   | Trajetória, timeline e propósito         |
| `/projetos/follow-up-24h`  | Case Follow-up                           |
| `/projetos/whatsapp-suite` | Case WhatsApp Suite                      |
| `/projetos/shopbot`        | Case Shopbot                             |
| `*` / `/404`               | Página não encontrada                    |

O item "Contato" do menu não tem página: abre o perfil do LinkedIn em nova aba. O item "Projetos" rola para a seção de portfólio da home (`/#portfolio`). Não existem páginas dedicadas de listagem de projetos, experiência ou blog: o portfólio fica na home e a trajetória em `/sobre`.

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
docs/               # status, inventário e fontes de referência
system deginer/     # PDFs de origem, somente leitura
```

## Conteúdo e pendências

- Nome publicado: **Matheus Oliveira**.
- Conteúdo biográfico/numérico vem dos PDFs e confirmações do titular; não inventar dados.
- Pendências herdadas: B2 (conteúdo completo cards 03/05), B3 (demo ShopBot, link externo WhatsApp Suite), B4 (fonte definitiva), B5 (domínio/canonical/sitemap absoluto), B6 (case onboarding), B8 (revisão de `alt`).
- LinkedIn e artigo Medium do card 05 já estão confirmados e publicados; currículo em PDF está publicado e baixável.

## Documentação

- `AGENTS.md` — regras de trabalho e governança do repositório.
- `docs/01-status.md` — estado atual, rotas, decisões e pendências.
- `docs/00-inventario-pdfs.md` — inventário visual/conteúdo dos PDFs.
- `docs/fontes/textos-pdfs.md` — texto bruto extraído dos PDFs (fonte).
