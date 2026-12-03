# AGENTS.md — Matheus Oliveira

**Versão:** 2.0
**Atualizado em:** 03/12/2026
**Stack:** React 19 + TypeScript + Vite + Tailwind CSS + React Router (SPA)
**Aplica-se a:** todo o repositório

> Este arquivo é a fonte de verdade para agentes de código e para quem trabalhar no projeto. Leia inteiro antes de editar. Em caso de conflito, prevalece nesta ordem: **1)** este arquivo; **2)** `README.md`; **3)** decisões registradas em `docs/`.
>
> **Estado atual (29/11/2026):** migração aprovada pelo titular para React SPA (decisão 1A/2B/3A/4B). O site vanilla anterior foi movido para `legacy/` como referência temporária. A base React está em implementação; conteúdo real existente (Home, Sobre, 3 cases, LinkedIn, artigo Medium do card 05) deve ser preservado. Não inventar conteúdo biográfico, métricas, links ou depoimentos.

---

## 1. Contexto e objetivo

`matheus-oliveira` é o **portfólio pessoal de Matheus Oliveira**: uma SPA para apresentar trajetória, projetos, habilidades e contato.

**Objetivo da V1:** site rápido, acessível, responsivo e escalável, com conteúdo editorial controlado pelo titular. Sem backend próprio na V1; formulários/integrações externas só com aprovação e implementação real.

**Regra de ouro:** nenhum dado biográfico é inventado. Nome completo, cargo, empresas, datas, projetos, links, fotos, números, depoimentos e texto de contato precisam vir do titular ou de fonte por ele confirmada. Se faltar informação, pergunte ou deixe um espaço claramente marcado — nunca crie algo "plausível".

**Idioma:** conteúdo e documentação em **português (pt-BR)**. Código, identificadores, nomes de arquivos e mensagens técnicas em **inglês**.

**Fontes e identidade:** referências visuais em `system deginer/` (somente leitura), inventariadas em `docs/00-inventario-pdfs.md`. O nome de exibição é **Matheus Oliveira** em todo o site.

---

## 2. Como um agente deve trabalhar

1. Leia este arquivo, `README.md`, `docs/00-inventario-pdfs.md`, `docs/01-plano-implementacao.md` e `docs/02-tarefas.md` antes de editar. Verifique `git status --short` e não sobrescreva trabalho em andamento.
2. Faça a menor mudança que resolve o pedido. Não misture refatoração grande, redesign e conteúdo novo sem necessidade.
3. Não invente conteúdo pessoal, projetos, métricas ou depoimentos. Peça o texto fonte.
4. Toda mudança de comportamento vem com verificação: lint/typecheck/build/teste quando disponíveis; verificação manual responsiva/acessível registrada na entrega.
5. Antes de concluir: rode verificações disponíveis (§6), revise `git diff` e atualize documentação afetada. Diga o que não pôde ser verificado.
6. Peça confirmação antes de: adicionar serviço externo pago, analytics, formulário que envie dados, domínio, CMS/backend, ou dependência de runtime desnecessária.
7. Não crie duplicação de lógica/componente/página. Prefira componente reutilizável com props e dados centralizados.
8. Não commite segredo, `.env`, chave/token, `node_modules`, `dist` ou dado pessoal não autorizado.

---

## 3. Regras inegociáveis

1. **Conteúdo real somente.** Informações sobre pessoa/carreira/projetos precisam de fonte confirmada.
2. **Dados pessoais mínimos.** Publicar apenas o que o titular autorizou.
3. **Contato válido ou honesto.** Links externos confirmados; formulário só se enviar de verdade ou declarar claramente que não envia.
4. **Acessibilidade é requisito.** WCAG 2.1 AA: semântica, `lang="pt-BR"`, `alt` real, rótulos, foco visível, contraste, teclado, alvo 44px, `prefers-reduced-motion`.
5. **Mobile-first/responsivo.** Validar 375, 768 e 1280 px. Sem overflow horizontal.
6. **Sem regressão de conteúdo confirmado.** Preservar textos, links e decisões já confirmadas, salvo pedido explícito.
7. **Componentização e dados centralizados.** Conteúdo em `src/data/*`; componentes recebem props; evitar duplicação.
8. **Recursos próprios primeiro.** Imagens locais otimizadas, SVG para ícones, fontes self-hosted quando definidas. CDN/terceiros só com aprovação.
9. **Privacidade por padrão.** Sem analytics/pixels/cookies de terceiro antes de decisão. Sem coleta desnecessária.
10. **Links externos seguros.** `target="_blank"` com `rel="noopener noreferrer"`.
11. **Tokens/estilo consistente.** Valores visuais centralizados (Tailwind theme/CSS vars/tokens). Evitar valor mágico repetido.
12. **Sem HTML inseguro.** Não usar `dangerouslySetInnerHTML` com conteúdo externo/não confiável. Não usar `eval`.
13. **Nenhuma entrega sem verificação.** Registrar o que passou e o que não passou.

