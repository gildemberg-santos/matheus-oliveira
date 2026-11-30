# 03 — Verificação de coerência com o Figma

**Data:** 28/11/2026
**Link verificado:** `https://www.figma.com/design/w9J31MpcaZH9GFOHU1k1jF/Portfolio?node-id=4004-32`
**Escopo:** auditoria somente leitura. Nenhum arquivo de site foi modificado para produzir este relatório.

> Este documento registra o que foi comprovado, o que ficou inconclusivo e o que depende de decisão do titular. A seção 7 registra as correções aplicadas em 28/11/2026 após a escolha do titular; as seções 2 a 6 descrevem o estado original da auditoria.

---

## 1. Identificação do frame

O `node-id=4004-32` corresponde ao **frame de design system — cores**, não à home nem às páginas de case.

Evidências:

- `https://www.figma.com/api/oembed?url=...` devolveu miniatura `640 × 1086` do nó.
- A proporção bate com `system deginer/Design system · Cores.pdf` (`1120 × 1900`): 0,589 em ambos.
- Leitura visual da miniatura: cabeçalho `PORTFÓLIO / DESIGN SYSTEM`, título `Cores com propósito.`, seções `01 / PALETA PRIMITIVA`, `02 / APLICAÇÃO SEMÂNTICA`, `03 / CORES EM CONTEXTO` e o breadcrumb `ESTRUTURA / Primitivas → Cores semânticas → Elementos do portfólio`.

Como o link aponta para o frame de cores, a verificação direta foi feita nos tokens. As páginas foram comparadas com os demais PDFs, que são exportações de frames do mesmo arquivo Figma.

---

## 2. Tokens de cor — coerentes

### 2.1 Primitivas (9/9)

| Token do frame | Valor no Figma | `css/tokens.css` |
| -------------- | -------------- | ---------------- |
| `neutral/000`  | `#FFFFFF`      | `#ffffff`        |
| `neutral/050`  | `#FCFCFC`      | `#fcfcfc`        |
| `neutral/200`  | `#E6E6E6`      | `#e6e6e6`        |
| `neutral/400`  | `#B8B8B8`      | `#b8b8b8`        |
| `neutral/500`  | `#767676`      | `#767676`        |
| `neutral/700`  | `#414141`      | `#414141`        |
| `neutral/950`  | `#000000`      | `#000000`        |
| `orange/500`   | `#FE3702`      | `#fe3702`        |
| `orange/600`   | `#D83C12`      | `#d83c12`        |

### 2.2 Aplicação semântica (11/11)

| Token                    | Referência no Figma | Implementado         |
| ------------------------ | ------------------- | -------------------- |
| `background/page`        | `neutral/050`       | `var(--neutral-050)` |
| `background/inverse`     | `neutral/950`       | `var(--neutral-950)` |
| `surface/default`        | `neutral/000`       | `var(--neutral-000)` |
| `text/primary`           | `neutral/950`       | `var(--neutral-950)` |
| `text/secondary`         | `neutral/700`       | `var(--neutral-700)` |
| `text/muted`             | `neutral/500`       | `var(--neutral-500)` |
| `text/inverse`           | `neutral/000`       | `var(--neutral-000)` |
| `text/on-dark-secondary` | `neutral/400`       | `var(--neutral-400)` |
| `border/subtle`          | `neutral/200`       | `var(--neutral-200)` |
| `action/primary`         | `orange/500`        | `var(--orange-500)`  |
| `action/hover`           | `orange/600`        | `var(--orange-600)`  |

Aplicação observada: fundo `#FCFCFC` no `body`, faixa de CTA em `#FE3702`, rodapé em `#000000` com texto secundário `#B8B8B8`, hero em `#767676` com destaque em `#000000`. Nenhum hexadecimal aparece fora de `css/tokens.css`.

### 2.3 Ressalvas

- `--color-action-hover` estava declarado, mas não era usado em nenhuma regra — o estado de destaque do frame ainda não tinha implementação (corrigido na §7).
- `--color-focus` e `--color-focus-inverse` são aliases extras, derivados de `orange/500` e `neutral/000`. Não constam no frame; servem apenas ao indicador de foco.
- Contraste calculado: `#767676` sobre `#FCFCFC` = **4,43:1**. Passa em texto grande (hero), mas fica abaixo de 4,5:1 se aplicado a texto normal. O único uso em tamanho normal era o marcador `—` das listas de `.case-section__body` (corrigido na §7).
- Os exemplos da seção `03 / CORES EM CONTEXTO` do frame são documentação do design system; não há página correspondente no site, e isso não foi tratado como divergência.

---

## 3. Imagens — 12 de 12 idênticas ao Figma

Método: extração das imagens incorporadas aos 7 PDFs com `pdfimages -png`, composição da máscara de transparência (`smask`) quando presente, normalização para `200 × 200` e comparação por RMSE com cada WebP de `assets/images/`. Valores abaixo de `0,01` indicam a mesma imagem com recompressão/reamostragem.

| Asset                                | Origem                                                                     | RMSE          |
| ------------------------------------ | -------------------------------------------------------------------------- | ------------- |
| `portrait/matheus-apresentacao.webp` | `Portfólio · Desktop-1`, imagem 006 (3024×4032), reamostrada para 768×1024 | 0,0077        |
| `portrait/matheus-sobre.webp`        | `Portfólio · Desktop`, imagem 000 (800×800)                                | 0,0061        |
| `cases/follow-up-01..04.webp`        | `Página Fup`, imagens 000/002/004/006                                      | 0,0029–0,0035 |
| `cases/whatsapp-suite-01..04.webp`   | `Whats Suite`, imagens 000/002/004/006                                     | 0,0040–0,0060 |
| `cases/shopbot-01.webp`              | `Shopbot-1`, imagem 000                                                    | 0,0043        |
| `cases/shopbot-02.webp`              | `Shopbot-1`, imagem 002 + máscara 003 (753×544)                            | 0,0064        |

### 3.1 Correção de falso positivo

A versão inicial deste relatório afirmou que `shopbot-02.webp` não tinha correspondência no Figma (melhor RMSE `0,3514`). **Estava errado.** A comparação usou a imagem 002 do PDF sem aplicar a `smask` (máscara de opacidade, média `0,708`). Recompondo a transparência, o WebP existente e a imagem do PDF diferem por `0,0057` — apenas recompressão. O arquivo já era o do Figma; nenhuma substituição foi necessária.

