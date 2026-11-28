# 02 — Backlog de tarefas

**Atualizado em:** 28/11/2026
**Como usar:** cada tarefa tem ID, fase, dependência, critério de pronto e status. Execute na ordem das fases; marque `[x]` apenas após a verificação. Pendências externas estão em `BLOQUEIOS` e não devem ser contornadas com conteúdo inventado.

Status: `[ ]` a fazer · `[~]` em andamento · `[x]` concluído · `[-]` bloqueado.

---

## BLOQUEIOS (informações a obter)

| ID | Pendência | Impacto | Situação |
|---|---|---|---|
| B1 | Nome de exibição | Home, Sobre, cases e rodapé | **Resolvido:** Matheus Oliveira |
| B2 | Conteúdo completo dos cases "Unificando produtos" e "Seguro veicular" | Páginas próprias dos cards 03 e 05 | Parcial — título, categoria e descrição dos cards foram fornecidos e já aparecem na home; faltam o conteúdo completo e a decisão de publicar as páginas. Card 05 já aponta para artigo externo confirmado |
| B3 | URLs reais: LinkedIn, currículo, demo do ShopBot e link externo do WhatsApp Suite | CTAs externos e links auxiliares | Parcial — LinkedIn e artigo externo do card 05 resolvidos e registrados em `docs/00-inventario-pdfs.md`; faltam currículo, demo do ShopBot e link externo do WhatsApp Suite |
| B4 | Fonte tipográfica | `css/tokens.css`, `assets/fonts/` | Aberto — pilha do sistema usada como provisória |
| B5 | Domínio definitivo | `canonical`, Open Graph, `sitemap.xml`, `robots.txt` | Aberto |
| B6 | Incluir ou não o case de onboarding (`Shopbot.pdf`) | Página extra | Aberto |
| B7 | Uso das imagens extraídas dos PDFs | Páginas de case | **Resolvido imagens extraídas e convertidas para WebP** |
| B8 | Revisão das descrições de `alt` pelo titular | Acessibilidade das imagens | Aberto — capturas de case usadas como decorativas (`alt=""`); retrato tem descrição genérica |

---

## Fase 0 — Preparação das fontes

- [x] **T00** Levantar PDFs, extrair textos e medir sistema visual → `00-inventario-pdfs.md`, `docs/fontes/textos-pdfs.md`.
- [x] **T01** Criar estrutura de pastas (`css/`, `js/modules/`, `assets/images/cases/`, `assets/images/portrait/`). `.gitignore` criado para desfazer o `docs/*` do gitignore global; `.gitattributes` marca os PDFs como binários.
- [x] **T02** Extrair as imagens incorporadas dos PDFs, mapear por página/case e converter para WebP com transparência. 12 WebP gerados (2 retratos, 10 capturas de case). **B8** segue aberto para revisão de `alt`.
- [-] **T03** Definir e hospedar a fonte tipográfica em `assets/fonts/` com `font-display: swap`. **Depende:** B4.
- [~] **T04** Coletar as URLs dos CTAs e links e registrar em `docs/00-inventario-pdfs.md`. LinkedIn registrado; pendem currículo, demo do ShopBot e link externo do WhatsApp Suite (B3).

## Fase 1 — Fundação

- [x] **T05** `css/tokens.css`: primitivas + aliases semânticos + escala tipográfica + espaçamento + breakpoints documentados.
- [x] **T06** `css/base.css`: reset, tipografia, `:focus-visible`, `prefers-reduced-motion`.
- [x] **T07** `css/layout.css`: header, nav, split de duas colunas (768 px+), faixa CTA e rodapé.
- [x] **T08** `css/components.css`: hero, botões/links, card de projeto, tags, galeria, seções de case, timeline.
- [x] **T09** Header e rodapé em HTML estático, idênticos em todas as páginas; `aria-current` na página Sobre e `aria-current="location"` nos cases.
- [x] **T10** `js/main.js` + `js/modules/nav.js`: menu mobile com `aria-expanded` e Escape; conteúdo e links legíveis sem JS.
- [x] **T11** Atualizar `README.md` e `AGENTS.md` com estrutura real, mapa de páginas e decisões.

## Fase 2 — Home