---

## 4. Stack e arquitetura

| Camada        | Decisão                                                                       |
| ------------- | ----------------------------------------------------------------------------- |
| UI            | React 19 + TypeScript strict                                                  |
| Build/dev     | Vite                                                                          |
| Rotas         | React Router                                                                  |
| Estilo        | Tailwind CSS + tokens/CSS vars em `src/styles`                                |
| Animação      | Framer Motion, com respeito a `prefers-reduced-motion`                        |
| Ícones        | React Icons                                                                   |
| Formulários   | React Hook Form (quando houver formulário real; não instalado na V1)          |
| Estado global | Zustand para UI/estado global leve; Context apenas quando fizer sentido local |
| HTTP          | Axios em `src/services` quando necessário                                     |
| Qualidade     | ESLint, Prettier, Husky, lint-staged                                          |
| SEO           | Metadados por página (componente SEO/Helmet-equivalente)                      |

Estrutura alvo:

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
public/assets/
legacy/              # referência temporária do site vanilla; remover após migração consolidada
docs/
system deginer/
```

---

## 5. Convenções

- Componentes React em `PascalCase`; hooks `useX`; utilitários `camelCase`.
- Arquivos de dados em `src/data/*.ts` com tipos em `src/types`.
- Rotas centralizadas em `src/routes`.
- Não colocar texto grande diretamente em componentes de página quando puder ser dado reutilizável.
- Preferir componentes pequenos e composáveis: `Section`, `Container`, `Button`, `Badge`, `ProjectCard`, `CaseBanner`, etc.
- Usar `Link` para navegação interna e `<a>` com `rel` seguro para externa.
- Evitar prop drilling desnecessário; Zustand só para estado realmente global/UI.

---

## 6. Comandos e verificações

| Comando             | Efeito                   |
| ------------------- | ------------------------ |
| `npm install`       | Instala dependências     |
| `npm run dev`       | Ambiente local Vite      |
| `npm run lint`      | ESLint                   |
| `npm run typecheck` | TypeScript sem emissão   |
| `npm run build`     | Build de produção        |
| `npm run preview`   | Preview do build         |
| `npm test`          | lint + typecheck + build |

Verificação manual antes de concluir mudanças visuais/conteúdo:

- [ ] 375 / 768 / 1280 px sem overflow horizontal.
- [ ] Teclado: Tab/Shift+Tab/Enter/Escape no menu mobile e links.
- [ ] Foco visível; skip link funcional.
- [ ] Imagens carregam com `width/height/alt` adequado.
- [ ] `prefers-reduced-motion` respeitado.
- [ ] Links internos e externos confirmados corretos.
- [ ] Console do navegador sem erro.
- [ ] `git diff --check` limpo e sem segredo.

---

## 7. Conteúdo e pendências herdadas

- **B2:** cards 03/05 têm título/categoria/descrição; falta conteúdo completo das páginas próprias. Card 05 tem link externo Medium confirmado.
- **B3:** currículo publicado em PDF baixável (`public/assets/documents/matheus-oliveira-curriculo.pdf`); faltam demo ShopBot e link externo WhatsApp Suite. Nunca usar link falso.
- **B4:** fonte definitiva pendente.
- **B5:** domínio definitivo pendente; não inventar canonical/og:image absoluto.
- **B6:** case onboarding (`Shopbot.pdf`) pendente.
- **B8:** revisar `alt` com titular; capturas de case podem ser decorativas quando apropriado.

---

## 8. Git e entrega

- Branch principal: `main`. Preferir branches curtas para trabalho significativo.
- Conventional Commits em português: `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`.
- Não commitar `legacy/` como lixo acidental nem remover referência antes de migração consolidada sem decisão.
- PR/entrega deve descrever: o que mudou, como testar, riscos e pendências.

---

## 9. Definição de pronto

- [ ] Conteúdo real confirmado; nada inventado.
- [ ] Responsivo 375/768/1280.
- [ ] Acessibilidade básica verificada.
- [ ] Lint/typecheck/build passando quando aplicável.
- [ ] Sem segredo, sem artefato gerado indevido, sem link falso.
- [ ] Docs atualizadas quando stack/estrutura/comandos mudarem.