A imagem 006 do frame da home também tem `smask`, mas ela é totalmente opaca (média `1`), então não alterou a composição.

### 3.2 Decisão aplicada

`matheus-apresentacao.webp` era a imagem 000 (604×720), identificada visualmente como um veículo escuro, embora o `alt` dissesse “Imagem de apresentação de Matheus Oliveira”. O titular confirmou o uso da imagem 006 (3024×4032) como retrato. Ela foi reamostrada para 768×1024 e substituída na home; a diferença residual de `0,0077` é da reamostragem e da compressão WebP. O `alt` segue genérico por causa do bloqueio B8 (revisão pelo titular).

---

## 4. Páginas versus frames exportados

Comparação do topo da home (até 1500 px) entre o PDF `Portfólio · Desktop-1.pdf` e a home servida localmente a 1440 px.

**Coerente:** texto do hero, tratamento em três linhas com “Product Designer” em preto e o restante em cinza, parágrafo introdutório, fundo claro e cores do header/nav.

| Ponto                         | Frame exportado                                 | Site                                               | Situação                                                                             |
| ----------------------------- | ----------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Nome no hero                  | “Matheus Almeida”                               | “Matheus Oliveira”                                 | Correção decidida pelo titular (`AGENTS.md`)                                         |
| Cargo no header               | “Product Designer” acima do nome                | “PRODUCT DESIGNER” abaixo do nome, em caixa alta   | Corrigido na §7                                                                      |
| “Esse sou eu ↓”               | à direita, após o parágrafo (x ≈ 1291 no frame) | à esquerda, abaixo da imagem                       | Corrigido na §7                                                                      |
| Imagem do topo                | foto de pessoa à direita                        | imagem 604×720 à esquerda (ver §3.2)               | Arquivo trocado na §7; posição à direita não foi alterada                            |
| Tela de automações de disparo | imagem 002 (920×544) à esquerda do retrato      | era inexistente no site                            | Adicionada na §8; o texto da interface está na imagem, não na camada de texto do PDF |
| `01 / SOBRE`                  | presente no frame                               | começa abaixo da área comparada (y ≈ 1346 no site) | Não foi possível confirmar visualmente no recorte; existe no HTML                    |

Na auditoria original, nenhum ponto tinha sido alterado. Na correção de §7, cargo e link foram ajustados conforme o frame; a posição da imagem e o bloco de automações permanecem como estavam por não haver decisão suficiente.

---

## 5. Método e limitações

- A aba do Figma já estava aberta no navegador integrado; a conta é anônima (`canView: true`, `canEdit: false`), então não foi possível usar Dev Mode/inspecionar nós.
- O modelo desta sessão não aceita imagem como entrada. A leitura visual foi feita por subagentes com modelos de visão e pelo endpoint público de oEmbed do Figma.
- O suporte a leitor de tela do canvas do Figma está desativado, então a árvore de acessibilidade da aba não expõe os nós do desenho.
- A API interna do Figma forneceu apenas metadados do arquivo; não houve acesso ao grafo de nós do documento.
- O servidor local usado para o screenshot (`python3 -m http.server 8000 --bind 127.0.0.1`) foi encerrado.
- `git status --short` permaneceu limpo durante toda a auditoria; as alterações posteriores estão listadas na §7.
- A comparação por RMSE exige aplicar a `smask` de cada imagem antes de medir; sem isso, imagens com transparência geram falsos positivos (ver §3.1).

---

## 6. Conclusão

- **Coerente:** todos os tokens de cor do frame `4004-32` e a aplicação semântica no CSS; as 12 imagens do site vêm dos frames exportados.
- **Corrigido:** cargo no header, posição de “Esse sou eu ↓”, retrato da home, uso de `action/hover` e contraste do marcador de lista (§7).
- **Ainda pendente:** posição da imagem do topo, validação visual final com o titular, `alt` das imagens (B8), fonte definitiva (B4) e domínio (B5).

---

## 7. Correções aplicadas (28/11/2026)

Escopo escolhido pelo titular: implementar os achados com fonte no Figma e trocar o retrato da home pela imagem 006 (3024×4032).

| Achado                | Arquivo                                                          | Mudança                                                                                                    |
| --------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Cargo no header       | `index.html`, `sobre/index.html` e 3 cases                       | `Product Designer` passou a vir antes do nome; `text-transform: uppercase` removido em `.brand__role`      |
| Cargo no header       | `css/layout.css`                                                 | `margin-top` do cargo trocado por `margin-bottom` para preservar o espaçamento                             |
| “Esse sou eu ↓”       | `index.html`, `css/components.css`                               | Link movido para depois do parágrafo e alinhado à direita via `.hero > .hero__link { justify-self: end; }` |
| Retrato da home       | `assets/images/portrait/matheus-apresentacao.webp`, `index.html` | Imagem 006 do frame reamostrada para 768×1024; `width`/`height` atualizados                                |
| `action/hover`        | `css/layout.css`                                                 | Faixa de CTA usa `--color-action-hover` em `:hover` e `:focus-within`; branco sobre `#D83C12` = 4,59:1     |
| Contraste do marcador | `css/components.css`                                             | `—` das listas de case trocado de `text/muted` (4,43:1) para `text/secondary` (9,95:1)                     |
| `shopbot-02.webp`     | nenhum                                                           | Nenhuma troca: arquivo já era o do Figma (falso positivo corrigido na §3.1)                                |

Não foram alterados nesta rodada: posição da imagem na home, nome do hero, fonte, URLs pendentes e `alt` do retrato. A tela do sistema foi acrescentada na §8, por pedido posterior do titular.

---

## 8. Tela do sistema ao lado do retrato (28/11/2026)

Pedido do titular: manter na home a tela de sistema que aparece ao lado da foto de perfil no Figma.

**Evidência do frame:** `pdftohtml -xml` mostra a imagem 002 do `Portfólio · Desktop-1.pdf` em `x=16, y=784, 920×544 pt`, com o retrato à direita; a comparação por pixels entre essa área renderizada e a imagem extraída deu RMSE `0,024` (centro: `0,015`). Ou seja, é conteúdo visível do frame, não uma camada oculta. A máscara dessa imagem é totalmente opaca.