- [x] **T12** `index.html`: header, hero, intro e bloco `01 / SOBRE` com "Mais sobre mim". Nome corrigido, typos revisados e título do hero com as três linhas e o destaque "Product Designer" conforme referência visual confirmada.
- [x] **T13** `index.html`: `02 / PORTFÓLIO` com os 3 cards com fonte aprovada (01, 02 e 04). Cards 03 e 05 fora até B2.
- [x] **T13a** `index.html`: adicionar cards 03 e 05 com título/categoria/descrição fornecidos pelo titular; sem link falso, marcados como "Página do projeto em preparação" até B2 completo.
- [x] **T14** `index.html`: faixa laranja com CTA interno e rodapé escuro com contato/copyright. LinkedIn publicado; demais CTAs externos pendentes exibidos como texto com aviso.
- [x] **T15** Verificar home em 375/768/1280 px: console sem erro, sem rolagem horizontal, teclado e foco visíveis. Ver detalhes em "Verificação executada".

## Fase 3 — Sobre

- [x] **T16** `sobre/index.html`: hero, três parágrafos de carreira e bloco "+7 anos".
- [x] **T17** `sobre/index.html`: timeline 2019–2026, "Meu currículo", "Meu LinkedIn" e "O meu propósito". LinkedIn publicado; currículo segue como texto com aviso.
- [x] **T18** Revisar texto da página Sobre: nome correto e ortografia.

## Fase 4 — Cases

- [x] **T19** Template de case: hero (94/21/17), galeria, faixa laranja, seções `01`–`05`, rodapé.
- [x] **T20** `projetos/follow-up-24h/index.html` com texto integral do `Página Fup.pdf`.
- [x] **T21** `projetos/whatsapp-suite/index.html` com texto integral do `Whats Suite.pdf`.
- [x] **T22** `projetos/shopbot/index.html` com texto integral do `Shopbot-1.pdf`.
- [-] **T23** `projetos/onboarding-ia/index.html` com texto do `Shopbot.pdf`. **Depende:** B6.
- [-] **T24** `projetos/unificando-produtos/` e `projetos/seguro-veicular/`. **Depende:** B2 (conteúdo completo dos cases).
- [x] **T25** Posicionar imagens extraídas nas páginas de case com `width`, `height` e `loading="lazy"`. `alt=""` por enquanto, sujeito a B8.

## Fase 5 — Acabamento

- [~] **T26** `title`, descrição, `og:type`/`og:title`/`og:description`/`og:locale` e favicon próprio prontos em todas as páginas; `canonical` e `og:image` pendentes. **Depende:** B5 para valores com URL absoluta.
- [-] **T27** `sitemap.xml` e `robots.txt` com o domínio definitivo. **Depende:** B5.
- [~] **T28** Auditoria de acessibilidade, performance e links: checklists estruturais, visuais e de teclado executados; LinkedIn verificado; contraste por ferramenta, validação visual com o titular e demais links externos dependem de B3/B8.
- [x] **T29** Revisão final: `git diff --check` limpo, diff revisado e documentação atualizada. Checklist de `AGENTS.md` §11 registrado abaixo.

---

## Verificação executada (25/11/2026)

Método: servidor local `python3 -m http.server 8000 --bind 127.0.0.1`, Chrome headless via CDP para medir 375/768/1280 px, mais checagem estrutural com `HTMLParser`.

