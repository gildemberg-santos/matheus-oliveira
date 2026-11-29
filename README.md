# Matheus Oliveira — Portfólio

Portfólio pessoal de Matheus Oliveira: site estático em HTML, CSS e JavaScript vanilla, sem framework e sem build obrigatório.

**Status em 28/11/2026:** fundação, home, página Sobre e 3 cases implementados e verificados em 375/768/1280 px, com favicon e Open Graph básico. Correções de coerência com o Figma aplicadas em 28/11/2026 (ver `docs/03-verificacao-figma.md`). A home exibe 5 projetos; os cards 03 e 05 aguardam conteúdo completo para ganhar página própria. Faltam URLs externas, fonte definitiva e domínio.

## Executar localmente

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000/`. Não há dependências de instalação na V1.

## Páginas implementadas

| URL | Conteúdo |
|---|---|
| `/` | Hero, resumo Sobre, 5 projetos no portfólio, CTA e rodapé |
| `/sobre/` | Trajetória, "+7 anos", timeline 2019–2026 e propósito |
| `/projetos/follow-up-24h/` | Case Follow-up |
| `/projetos/whatsapp-suite/` | Case WhatsApp Suite |
| `/projetos/shopbot/` | Case Shopbot |

Nos cards do portfólio, "Ver projeto ↗" fica alinhado à direita, logo abaixo da descrição, com borda branca em formato de pílula e 8 px entre o texto e a seta; o aviso do card 03 segue o mesmo alinhamento, mas sem borda por não ser link. O card 05 abre o artigo externo em nova aba. O rótulo de cada seção fica a 24 px do título em todas as páginas, e o espaço abaixo de "Cases de trabalho" foi reduzido em 16 px. Nas páginas de case, as tags (UX Design, UI Design, Produto etc.) são pílulas com borda preta. O case de Follow-up traz o título completo “Resgatar leads que não retornaram o contato”. Nas páginas de Follow-up e WhatsApp Suite, “Conheça o WhatsApp Suite” é o `<h2>` da faixa laranja, com “Conheça o WhatsApp” à direita na mesma linha no desktop. No Follow-up, o texto é um botão-pílula preto com seta que leva à página do Suite; no Suite segue sem link até a URL externa ser confirmada (B3). Nos cabeçalhos dos 3 cases, o link “Voltar” fica a 16 px do header e a 12–24 px do título, conforme a largura; o título segue próximo do subtítulo e as tags um pouco abaixo dele. O `<h1>` dos cases usa `text/muted` (`#767676`, o `neutral/500` do design system); os `<h2>` das seções seguem em `text/primary`. Os metadados "Duração" e "Metodologia" e o link final "VOLTAR ↑" aparecem em pílulas com borda preta e cantos arredondados, no mesmo padrão das tags. Todos os títulos das páginas usam peso médio (600); apenas o logo e o link grande das faixas CTA seguem em negrito (700). A faixa laranja com "Vamos criar juntos?" fica dentro do rodapé, com a mesma largura de `.site-footer__inner` (limitada a `--content-max`) e 32 px de margem superior, com texto preto; no rodapé, "Conecte-se. pelo" é branco e "LinkedIn ↗" é um link laranja. A coluna da direita segue a ordem CONTATO, "Fale comigo pelo LinkedIn" (texto simples) e os dados de localização. As capturas do topo dos cases formam um banner em colagem: uma imagem maior à esquerda e as demais ao redor, com borda e cantos arredondados; no celular elas se empilham em duas colunas. Com JavaScript, as posições alternam a cada 6 segundos para que todas as imagens passem pelo destaque, e clicar em uma foto a coloca em destaque imediatamente; com JS desligado ou `prefers-reduced-motion`, a ordem inicial do HTML permanece (o clique continua funcionando quando só o movimento automático está desligado).

## Documentação

| Arquivo | Conteúdo |
|---|---|
| `AGENTS.md` | Regras para agentes e pessoas que trabalham no repositório |
| `docs/00-inventario-pdfs.md` | Inventário dos 7 PDFs, tokens de cor, tipografia, grid e divergências |
| `docs/01-plano-implementacao.md` | Mapa de páginas, estrutura de arquivos, fases e critérios de pronto |
| `docs/02-tarefas.md` | Backlog com IDs, dependências, bloqueios, status e verificação executada |
| `docs/03-verificacao-figma.md` | Auditoria de coerência com o Figma: tokens, imagens e páginas |
| `docs/fontes/textos-pdfs.md` | Texto bruto extraído dos PDFs (referência, não publicar como está) |

## Estrutura

```text
index.html                 home
sobre/index.html           página Sobre
projetos/<slug>/index.html páginas de case
css/                       tokens.css, base.css, layout.css, components.css
js/                        main.js e módulo de navegação
assets/images/             WebP extraídas dos PDFs de referência
assets/favicon.svg         favicon próprio com as iniciais MO
docs/                      inventário, plano, tarefas, verificação do Figma e fontes
system deginer/            PDFs de origem, somente leitura
```

## Pendências

- **B2:** cards 03 ("Tudo em um único lugar — Unificando produtos") e 05 ("Democratizando o acesso a seguro veicular") já aparecem na home com título/categoria/descrição fornecidos pelo titular. Ainda falta o conteúdo completo para criar as páginas próprias em `projetos/unificando-produtos/` e `projetos/seguro-veicular/`. O card 05 já leva ao artigo externo confirmado; o card 03 exibe "Página do projeto em preparação" em vez de link falso.
- **B3:** LinkedIn resolvido (`https://www.linkedin.com/in/matheus-oliveira-b61917142/`) e artigo externo do card 05 resolvido. Faltam currículo, demo do ShopBot e link externo do WhatsApp Suite; esses trechos aparecem como texto com aviso visível, nunca como link falso.
- **B4:** fonte tipográfica definitiva. Hoje a pilha do sistema é usada como provisória.
- **B5:** domínio para `canonical`, `og:image`, `sitemap.xml` e `robots.txt`. `og:title`, `og:description`, `og:type` e `og:locale` já estão presentes sem URL inventada.
- **B6:** decidir se o case extra de onboarding (`Shopbot.pdf`) entra no site.
- **B8:** revisar as descrições de `alt` das imagens com o titular; as capturas de case estão marcadas como decorativas (`alt=""`) e o retrato usa descrição genérica.

IDs e dependências completos em `docs/02-tarefas.md`. A auditoria com o Figma, o falso positivo corrigido em `shopbot-02.webp` e as correções aplicadas em 28/11/2026 estão em `docs/03-verificacao-figma.md`.

> Os PDFs em `system deginer/` são material de origem somente leitura. O nome publicado é **Matheus Oliveira**; os trechos "Matheus Almeida" dos PDFs foram corrigidos na transcrição.