**Mudança:**

| Arquivo                                   | Mudança                                                                                                                                                                                                                                                                       |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `assets/images/home/tela-automacoes.webp` | Nova imagem WebP 920×544 gerada da imagem 002 do PDF; RMSE `0,0044` contra a origem                                                                                                                                                                                           |
| `index.html`                              | `.hero-media` com a tela à esquerda e o retrato à direita, após o link “Esse sou eu ↓”                                                                                                                                                                                        |
| `css/components.css`                      | Grid de duas colunas em 768 px+ (`2fr / 1fr`, compatível com 920:472 do frame) e empilhamento em 375 px; gap de `--space-4` (16 px, igual ao frame). **Posteriormente alterado na §10:** as imagens passaram a ficar lado a lado em todas as larguras, por decisão do titular |

O texto da interface está dentro da imagem; não foi transcrito como HTML para não duplicar conteúdo nem inventar rótulos. O `alt` descreve a tela de forma genérica e segue sujeito à revisão B8.

**Ajuste de transparência (28/11/2026):** o titular forneceu `Reel de projetos.png` (920×544) com cantos arredondados e alpha; a versão anterior do WebP, gerada só da imagem do PDF, tinha os cantos em `rgb(2..3)` e aparecia escura em produção. O PNG foi convertido para WebP **lossless** com canal alpha preservado (`35 KB`, RMSE `0` contra o PNG composto sobre branco). Os cantos agora têm `alpha=0` e o antialiasing é branco, compatível com o fundo `#ffffff` da home. O PNG de origem não foi versionado para evitar duplicar a mesma imagem no repositório.

---

## 9. Auditoria do site publicado (28/11/2026)

Verificação de `https://matheus-oliveira.onrender.com/index.html` e das 5 páginas: HTML/CSS/JS publicados idênticos ao commit local; 200 em todas as páginas e assets; console e rede sem erros; imagens carregadas; links internos e âncoras válidos; 375/768/1280 px sem rolagem horizontal; Lighthouse 100 em Accessibility, SEO e Best Practices.

**Irregularidade corrigida:** o link da marca tinha `aria-label="Matheus Oliveira — página inicial"`, que não continha o texto visível “Product Designer” — axe `label-content-name-mismatch` (WCAG 2.5.3, impacto _serious_) nas 5 páginas. O `aria-label` passou a ser `"Product Designer Matheus Oliveira — página inicial"`. Após a mudança, o nome acessível contém o texto visível e o Lighthouse não reporta mais a falha.

**Pendências sem mudança:** `og:image` e `canonical` (dependem do domínio definitivo, B5), `alt` do retrato (B8) e validação visual final com o titular (T36).

---

## 10. Comportamento responsivo das duas imagens da home (28/11/2026)

Pedido do titular: verificar tela de automações e retrato em diferentes resoluções e escolher a melhor forma de usá-los. Nenhum arquivo de imagem foi alterado nesta rodada; a mudança é apenas de CSS. Após a medição, o titular decidiu que as duas imagens devem permanecer **sempre uma ao lado da outra**, inclusive no celular; a opção de empilhá-las no mobile foi descartada.

### 10.1 Problema medido

Com o CSS anterior, o título do hero tinha piso de `3rem` (48 px). A palavra “possibilidades.” impunha `min-content` de ≈352 px ao grid, fazendo o `.hero` e o `.hero-media` ultrapassarem a margem da página:

| Largura | `scrollWidth` antes | `clientWidth` | Situação                                           |
| ------: | ------------------: | ------------: | -------------------------------------------------- |
|  320 px |              372 px |        320 px | rolagem horizontal; tela 352×208 e retrato 352×470 |
|  360 px |              372 px |        360 px | rolagem horizontal                                 |
|  375 px |              375 px |        375 px | sem rolagem, mas retrato com 470 px de altura      |
|  768 px |              768 px |        768 px | sem rolagem; tela 467×276 e retrato 234×312        |
| 1280 px |             1280 px |       1280 px | sem rolagem; tela 786×465 e retrato 393×524        |

O problema vinha do título, não das imagens: elas apenas herdavam a largura do grid.

### 10.2 Decisão aplicada

| Arquivo              | Mudança                                                                                                                                                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `css/tokens.css`     | `--font-size-hero` passou de `clamp(3rem, 6.5vw, 5.875rem)` para `clamp(2.375rem, 6.5vw, 5.875rem)` (38 px no piso; 94 px em 1440 px). O texto continua quebrando só em espaços — sem `overflow-wrap` que corte palavras.                              |
| `css/components.css` | `.hero-media` usa `grid-template-columns: minmax(0, 2fr) minmax(0, 1fr)` e `align-items:end` em **todas** as larguras; `.hero-media .portrait` tem `width:100%`. O gap é `--space-2` (8 px) abaixo de 768 px e `--space-4` (16 px) a partir de 768 px. |

A geometria do frame exportado ajuda a escolher o alinhamento: o retrato aparece em `x≈703, y≈469, 743×991` e a tela em `x≈16, y≈784, 920×544` (coordenadas do PDF divididas por 1,5). Ou seja, o retrato é mais alto e começa acima da tela. `align-items:end` reproduz essa relação relativa sem sobrepor o texto do hero; a coluna `2fr/1fr` definida em T37 foi mantida para preservar a legibilidade da interface dentro da captura.

### 10.3 Resultado verificado

| Largura |    Tela | Retrato | Lado a lado | `scrollWidth` = `clientWidth` |
| ------: | ------: | ------: | :---------: | :---------------------------: |
|  320 px | 181×107 |  91×121 |     sim     |              sim              |
|  360 px | 208×123 | 104×139 |     sim     |              sim              |
|  375 px | 218×129 | 109×145 |     sim     |              sim              |
|  414 px | 244×144 | 122×163 |     sim     |              sim              |
|  768 px | 467×276 | 234×312 |     sim     |              sim              |
| 1280 px | 786×465 | 393×524 |     sim     |              sim              |