- [x] 5 páginas abertas com HTTP 200; CSS, JS e WebP também com HTTP 200.
- [x] Nenhum erro ou aviso no console (`Runtime.exceptionThrown` e `Log.entryAdded`).
- [x] `lang="pt-BR"`, um `<h1>` por página, descrição, skip link e nenhum estilo/script inline.
- [x] Todos os links e fontes internos existem; todas as âncoras (`#conteudo`, `#portfolio`, `#sobre`, `#contato`, `#topo`) resolvem; nenhum `href="#"`.
- [x] LinkedIn publicado com `target="_blank"` e `rel="noopener noreferrer"` no rodapé das 5 páginas e em "Meu LinkedIn" na página Sobre; URL registrada em `docs/00-inventario-pdfs.md`.
- [x] Nenhuma imagem quebrada e nenhuma rolagem horizontal nas 5 páginas em 375/768/1280 px.
- [x] Menu mobile: oculto em 375 px com JS, botão visível, abre com clique, fecha com Escape; em 768/1280 px a navegação fica sempre visível e o botão some.
- [x] Sem JavaScript em 375 px: conteúdo e links continuam visíveis e a navegação aparece sem o botão.
- [x] Tab/Shift+Tab percorrem skip link, logo, botão de menu e links, com `:focus-visible` em todos; skip link recebe foco.
- [x] Texto publicado revisado: nome Matheus Oliveira, "Conecte-se pelo LinkedIn", "Decisões-chave e outcomes" e "follow-ups"/"follow-up" no lugar das abreviações do PDF.
- [x] Hero da home aplicado em três linhas: "Product Designer" em `text/primary` e o restante em `text/muted`, conforme imagem de referência enviada pelo titular; nome permanece Matheus Oliveira.
- [x] Favicon próprio servido como `image/svg+xml` nas 5 páginas; 4 metadados Open Graph presentes sem `og:url`/`og:image` inventados.
- [x] CTAs ainda pendentes não simulam link: `.cta-band__title` e "Meu currículo" sem `href` e fora da ordem de foco; "Meu LinkedIn" é link real com `rel` seguro.
- [x] Menu aberto em 375 px fecha ao cruzar 768 px e continua fechado ao voltar para 375 px.
- [x] Nenhum hex fora de `css/tokens.css`; `node --check` nos dois módulos JS passou; `git diff --check` limpo.
- [ ] Contraste medido por ferramenta automática e validação visual com o titular — não executado; cálculo manual prévio encontrou conformidade nos pares usados (texto `#414141` sobre `#FCFCFC`, preto sobre laranja, branco sobre preto, branco sobre laranja apenas em texto grande). O `#767676` do hero sobre `#FCFCFC` resulta em 4,43:1, acima do mínimo de 3:1 para texto grande.

> O navegador do OpenCode estava desconectado; a verificação visual foi feita com Chrome headless na própria máquina. Não foi possível fazer inspeção visual por imagem neste modelo.

---

## Correções pós-auditoria do Figma (28/11/2026)

Relatório completo em `docs/03-verificacao-figma.md`. Escopo definido pelo titular: achados com fonte no frame + troca do retrato da home.

