# Status do projeto

**Atualizado em:** 03/12/2026

## Estado atual

Portfólio pessoal de **Matheus Oliveira** em V1, implementado como SPA com React 19, TypeScript, Vite, Tailwind CSS e React Router. O conteúdo publicado é real e confirmado pelo titular.

## Rotas publicadas

| Rota                                | Conteúdo                              |
| ----------------------------------- | ------------------------------------- |
| `/`                                 | Home: hero, sobre, portfólio e rodapé |
| `/sobre`                            | Trajetória, timeline e propósito      |
| `/projetos/follow-up-24h`           | Case Follow-up                        |
| `/projetos/whatsapp-suite`          | Case WhatsApp Suite                   |
| `/projetos/shopbot`                 | Case Shopbot                          |
| `/projetos/reduzindo-tempo-entrega` | Case Reduzindo tempo de entrega       |
| `*`                                 | Página não encontrada                 |

- **Contato** no menu: abre LinkedIn em nova aba.
- **Projetos** no menu: rola para `/#portfolio`.

## Decisões confirmadas

- Nome de exibição: **Matheus Oliveira**.
- Stack: React 19 + TypeScript strict + Vite + React Router + Tailwind CSS + Framer Motion + React Icons + Zustand.
- Roteamento: `BrowserRouter` (URLs limpas para SEO); `_redirects` mantém fallback SPA.
- LinkedIn: `https://www.linkedin.com/in/matheus-oliveira-b61917142/`.
- Currículo: `public/assets/documents/matheus-oliveira-curriculo.pdf`.
- Artigo Medium (card 05): `https://medium.com/@matheuuusalmeida98/democratizando-e-agilizando-a-assist%C3%AAncia-veicular-com-a-vw-play-27e5518b2b72`.
- Conteúdo e dados biográficos: somente com fonte confirmada pelo titular.
- SEO base implementado: metadados por página (title/description/canonical/OG/Twitter), JSON-LD, `robots.txt`, `sitemap.xml` e `noindex` na 404. Domínio de produção configurado como `https://matheus-oliveira.onrender.com` (ajustável via `VITE_SITE_URL`).

## Pendências externas

| ID  | Pendência                                                             | Impacto                                                                                   |
| --- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| B2  | Conteúdo completo dos cases "Unificando produtos" e "Seguro veicular" | Cards 03/05 sem página própria; card 05 já tem link externo Medium.                       |
| B3  | Demo do ShopBot e link externo do WhatsApp Suite                      | CTAs externos permanecem ausentes até confirmação.                                        |
| B4  | Fonte tipográfica definitiva                                          | Pilha do sistema usada provisoriamente.                                                   |
| B5  | Domínio definitivo                                                    | Configurado para `https://matheus-oliveira.onrender.com`; confirmar se é o domínio final. |
| B6  | Case onboarding (`Shopbot.pdf`)                                       | Publicar apenas com aprovação e conteúdo conferido.                                       |
| B8  | Revisão de `alt` pelo titular                                         | Ajustar descrições de imagens quando confirmado.                                          |

## Verificação

- `npm test` cobre lint, typecheck e build.
- Verificação automatizada headless em 375/768/1280: 56/56 checks passaram, sem overflow horizontal, sem erros de console/request failed; teclado e `prefers-reduced-motion` verificados.
- Pendente: validação visual humana final e resolução das pendências externas.