Em todas as larguras as imagens ficam lado a lado e com as bases alinhadas. No mobile a tela recebe a maior parte da largura (181 px em 320 px e 218 px em 375 px) para preservar ao máximo a legibilidade da interface; o retrato fica proporcionalmente menor, sem crop do rosto e sem sair da margem. O gap é 8 px no mobile e 16 px a partir de 768 px. As 5 páginas foram medidas em 320/360/375/768/1280 px e nenhuma apresenta rolagem horizontal. HTML, imagens e links não foram alterados.

---

## 11. Espaçamento do cabeçalho dos cases (29/11/2026)

Pedido do titular: revisar o espaço entre "Voltar", título, subtítulo e tags e replicar a decisão em todas as páginas de projeto. Os 3 cases existentes (`follow-up-24h`, `whatsapp-suite` e `shopbot`) compartilham `.case-hero__inner`, então a correção foi feita uma vez no CSS e medida nas 3 páginas. Os cards 03 e 05 da home continuam sem página própria (B2) e o case de onboarding segue aguardando B6; não foram criadas páginas novas.

### 11.1 Referência nos frames

`pdftotext -bbox-layout` nos 3 PDFs de case devolve as mesmas posições para os quatro itens: link "Voltar" em `y≈32–55`, título em `y≈145–385`, subtítulo em `y≈407–439` e tags em `y≈507–533`. Como as caixas dos glifos Type 3 são infladas, a medição definitiva foi feita contando pixels escuros na renderização a 72 dpi:

| Item                          | Faixa de tinta no frame 1440 |
| ----------------------------- | ---------------------------- |
| "Voltar para página anterior" | 38–48 px                     |
| Título (2 linhas)             | 179–267 e 273–365 px         |
| Subtítulo                     | 414–433 px                   |
| Pílulas das tags              | 494–547 px                   |

Intervalos entre faixas: **131 px** ("Voltar"→título), **49 px** (título→subtítulo) e **61 px** (subtítulo→tags). A implementação anterior deixava 142/115/74 px, com o maior intervalo no lugar errado.

### 11.2 Decisão aplicada

`css/tokens.css` passa a ter três tokens de espaçamento, usados por `.case-hero__inner` em `css/components.css`:

| Token / regra              | Valor                                          | Elemento                                         |
| -------------------------- | ---------------------------------------------- | ------------------------------------------------ |
| `--space-2`                | 8 px                                           | `padding-top` do `.case-hero`                    |
| `--space-2`                | 8 px                                           | `margin-top` de `.case-hero__inner > .case-back` |
| `--case-hero-back-gap`     | `clamp(var(--space-3), 2vw, var(--space-5))`   | `.case-back` (margin-bottom)                     |
| `--case-hero-title-gap`    | `clamp(var(--space-5), 3.4vw, var(--space-7))` | `.case-hero__title`                              |
| `--case-hero-subtitle-gap` | `clamp(var(--space-5), 3.9vw, var(--space-8))` | `.case-hero__subtitle`                           |

A primeira versão reproduzia a relação do frame ("Voltar" bem afastado, título próximo do subtítulo e tags um pouco abaixo). Em dois pedidos do titular no mesmo dia, os intervalos que envolvem "Voltar" foram reduzidos: o header passou a ficar a 16 px do link em todas as larguras e o link a 12–24 px do título, conforme a largura. Título→subtítulo e subtítulo→tags permanecem como na medição do frame. O `margin-top` do link foi escopado ao cabeçalho para não alterar o "VOLTAR ↑" do fim do case. Nenhum HTML, imagem ou link foi alterado nesta rodada; os valores visíveis ficaram concentrados em `css/tokens.css`.

### 11.3 Resultado verificado

Gaps entre caixas dos elementos, idênticos nos 3 cases, no estado final após as duas reduções pedidas pelo titular:

| Largura | Header→"Voltar" | "Voltar"→título | Título→subtítulo | Subtítulo→tags | Rolagem horizontal |
| ------: | --------------: | --------------: | ---------------: | -------------: | :----------------: |
|  320 px |           16 px |           12 px |            24 px |          24 px |        não         |
|  375 px |           16 px |           12 px |            24 px |          24 px |        não         |
|  768 px |           16 px |        15,36 px |         26,11 px |       29,94 px |        não         |
| 1280 px |           16 px |           24 px |         43,52 px |       49,91 px |        não         |
| 1440 px |           16 px |           24 px |            48 px |       56,16 px |        não         |

Evolução dos dois intervalos em 375/768/1280/1440 px:

| Etapa                   | Header→"Voltar"          | "Voltar"→título          |
| ----------------------- | ------------------------ | ------------------------ |
| Primeira versão (frame) | 112/112/150,39/163,19 px | 32/55,28/92,16/103,67 px |
| Primeira redução        | 48 px em todas           | 24/34,55/57,59/64 px     |
| Estado final            | 16 px em todas           | 12/15,36/24/24 px        |

Captura de tela do case Follow-up a 1440 px, no estado final: faixas de tinta em 26–59 (header), 124–139 ("Voltar"), 190–282 e 287–380 (título), 429–449 e 461–476 (subtítulo) e 541–585 (tags). Intervalos resultantes: **65 px** do fim do header ao "Voltar" e **51 px** do "Voltar" ao título, contra 212 px e 131 px na primeira versão. Título→subtítulo segue em 49 px e subtítulo→tags em 65 px, próximos dos 49/61 px do frame. O subtítulo ainda quebra em duas linhas na largura desktop porque `max-width: 56ch` é menor que a largura do texto no frame; isso não foi mudado para manter o escopo restrito ao espaçamento.

Console das 5 páginas sem erros ou avisos ao carregar. A medição usou o servidor local já em execução na máquina; nenhuma porta ou processo foi alterado.

---

## 12. Cor do título dos cases (29/11/2026)

Pedido do titular: deixar o título das páginas de projeto com cor mais próxima de `#767676` e verificar qual cor do design system atende.

### 12.1 Correspondência no design system

`pdftotext -layout "system deginer/Design system · Cores.pdf"` registra na paleta primitiva `neutral/500 #767676` e, na aplicação semântica, `text/muted → neutral/500`. Ou seja, **não é uma aproximação**: o valor pedido existe exatamente no sistema e já tem alias semântico em `css/tokens.css` (`--color-text-muted`). As demais neutral são mais claras (`neutral/400 #B8B8B8`) ou mais escuras (`neutral/700 #414141`).

### 12.2 Aplicação