- [x] **T30** Cargo `Product Designer` acima do nome nas 5 páginas; caixa alta removida e espaçamento ajustado no header.
- [x] **T31** Link “Esse sou eu ↓” reposicionado à direita, após o parágrafo do hero.
- [x] **T32** Retrato da home trocado pela imagem 006 (3024×4032) do frame `Portfólio · Desktop-1`, reamostrada para 768×1024; `width`/`height` atualizados.
- [x] **T33** `--color-action-hover` aplicado ao hover/foco da faixa de CTA (branco sobre `#D83C12` = 4,59:1).
- [x] **T34** Marcador `—` das listas de case trocado para `text/secondary` (9,95:1).
- [x] **T35** Falso positivo de `shopbot-02.webp` corrigido no relatório: o arquivo já vinha da imagem 002 do PDF com `smask`. Nenhuma troca de arquivo foi necessária.
- [ ] **T36** Validação visual final com o titular (posição da imagem na home, `alt` do retrato e gráficos de case) — depende de B8 e da disponibilidade do titular.
- [x] **T37** Manter a tela de sistema ao lado do retrato na home, conforme o frame: imagem 002 do PDF convertida para WebP em `assets/images/home/tela-automacoes.webp`, par `.hero-media` com colunas `2fr/1fr` em 768 px+ e empilhado em 375 px. Disposição mobile depois revisada por T40, por decisão do titular.
- [x] **T38** Auditoria do site publicado: `aria-label` da marca passou a incluir o texto visível “Product Designer” nas 5 páginas, eliminando `label-content-name-mismatch` (WCAG 2.5.3) apontado pelo axe.
- [x] **T39** `tela-automacoes.webp` substituído pelo PNG fornecido pelo titular, convertido para WebP lossless com alpha; cantos arredondados deixaram de aparecer pretos em produção.
- [x] **T40** Comportamento responsivo do par tela + retrato ajustado: `--font-size-hero` passa a 38 px no piso (elimina rolagem horizontal em 320/360 px) e as duas imagens ficam sempre lado a lado em `2fr/1fr`, com gap de 8 px no mobile, 16 px em 768 px+ e bases alinhadas. Ver `03-verificacao-figma.md`, §10.
- [x] **T41** Link "Mais sobre mim ↗" da home transformado em botão-pílula preto com texto branco, conforme imagem do titular e medição do frame: nova classe `.pill-link`, tokens `--button-pill-*`, seta com `aria-hidden="true"` e gap de 8 px. "Esse sou eu ↓" permanece como link de texto. Verificado em 375/768/1280 px: 202 × 53 px no navegador (referência ~204 × 52 px no frame), sem rolagem horizontal, foco por teclado com contorno laranja de 3 px e contraste 21:1 entre texto branco e fundo preto.
- [x] **T42** "Ver projeto ↗" alinhado à direita dos cards de projeto, abaixo da descrição, conforme solicitação do titular em 28/11/2026. `.project-card__link` recebeu `justify-self: end` e `text-align: right`; a mesma regra cobre o aviso "Página do projeto em preparação" dos cards 03 e 05. Verificado em 375/768/1280 px via CDP: os 5 links ficam a 32 px da borda direita do card (mesmo padding do card), abaixo da descrição, sem rolagem horizontal e sem erro no console.
- [x] **T43** Borda branca aplicada aos links "Ver projeto ↗" em 28/11/2026: `1px solid var(--color-text-inverse)`, padding `var(--space-2) var(--space-4)` (8/16 px) e `var(--radius-pill)`. O aviso do card 03 continua sem borda porque não é link; o link externo do card 05 também recebe borda. Verificado via CDP em 375/768/1280 px: borda `rgb(255, 255, 255)` nos links reais, altura 44 px, alinhamento e posição mantidos, sem rolagem horizontal e sem erro no console.
- [x] **T44** Card 05 ("Democratizando o acesso a seguro veicular") passou a ter "Ver projeto ↗" real para o artigo do Medium informado pelo titular em 28/11/2026, com `target="_blank"` e `rel="noopener noreferrer"`. URL registrada em `docs/00-inventario-pdfs.md`; conteúdo do artigo conferido via webfetch (título e autor conferem). `curl` recebeu 403 por bloqueio de bot do Medium, sem indicar URL inválida. Verificado via CDP em 375/768/1280 px: `href` exato, `target="_blank"`, `rel="noopener noreferrer"`, borda branca e altura 44 px no link do card 05; apenas o card 03 segue como texto sem link. Sem rolagem horizontal e sem erro no console.
- [x] **T45** Separador visual de 8 px entre "Ver projeto" e a seta nos links dos cards, em 28/11/2026: texto e seta passaram a ser spans irmãos e `.project-card__link` recebeu `gap: var(--space-2)`, o mesmo token usado no botão-pílula da home. Verificado via CDP em 375/768/1280 px: distância de 8 px entre o fim do texto e o início da seta nos quatro links reais, alinhamento, borda e altura 44 px mantidos; sem rolagem horizontal e sem erro no console. A seta continua `aria-hidden="true"`, então o nome acessível segue "Ver projeto".
- [x] **T46** Espaço abaixo de "Cases de trabalho" reduzido em 16 px (`--space-4`) em 28/11/2026, sem alterar o espaço entre o rótulo "02 / Portfólio" e o título. Nova classe `.section-heading--portfolio` aplicada ao `<h2>` com margem inferior negativa calculada do token. Verificado via CDP em 375/768/1280 px: distância título→lista passou de 64/64/102 px para 48/48/86 px; rótulo→título permaneceu 88/88/126 px, sem rolagem horizontal e sem erro no console.
- [x] **T47** Espaçamento entre rótulo e título padronizado em 24 px em todos os pares `.section-label` + `<h2>` do site, conforme solicitação do titular em 28/11/2026. O portfólio passou a envolver rótulo e título no mesmo `<div>` usado em Sobre e nos cases, eliminando o gap extra da grade; a redução de 16 px abaixo de "Cases de trabalho" (T46) foi mantida. Verificado via CDP em 375/768/1280 px nas 5 páginas: os 19 pares mediram 24 px, sem rolagem horizontal e sem erro no console.
