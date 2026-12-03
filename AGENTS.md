# AGENTS.md — Matheus Oliveira

**Stack:** React 19 + TypeScript + Vite + Tailwind CSS + React Router (SPA)
**Aplica-se a:** todo o repositório

> Fonte de verdade para agentes e colaboradores. Em caso de conflito: **1)** este arquivo; **2)** `README.md`; **3)** `docs/`.

## 1. Contexto

Portfólio pessoal de **Matheus Oliveira**. A V1 está concluída como SPA, com conteúdo real confirmado pelo titular.

**Regra de ouro:** nenhum dado biográfico, projeto, métrica, link, imagem, depoimento ou contato é inventado. Se faltar informação, perguntar ou marcar claramente como pendente.

**Idioma:** conteúdo e documentação em pt-BR; código, identificadores e mensagens técnicas em inglês.

## 2. Como trabalhar

1. Ler `AGENTS.md`, `README.md`, `docs/01-status.md` e `docs/00-inventario-pdfs.md` antes de editar. Verificar `git status --short`.
2. Fazer a menor mudança que resolve o pedido.
3. Não inventar conteúdo. Usar apenas fonte confirmada.
4. Toda mudança vem com verificação: lint/typecheck/build/teste quando aplicável; verificação manual para mudanças visuais.
5. Antes de concluir: revisar `git diff`, rodar verificações disponíveis e atualizar docs afetadas.
6. Pedir confirmação antes de adicionar serviço externo pago, analytics, coleta de dados, domínio, CMS/backend ou dependência desnecessária.
7. Não commitar segredo, `.env`, `node_modules`, `dist` ou dado pessoal não autorizado.

## 3. Regras inegociáveis

1. **Conteúdo real.** Nada inventado.
2. **Privacidade.** Publicar só o que o titular autorizou.
3. **Contato honesto.** Link/CTA só se confirmado e funcional.
4. **Acessibilidade.** Semântica, `lang="pt-BR"`, `alt` real, rótulos, foco visível, contraste, teclado, alvo 44px, `prefers-reduced-motion`.
5. **Responsivo.** Validar 375, 768 e 1280 px; sem overflow horizontal.
6. **Sem regressão.** Preservar conteúdo/decisões confirmadas.
7. **Dados centralizados.** Conteúdo em `src/data/*`; tipos em `src/types`; rotas em `src/routes`.
8. **Recursos próprios primeiro.** Imagens locais otimizadas, SVG para ícones, fontes self-hosted quando definidas.
9. **Links externos seguros.** `target="_blank"` com `rel="noopener noreferrer"`.
10. **Estilo consistente.** Tokens/CSS vars/Tailwind theme; evitar valor mágico repetido.
11. **Sem HTML inseguro.** Não usar `dangerouslySetInnerHTML` com conteúdo não confiável; não usar `eval`.

## 4. Stack e estrutura

| Camada        | Decisão                                             |
| ------------- | --------------------------------------------------- |
| UI            | React 19 + TypeScript strict                        |
| Build         | Vite                                                |
| Rotas         | React Router                                        |
| Estilo        | Tailwind CSS + tokens/CSS vars                      |
| Animação      | Framer Motion, respeitando `prefers-reduced-motion` |
| Ícones        | React Icons                                         |
| Estado global | Zustand para UI/estado leve                         |
| HTTP          | Axios em `src/services` quando necessário           |
| Qualidade     | ESLint, Prettier, Husky, lint-staged                |
| SEO           | Metadados por página                                |

```text
src/
  assets/ components/ pages/ hooks/ services/ context/
  routes/ constants/ data/ types/ utils/ styles/
public/assets/
docs/
system deginer/
```

## 5. Convenções

- Componentes `PascalCase`; hooks `useX`; utilitários `camelCase`.
- Não colocar texto grande em componente quando puder ser dado reutilizável.
- Preferir componentes pequenos e composáveis.
- `Link` para navegação interna; `<a>` seguro para externa.

## 6. Comandos

| Comando             | Efeito                   |
| ------------------- | ------------------------ |
| `npm install`       | Instala dependências     |
| `npm run dev`       | Ambiente local           |
| `npm run lint`      | ESLint                   |
| `npm run typecheck` | TypeScript sem emissão   |
| `npm run build`     | Build de produção        |
| `npm run preview`   | Preview do build         |
| `npm test`          | lint + typecheck + build |

## 7. Pendências externas

- **B2:** conteúdo completo dos cases "Unificando produtos" e "Seguro veicular".
- **B3:** demo ShopBot e link externo WhatsApp Suite.
- **B4:** fonte tipográfica definitiva.
- **B5:** domínio definitivo.
- **B6:** case onboarding (`Shopbot.pdf`).
- **B8:** revisão de `alt` pelo titular.

Detalhes e decisões: `docs/01-status.md`.

## 8. Definição de pronto

- [ ] Conteúdo real confirmado.
- [ ] Responsivo 375/768/1280.
- [ ] Acessibilidade básica verificada.
- [ ] Verificações disponíveis passando.
- [ ] Sem segredo, artefato indevido ou link falso.
- [ ] Documentação afetada atualizada.