`css/components.css`, regra `.case-hero__title`: `color: var(--color-text-muted)`. Nenhum hex foi introduzido; os `<h2>` das seções (`01 / Problema` etc.) permanecem em `text/primary`, herdado do `body`.

### 12.3 Verificação

Estilo computado nos 3 cases em 375 e 1440 px: `<h1>` com `rgb(118, 118, 118)` e `<h2>` com `rgb(0, 0, 0)`, sobre `rgb(252, 252, 252)` de fundo. Contraste `#767676` × `#FCFCFC` = **4,43:1**. O título mede 38 px com peso 600 no mobile e 93,6 px com peso 600 em 1440 px (peso reduzido em 29/11/2026, ver §16), portanto continua sendo texto grande na acepção WCAG (≥ 24 px, mesmo sem contar como negrito); o mínimo aplicável é 3:1 e a medida passa. Para texto normal, o mesmo par ficaria abaixo de 4,5:1 — por isso o uso foi limitado ao `<h1>`.

---

## 13. Pílulas dos metadados dos cases (29/11/2026)

Pedido do titular: os textos "Duração: ..." e "Metodologia: ..." dentro dos cases devem ter borda preta e cantos arredondados, igual aos links e tags.

`.case-section__meta` passou a usar `display: inline-flex`, `align-items: center`, `min-height: var(--target-min)`, `padding: var(--space-2) var(--space-4)`, `border: var(--border-width) solid var(--color-text-primary)`, `border-radius: var(--radius-pill)` e `color: var(--color-text-primary)`. São os mesmos tokens de `.tag` e `.project-card__link`, com texto preto em vez de branco por estar sobre fundo claro. Caixa alta, tamanho `--font-size-nav` e a distância de 24 px após o `<h2>` foram preservados. Nenhum HTML, token ou link foi alterado.

Verificação: 9 metadados (3 por case) medidos em 320/375/768/1280/1440 px com borda `1px solid rgb(0, 0, 0)`, raio `999px`, padding `8px 16px`, altura `44,34 px` e texto `rgb(0, 0, 0)`; nenhuma página apresentou rolagem horizontal e o console seguiu limpo.

---

## 14. Pílula do link final "VOLTAR ↑" (29/11/2026)

Pedido do titular: o "VOLTAR ↑" do fim de cada case deve ter o mesmo padrão de borda preta e cantos arredondados dos metadados e das tags.

Foi criada a classe `.case-back--pill` em `css/components.css`, aplicada ao `<a>` final dos 3 HTMLs, com `padding: var(--space-2) var(--space-4)`, `border: var(--border-width) solid var(--color-text-primary)`, `border-radius: var(--radius-pill)` e `color: var(--color-text-primary)`. O `margin-top: var(--space-7)` do `.case-back` foi mantido e o link "← Voltar para página anterior" do topo segue sem borda (o `margin-top: var(--space-2)` e o `margin-bottom: var(--case-hero-back-gap)` são escopados a `.case-hero__inner > .case-back`).

Verificação nos 3 cases em 375 px: link final com borda `1px solid rgb(0, 0, 0)`, raio `999px`, padding `8px 16px`, altura `44 px` e texto `rgb(0, 0, 0)`; link do topo com borda `0px none` e raio `0px`. Sem rolagem horizontal e console limpo.

---

## 15. Peso dos títulos das seções dos cases (29/11/2026)

Pedido do titular: títulos como "Resgatar leads que não retornaram o contato", "Criar uma solução simples para uma expectativa alta", "Ponta a ponta de forma muito ágil", "Decisões-chave e outcomes" e "100% de ativação. Reativação de contatos." não devem ter negrito tão forte — podem ficar no médio.

`.case-section__title` passou de `font-weight: var(--font-weight-bold)` (700) para `var(--font-weight-medium)` (600). O valor 600 já existe em `css/tokens.css` como "medium"; nenhum token novo foi criado. Os `<h2>` seguem em `text/primary`. Na sequência, o titular estendeu a decisão a todos os títulos do portfólio (§16), incluindo o `<h1>` dos cases.

Verificação inicial: os 15 títulos de seção (5 por case) foram medidos em 375 e 1440 px nos 3 cases e todos retornaram peso computado `600`. Nenhuma página apresentou rolagem horizontal e o console seguiu limpo.

---

## 16. Peso médio em todos os títulos do portfólio (29/11/2026)

Pedido do titular: não só os títulos das seções dos cases, mas **todos os títulos do portfólio** devem usar o negrito médio; as demais partes que não são título seguem em negrito.

Foram alteradas as regras que ainda usavam `var(--font-weight-bold)` em título:

| Arquivo              | Seletor                                                 | Antes | Depois |
| -------------------- | ------------------------------------------------------- | ----: | -----: |
| `css/components.css` | `.hero__title`, `.section-heading`, `.case-hero__title` |   700 |    600 |
| `css/components.css` | `.project-card__title`                                  |   700 |    600 |
| `css/components.css` | `.case-section__body h3`                                |   700 |    600 |
| `css/layout.css`     | `.cta-band__title`                                      |   700 |    600 |
| `css/layout.css`     | `.site-footer__title`                                   |   700 |    600 |

`.case-section__title` e `.timeline__role` já usavam 600. Permaneceram em 700 o logo (`.brand`) e o link grande das faixas CTA (`.cta-band__link`), por não serem títulos. Nenhum token novo, HTML, cor, tamanho ou altura foi alterado.

Verificação em 375 e 1440 px nas 5 páginas: todos os 49 títulos (`h1`–`h6`) retornaram peso computado `600` (home 8, Sobre 3, Follow-up 12, WhatsApp Suite 13, Shopbot 13). Os títulos do rodapé retornaram `600`; o logo retornou `700` e o link da faixa CTA da home e do Follow-up retornou `700`. Nenhuma página apresentou rolagem horizontal e o console seguiu limpo.

---

## 17. Rodapé e faixa laranja (29/11/2026)

Pedido do titular: "Vamos criar juntos?" em preto dentro da faixa laranja; "Conecte-se." branco e "pelo LinkedIn" como link laranja. Em mensagem seguinte, ele confirmou a lista completa de textos que compõem o rodapé.

### 17.1 Referência

