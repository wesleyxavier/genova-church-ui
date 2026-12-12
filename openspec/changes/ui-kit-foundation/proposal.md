# Proposal

## Why

Cada app da suíte Genova Church é um Next.js independente. Sem um kit comum, cada app repete layout, tema e paleta, e o visual diverge. O app Members (`members-app-foundation`) só começa depois da tag `v0.1.0` deste kit.

## What Changes

- Criar o pacote `genova-church-ui`, publicado como código-fonte TSX e instalado por dependência git com tag.
- Entregar os componentes mínimos da Spec 01: layout, card, card com data, etiqueta de status, botão, campo de busca, seletor de tema e tela de carregamento.
- Entregar a folha de tokens com a paleta e as medidas da §3 do PRD base.
- Entregar o tema Automático/Claro/Escuro, sem piscar o tema errado no carregamento.
- Documentar a instalação no `README.md` e publicar a tag `v0.1.0`.

## Capabilities

### New Capabilities
- `kit-distribution`: como um app instala e compila o kit.
- `theme`: paleta, medidas, escolha e persistência do tema.
- `app-layout`: navegação responsiva comum aos apps.
- `ui-components`: componentes mínimos de tela.

### Modified Capabilities

Nenhuma. O repositório ainda não tem specs.

## Impact

- Consumidor imediato: `genova-church-members`. A EBD migra depois, em mudança própria.
- Dependências de par: `next`, `react`, `react-dom`, `tailwindcss`.
- Dependências de desenvolvimento: `typescript`, `vitest`, Testing Library, `@playwright/test`.
- O PRD base ainda cita Shell e Web Component. A correção do PRD fica fora desta mudança.
- Fora do escopo: PWA, Supabase, autenticação, links entre apps e telas de negócio.
