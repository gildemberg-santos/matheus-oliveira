# Inventário de referências (PDFs)

**Fonte:** `system deginer/` (7 PDFs, somente leitura)
**Uso:** referência visual e de conteúdo para implementação. Texto bruto extraído em `docs/fontes/textos-pdfs.md`.

## Arquivos

| PDF                         | Frame       | Papel no site                                    |
| --------------------------- | ----------- | ------------------------------------------------ |
| `Portfólio · Desktop-1.pdf` | 1440 × 5936 | Referência da Home                               |
| `Portfólio · Desktop.pdf`   | 1440 × 3554 | Referência da página Sobre                       |
| `Página Fup.pdf`            | 1440 × 5940 | Case Follow-up                                   |
| `Whats Suite.pdf`           | 1440 × 7572 | Case WhatsApp Suite                              |
| `Shopbot-1.pdf`             | 1440 × 6942 | Case Shopbot                                     |
| `Shopbot.pdf`               | 1440 × 6469 | Case onboarding (pendente de decisão/publicação) |
| `Design system · Cores.pdf` | 1120 × 1900 | Tokens de cor e aplicação semântica              |

## Layout e tipografia (referência 1440 px)

- Margem lateral: 48 px; colunas principais em `x=48` e `x=750`.
- Faixa CTA: largura total, 172 px. Rodapé: largura total, 628 px.
- Fundo base: `#FCFCFC`; divisores: `#E6E6E6`.
- Escala observada: 94/88/78/72/68/56/32/30/21/20/18/17/16/15/14/13 px.
- Fonte original não recuperável (glifos contornados no Figma). Fonte definitiva ainda pendente (B4).

## Cores (design system)

### Primitivas

| Token         | Hex       |
| ------------- | --------- |
| `neutral/000` | `#FFFFFF` |
| `neutral/050` | `#FCFCFC` |
| `neutral/200` | `#E6E6E6` |
| `neutral/400` | `#B8B8B8` |
| `neutral/500` | `#767676` |
| `neutral/700` | `#414141` |
| `neutral/950` | `#000000` |
| `orange/500`  | `#FE3702` |
| `orange/600`  | `#D83C12` |

### Semânticas

| Token                    | Referência    | Uso                        |
| ------------------------ | ------------- | -------------------------- |
| `background/page`        | `neutral/050` | Fundo principal            |
| `background/inverse`     | `neutral/950` | Seções escuras             |
| `surface/default`        | `neutral/000` | Superfícies claras         |
| `text/primary`           | `neutral/950` | Títulos e texto principal  |
| `text/secondary`         | `neutral/700` | Descrições                 |
| `text/muted`             | `neutral/500` | Informações auxiliares     |
| `text/inverse`           | `neutral/000` | Texto em fundo escuro      |
| `text/on-dark-secondary` | `neutral/400` | Texto secundário no rodapé |
| `border/subtle`          | `neutral/200` | Divisores e contornos      |
| `action/primary`         | `orange/500`  | CTA/ação                   |
| `action/hover`           | `orange/600`  | Hover/destaque             |

## Conteúdo confirmado

### Identidade e links

- Nome publicado: **Matheus Oliveira**.
- LinkedIn: `https://www.linkedin.com/in/matheus-oliveira-b61917142/`
- Currículo: `public/assets/documents/matheus-oliveira-curriculo.pdf`
- Artigo Medium (card 05): `https://medium.com/@matheuuusalmeida98/democratizando-e-agilizando-a-assist%C3%AAncia-veicular-com-a-vw-play-27e5518b2b72`

### Home — cards

| #   | Categoria                 | Título                                               | Situação                                    |
| --- | ------------------------- | ---------------------------------------------------- | ------------------------------------------- |
| 01  | PRODUCT DESIGN            | Sistema de Follow-up para além da janela de 24 horas | Página publicada                            |
| 02  | PRODUCT DESIGN            | WhatsApp Suite - A nova era da Leadster              | Página publicada                            |
| 03  | UX/UI DESIGN              | Tudo em um único lugar - Unificando produtos         | Conteúdo completo pendente (B2)             |
| 04  | UX/UI DESIGN - ESTRATÉGIA | ShopBot - Agentes de IA para lojas virtuais          | Página publicada                            |
| 05  | DESIGN & INOVAÇÃO         | Democratizando o acesso a seguro veicular            | Sem página própria; link externo confirmado |

### Timeline (Sobre)

| Período     | Empresa    | Cargo                  |
| ----------- | ---------- | ---------------------- |
| 2023 – 2026 | Leadster   | Product Designer Pleno |
| 2021 – 2023 | Leadster   | UX/UI Designer         |
| 2021 – 2021 | Ziko       | UX/UI Designer         |
| 2019 – 2021 | Retina Web | Designer Gráfico       |
| 2019 – 2019 | Ober       | Estagiário             |

### Cases publicados — resultados

| Case           | Duração   | Resultados em destaque                                                                                                         |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Follow-up      | 2 sprints | 100% de ativação em 60 clientes; retorno de 8% (antes 5%) em 20 contas                                                         |
| WhatsApp Suite | 8 meses   | 60 clientes em menos de um ano; +20% MRR; >1.000.000 mensagens; CSAT ~100%; >R$300.000 em vendas; >200.000 templates aprovados |
| Shopbot        | 8 meses   | +R$30 mil MRR em 6 meses; menor churn; média 23× ROI; 90% das perguntas respondidas pela IA; 30% de conversão em vendas        |

## Divergências de origem corrigidas

- Nome nos PDFs varia entre "Matheus Oliveira" e "Matheus Almeida". **Decisão:** usar **Matheus Oliveira** em todo o site.
- Typos dos PDFs foram corrigidos na transcrição final sem alterar sentido.

## Pendências

- **B2:** conteúdo completo dos cards/cases 03 e 05.
- **B3:** demo ShopBot e link externo WhatsApp Suite.
- **B4:** fonte tipográfica definitiva.
- **B5:** domínio definitivo (canonical/OG absoluto/sitemap/robots).
- **B6:** publicar ou não o case de onboarding (`Shopbot.pdf`).
- **B8:** revisão das descrições de `alt` pelo titular.