No frame 1440 do `Portfólio · Desktop-1.pdf`, a faixa laranja fica em `y≈5324–5495` (172 px de altura, `--band-space`) e contém "Vamos criar juntos?" em preto. O rodapé preto começa em `y≈5496` com "Conecte-se." em branco (`x≈48`, `y≈5547–5656`) e "pelo LinkedIn" em laranja (`x≈48`, `y≈5634–5743`). A paleta confirma `orange/500 #FE3702`, igual a `--color-action-primary`.

### 17.2 Alterações

- `css/layout.css`: `.cta-band__title` e `.cta-band__link` passaram de `text/inverse` para `text/primary`.
- `css/layout.css`: `.site-footer__title span` (cinza) foi substituído por `.site-footer__link` com `display: block` e `color: var(--color-action-primary)`; o `<h1>/<p>` de "Conecte-se." permanece branco por herança de `.site-footer`.
- HTML das 5 páginas: removida a duplicata de "Vamos criar juntos?" dentro do rodapé — o texto agora aparece uma única vez, na faixa laranja. "Conecte-se pelo LinkedIn" foi separado em "Conecte-se." + link "pelo LinkedIn" apontando para a URL confirmada do LinkedIn, com `target="_blank"` e `rel="noopener noreferrer"`.
- "Fale comigo pelo LinkedIn", os dados de localização/disponibilidade, o copyright e "Voltar ao topo ↑" não mudaram. O copyright continua "Matheus Oliveira", conforme a regra de nome de `AGENTS.md`; o "Matheus Almeida" do PDF é erro de transcrição conhecido e não foi reproduzido.

### 17.3 Verificação

Estilo computado nas 5 páginas em 375 e 1440 px: faixa `rgb(254,55,2)`, texto da faixa `rgb(0,0,0)`, "Conecte-se." `rgb(255,255,255)` e link "pelo LinkedIn" `rgb(254,55,2)` com `display:block` e atributos `href`, `rel="noopener noreferrer"`, `target="_blank"` corretos. Contraste: preto sobre `orange/500` = **5,76:1** (normal) e sobre `orange/600` no hover = **4,57:1**; laranja sobre preto = **5,76:1**. Sem rolagem horizontal nas larguras testadas e console limpo.

### 17.4 Ordem da coluna direita (29/11/2026)

Pedido do titular: a coluna direita deve seguir CONTATO → "Fale comigo pelo LinkedIn" → "Santa Bárbara D'Oeste - SP" → disponibilidade, e "Fale comigo pelo LinkedIn" não deve mais ser link.

O rótulo `.site-footer__label` foi movido da coluna esquerda para o topo da direita nas 5 páginas. O `<a class="site-footer__contact">` virou `<p class="site-footer__contact">` sem o `↗`; no CSS, a regra ficou apenas com `font-size: var(--font-size-lead)` e `line-height: var(--line-height-heading)`. Restaram 2 links no rodapé: "pelo LinkedIn" e "Voltar ao topo ↑".

Verificado via DOM nas 5 páginas em 375 e 1440 px: os três filhos da coluna direita aparecem na ordem pedida, o contato é `<p>` sem link ancestral e sem seta, e não há rolagem horizontal. Console limpo.

### 17.5 "pelo" branco e link só em "LinkedIn ↗" (29/11/2026)

Pedido do titular: "pelo" deve ficar branco e sem link; "LinkedIn" continua laranja e link, com a setinha usual dos links à direita.

Cada página passou a ter `<span class="site-footer__line">pelo <a class="site-footer__link" ...>LinkedIn <span aria-hidden="true">↗</span></a></span>`. A nova `.site-footer__line` mantém a quebra de linha (`display:block`) depois de "Conecte-se."; `.site-footer__link` perdeu o `display:block` para que "pelo" e o link compartilhem a mesma linha. A seta é decorativa (`aria-hidden="true"`), igual à dos outros links do site.

Verificação nas 5 páginas em 375 e 1440 px: "pelo" com cor `rgb(255,255,255)` e nenhum ancestral `<a>`; "LinkedIn ↗" com cor `rgb(254,55,2)`, `href` da URL confirmada, `rel="noopener noreferrer"`, `target="_blank"` e o mesmo topo de "pelo" (mesma linha). O rodapé segue com 2 links e nenhuma página apresentou rolagem horizontal; console limpo.

---

## 18. Faixa laranja no topo do rodapé (29/11/2026)

### 18.1 Referência

Pedido do titular: "dentro da faixa preta do rodapé no topo vai incluir uma faixa laranja com o seguinte texto: Vamos criar juntos?".

No frame 1440 do `Portfólio · Desktop-1.pdf`, a faixa laranja ocupa `x=16–1423` (1408 px) e `y=5324–5495` (172 px), com cantos arredondados e texto preto começando em `x=48`. O rodapé preto começa logo abaixo. A cor confere com `orange/500 #FE3702`, já mapeada em `--color-action-primary`.

### 18.2 Alterações

- `css/layout.css`: criados `.site-footer__cta` e `.site-footer__cta-title`. A faixa usa as margens laterais negativas compensadas por `--space-4` para manter 16 px de recuo, `border-radius: var(--radius-card)`, `padding-block: var(--space-7)` e `margin-bottom: var(--space-8)`. Em `min-width: 48rem`, o padding lateral passa a `--space-6` para alinhar o texto a `x=48` no frame 1440.
- `css/layout.css`: `.site-footer` perdeu o `padding-top: var(--section-space)`, que passou a ser responsabilidade da margem inferior da faixa.
- HTML das 5 páginas: `<div class="site-footer__cta"><p class="site-footer__cta-title">Vamos criar juntos?</p></div>` inserido como primeiro filho de `<footer>`.
- Home e Sobre: removida a antiga `<section class="cta-band">` com o link "Vamos criar juntos? ↗" para evitar duplicata. Os 3 cases mantêm as faixas próprias de projeto/demo, que não trazem esse texto.

### 18.3 Verificação

Estilo computado e geometria nas 5 páginas em 320, 375, 768, 1280 e 1440 px: faixa sempre como primeiro filho do rodapé, `x=16`, largura igual à viewport menos 32 px, fundo `rgb(254,55,2)`, texto `rgb(0,0,0)`, raio `12px`, 64 px até `.site-footer__inner`, uma única ocorrência de "Vamos criar juntos?" por página e 2 links no rodapé. O texto não quebra em 768 px ou mais (largura de 377 px a 708 px); em 320/375 px ocupa duas linhas, sem corte ou rolagem horizontal.

