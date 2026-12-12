# Design

## Context

Repositório novo. A EBD (`app/components`, `app/globals.css`) é a referência visual. O primeiro consumidor propõe o contrato em `genova-church-members/openspec/changes/members-app-foundation/design.md`. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Contrato pequeno e estável para Members e para os próximos apps.

**Non-Goals:**
- Migrar a EBD.
- Sincronizar o tema entre abas abertas sem recarregar.
- Links de navegação que saem do app.

## Decisions

1. **Código-fonte TSX, sem etapa de build.** `exports` expõe `.` e `./tokens.css`. O app usa `transpilePackages`; o `@source` fica dentro de `tokens.css`, então o app só importa a folha. Alternativa: publicar `dist/`. Rejeitada: exige build antes de cada tag e não traz ganho para apps Next.js.

2. **Tokens semânticos.** O app escreve `bg-surface`, não `bg-light-surface dark:bg-dark-surface` como a EBD. A classe `.dark` troca o valor das variáveis. Trade-off: a EBD precisa renomear classes quando migrar.

3. **Valores da paleta:** tabela da §3 do PRD. Cores ausentes no PRD (texto sobre cor, `gold-soft` escuro) vêm do `globals.css` da EBD.

4. **Contrato exportado:** `AppLayout`, `ThemeScript`, `ThemeSelector`, `Card`, `DateCard`, `StatusTag`, `Button`, `SearchField`, `LoadingScreen`.

5. **`AppLayout` recebe os itens de navegação** (`href`, `label`, `icon`, `badge` opcional) e inclui o `ThemeSelector`. Usa `next/link` e `usePathname`, que já tratam o `basePath`. A leitura do caminho fica dentro de `Suspense`, por causa de `cacheComponents`.

6. **Ícones como `ReactNode`.** O kit não depende de biblioteca nem de fonte de ícones. Cada app escolhe os seus. Alternativa: Material Symbols como a EBD. Rejeitada: obriga todo app a carregar uma fonte externa.

7. **Fontes carregadas pelo app.** Os tokens apontam para `--font-alata` e `--font-instrument-sans`, com fontes do sistema como reserva. O `README.md` traz o trecho com `next/font`.

8. **Tema** na chave `genova-theme` (`light`, `dark`, `system`), padrão `system`. `ThemeScript` roda no `<head>` antes da pintura; o app usa `suppressHydrationWarning` no `<html>`. A EBD usa hoje o padrão claro e passa a Automático quando migrar.

9. **`DateCard` recebe a data como `AAAA-MM-DD`** e não converte fuso. Alternativa: `Date`. Rejeitada: `new Date("2026-12-15")` mostra dia 14 no Brasil.

10. **Testes em duas camadas.** Vitest com Testing Library para componentes e tema. Um app Next.js mínimo em `tests/consumer` instala o kit; Playwright verifica nele build, larguras 1280 px e 375 px e tema. Alternativa: só Vitest. Rejeitada: jsdom não verifica CSS nem `@source`.

## Risks / Trade-offs

- [Contrato muda após a `v0.1.0`] → Nova tag; nunca mover tag publicada.
- [Repositório privado] → A máquina de build precisa de credencial. Repositório público evita o problema.
- [App esquece as fontes] → A fonte do sistema mantém a tela legível.