`scrollWidth` ficou igual à largura da viewport em todas as combinações testadas, com uma exceção pré-existente: `/sobre/` a 768 px reporta `scrollWidth=769` também no `HEAD`, sem nenhum elemento com borda além de 768 px. Console limpo nas 5 páginas e `git diff --check` limpo.

### 18.4 Largura do conteúdo e margem superior (29/11/2026)

Pedido do titular: a faixa laranja deve ter a mesma largura que os textos ocupam hoje e descer um pouco dentro da faixa preta, criando uma margem interna.

Removido o `margin-inline` negativo de `.site-footer__cta`; a faixa passou a ocupar a largura do conteúdo definida por `--page-gutter`. Restaurado `padding-top: var(--space-8)` em `.site-footer`, mantendo o `margin-bottom: var(--space-8)` existente até `.site-footer__inner`. Assim há 64 px de preto acima da faixa e 64 px entre a faixa e o texto, nas duas pontas da faixa laranja.

Geometria verificada nas 5 páginas em 320, 375, 768, 1280 e 1440 px: `margin-inline: 0px`, faixa com o mesmo `x` e a mesma largura de `.site-footer__inner` (a 1440 px, `47,94/1344,13` contra `48/1344`, diferença apenas de arredondamento do `--page-gutter`), 64 px do topo do rodapé e 64 px até o conteúdo. Sem novas rolagens horizontais; segue apenas o artefato pré-existente de 1 px em `/sobre/` a 768 px. Console limpo e `git diff --check` limpo.

### 18.5 Redução da margem superior (29/11/2026)

Pedido do titular: reduzir pela metade o padding entre a faixa preta do rodapé e a faixa laranja.

`.site-footer` passou de `padding-top: var(--space-8)` (64 px) para `var(--space-6)` (32 px). A faixa continua alinhada à largura do conteúdo e mantém 64 px até `.site-footer__inner`.

Verificação nas 5 páginas em 320, 375, 768, 1280 e 1440 px: `padding-top` computado `32px`, 32 px entre o topo do rodapé e a faixa e 64 px entre a faixa e o conteúdo. Nenhuma nova rolagem horizontal; permanece só o artefato pré-existente de 1 px em `/sobre/` a 768 px. Console limpo e `git diff --check` limpo.

### 18.6 Largura igual à de `.site-footer__inner` (29/11/2026)

O titular indicou `/html/body/footer/div[2]` — isto é, `.site-footer__inner` — como o elemento base para a largura da faixa laranja.

`.site-footer__cta` foi incluído no grupo compartilhado que aplica `width: 100%`, `max-width: var(--content-max)` e `margin-inline: auto`. Assim a faixa deixa de acompanhar a largura bruta do rodapé em telas muito largas e passa a ser limitada ao mesmo `--content-max` do conteúdo.

Verificação nas 5 páginas em 320, 375, 768, 1280, 1440 e 1920 px: faixa e `.site-footer__inner` com exatamente o mesmo `x` e a mesma largura em todas as larguras — 1344 px a 1440 e 1920 px, com `margin-inline: auto` de 240 px a 1920 px. Margens vertical e inferior da faixa seguem em 32 px e 64 px. Console limpo e `git diff --check` limpo.

---

## 19. Textos da faixa dos cases de Follow-up e WhatsApp Suite (29/11/2026)

Pedido do titular: nas páginas dos projetos, "Conheça o WhatsApp Suite" é o título da faixa e "Conheça o WhatsApp" é o link para a página do projeto apresentada. Em confirmação, ele definiu: no Follow-up o link aponta para o WhatsApp Suite; no WhatsApp Suite o destino externo segue pendente (B3).

### 19.1 Referência

Os PDFs `Página Fup.pdf` e `Whats Suite.pdf` mostram os dois textos na mesma linha da faixa laranja: "Conheça o WhatsApp Suite" à esquerda e "Conheça o WhatsApp" à direita.

### 19.2 Alterações

- `projetos/follow-up-24h/index.html`: o `<a class="cta-band__link">Conheça o WhatsApp Suite ↗</a>` virou `<h2 class="cta-band__title">Conheça o WhatsApp Suite</h2>`; o `<span class="cta-band__note">Conheça o WhatsApp</span>` virou `<a class="cta-band__note cta-band__note-link" href="../whatsapp-suite/">` com `<span>Conheça o WhatsApp</span>` e `<span aria-hidden="true">↗</span>`. O `aria-label` da seção passou a ser "Conheça o WhatsApp Suite".
- `projetos/whatsapp-suite/index.html`: a nota "Endereço externo do produto a confirmar pelo titular (B3)." foi substituída por "Conheça o WhatsApp", sem link, pois a URL externa ainda não foi confirmada.
- `css/layout.css`: criado `.cta-band__note-link` para manter o tamanho `--font-size-meta` da nota, com `display:inline-flex`, `align-items:center`, `gap: var(--space-2)`, `min-height: var(--target-min)` e sublinhado no hover/foco. O texto preto e o fundo laranja não mudaram.

### 19.3 Verificação

Nas 2 páginas, em 320, 375, 768, 1280 e 1440 px: `<h2>` preto (`rgb(0,0,0)`) com peso `600` e `--font-size-cta`; no Follow-up, link com `href="../whatsapp-suite/"`, cor preta, `16px`, altura mínima de `44px`, gap de `8px` e seta decorativa; no WhatsApp Suite, nenhum link dentro da faixa. Sem rolagem horizontal. O Follow-up passou de 12 para 13 headings e o total das 5 páginas de 49 para 50. Console limpo nas 5 páginas e `git diff --check` limpo.

### 19.4 Composição da imagem enviada pelo titular (29/11/2026)

O titular enviou uma imagem de referência do banner: o título grande à esquerda e o texto/link à direita, na mesma linha, com o segundo texto dentro de um botão-pílula preto.

Criado `.cta-band__inner--split` apenas para as faixas de Follow-up e WhatsApp Suite, com `display:flex`, `flex-wrap:wrap`, `align-items:center`, `justify-content:space-between` e `gap: var(--space-6)`. A margem superior da nota foi zerada nesse contexto. O link do Follow-up ganhou `.pill-link`, reaproveitando os tokens já existentes do botão-pílula: fundo preto, texto branco, raio `999px`, padding `14px 32px`, altura mínima `44px` e seta separada por `8px`. Nenhum token novo foi criado.

Verificação nas 2 páginas em 320, 375, 768, 1280 e 1440 px: a 1440 px o `<h2>` fica em `x=48` com largura `1037` e o link em `x=1150` com largura `242`, na mesma linha; abaixo de 1280 px o `flex-wrap` empilha título e ação. Estilos computados do link: `background rgb(0,0,0)`, `color rgb(255,255,255)`, `border-radius 999px`, `padding 14px 32px`, `min-height 44px`, `font-size 16px`, `margin-top 0px` e `gap 8px`. Sem rolagem horizontal. Console limpo nas 5 páginas e `git diff --check` limpo.

---

## 20. Banner de imagens dos cases (29/11/2026)

### 20.1 Pedido e decisão

O titular pediu um banner com as imagens que já existem no topo de cada projeto, de forma atrativa e coerente com o restante do portfólio. Em confirmação, escolheu a colagem em grid e a substituição da galeria atual, sem repetir as mesmas imagens na página.

### 20.2 Implementação

- Substituído `.case-gallery` por `.case-banner` nos 3 cases; os arquivos mantêm o mesmo `<figure>`/`<img>`, os mesmos `width`/`height`, `alt=""`, `loading="lazy"` e `decoding="async"`.
- `css/tokens.css`: adicionados `--case-banner-height: clamp(20rem, 34vw, 30rem)` e `--case-banner-row-mobile: clamp(7rem, 20vw, 11rem)`.
- `css/components.css`: grid de 2 colunas no mobile com `lead` ocupando as duas colunas e duas linhas; `bottom-right` (quando existe) e `side` do Shopbot também ocupam a largura total. A partir de 768 px, grid de 12 colunas: `1 / span 7` e 2 linhas para `lead`, `8 / span 5` na linha 1 para `top`, `8 / span 3` e `11 / span 2` na linha 2 para `bottom-left` e `bottom-right`. Em `.case-banner--two`, `side` ocupa `8 / span 5` e as 2 linhas. As posições vêm de `data-position`, não de `nth-child`, para que a rotação possa mudá-las sem reordenar o DOM.
- Figuras com `overflow:hidden`, borda de 1 px em `--color-border-subtle`, raio `--radius-card`, fundo `--color-surface-default`; imagens com `object-fit:cover`; gap de `--space-3`.

### 20.3 Verificação

Nas 3 páginas, em 320, 375, 768, 1280 e 1440 px: todas as 10 imagens carregaram (`img.complete && naturalWidth > 0`), com `object-fit:cover`, e `scrollWidth` igual à largura da viewport. A 1440 px, o banner do Follow-up e do WhatsApp Suite tem 480 px de altura, com figuras em `x=48 / 779×480`, `x=839 / 553×234`, `x=839 / 327×234` e `x=1178 / 214×234`; o do Shopbot tem `x=48 / 779×480` e `x=839 / 553×480`. No mobile, a primeira figura ocupa a largura toda com 236 px de altura e as demais se organizam em 2 colunas de 112 px. Console limpo nas 5 páginas e `git diff --check` limpo.

### 20.4 Rotação das posições (29/11/2026)

A pedido do titular, as imagens passaram a alternar de lugar para que todas tenham o mesmo tempo em destaque.

- Criado `js/modules/case-banner.js`, importado e chamado em `js/main.js`.
- `initCaseBannerRotation()` percorre `[data-case-banner]` e troca `data-position` a cada `ROTATION_INTERVAL_MS = 6000`. Para 4 imagens, as posições são `['lead', 'top', 'bottom-left', 'bottom-right']`; para 2, `['lead', 'side']`. A fórmula `(índice - ativo + total) % total` faz cada imagem passar por todas as posições em um ciclo completo, ficando 6 s em `lead`.
- A rotação usa apenas `dataset`; não há `innerHTML`, DOM reordenado nem estado global. `document.hidden` impede timer em aba invisível e `prefers-reduced-motion: reduce` impede o início; se a preferência mudar, o timer é iniciado ou interrompido por `AbortController`.
- Sem JavaScript, os `data-position` do HTML mantêm exatamente a colagem original.

Verificação com tempo virtual de 7 s em 375 e 1440 px nas 3 páginas: a figura em `lead` trocou da 1.ª para a 2.ª imagem, e as demais ocuparam as posições seguintes, sem alterar `scrollWidth`. No Shopbot, as duas imagens trocaram entre `lead` e `side`. Com `--force-prefers-reduced-motion=reduce`, nenhuma posição mudou após 7 s. Console limpo nas 5 páginas e `git diff --check` limpo.

### 20.5 Destaque por clique (29/11/2026)

O titular pediu que clicar em uma foto a colocasse em destaque.

`js/modules/case-banner.js` agora cria, somente com JavaScript, um `<button class="case-banner__control">` dentro de cada `<figure>`: `type="button"`, `aria-label` "Destacar imagem N de total" e `aria-pressed` sincronizado com a imagem em `lead`. O botão é absoluto dentro da figura, transparente e cobre toda a imagem; o foco visível global é mantido com `outline-offset: -3px` para não ser cortado pelo `overflow:hidden` da figura.

No clique (ou Enter/Espaço, por ser um `<button>` nativo), o módulo grava `data-active-index`, chama `applyPositions()` com o índice clicado e reinicia o timer de 6 s. Assim a escolha dura o intervalo completo antes da próxima rotação. Sob `prefers-reduced-motion: reduce`, o timer não inicia, mas os botões continuam funcionando.

Verificação em 375 e 1440 px nas 3 páginas: ao clicar na 3.ª imagem de Follow-up e WhatsApp Suite, ela passou a `lead` com `aria-pressed="true"`, o foco permaneceu no botão e as demais giraram para as posições seguintes; após 6 s a rotação seguiu a partir da escolha. No Shopbot, clicar na 2.ª imagem trocou `side` e `lead`. Com `--force-prefers-reduced-motion=reduce`, o clique mudou o destaque e não houve rotação automática. `scrollWidth` inalterado; console limpo nas 5 páginas; `git diff --check` limpo.
