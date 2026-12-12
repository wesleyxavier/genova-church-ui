# Graph Report - genova-church-ui  (2026-12-12)

## Corpus Check
- 42 files · ~6,650 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 298 nodes · 316 edges · 30 communities (28 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.65)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `109f494f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ADDED Requirements
- ADDED Requirements
- ADDED Requirements
- Tasks
- genova-church-ui — Instruções para Agentes de IA
- Proposal
- ADDED Requirements
- genova-church-ui
- Design
- package.json
- compilerOptions
- devDependencies
- devDependencies
- AppLayout.tsx
- ThemeSelector.tsx
- compilerOptions
- layout.tsx
- setup.mjs
- tokens.test.ts
- next.config.ts
- Proposal
- ADDED Requirements
- kit-distribution Specification
- Design

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 15 edges
2. `compilerOptions` - 11 edges
3. `Tasks` - 10 edges
4. `genova-church-ui — Instruções para Agentes de IA` - 8 edges
5. `ThemeSelector()` - 7 edges
6. `ADDED Requirements` - 6 edges
7. `Requirements` - 6 edges
8. `scripts` - 5 edges
9. `genova-church-ui` - 5 edges
10. `Design` - 5 edges

## Surprising Connections (you probably didn't know these)
- `ThemeSelector()` --indirect_call--> `getTheme()`  [INFERRED]
  src/ThemeSelector.tsx → src/theme.ts
- `ThemeSelector()` --calls--> `setTheme()`  [EXTRACTED]
  src/ThemeSelector.tsx → src/theme.ts

## Import Cycles
- None detected.

## Communities (30 total, 2 thin omitted)

### Community 0 - "ADDED Requirements"
Cohesion: 0.14
Nodes (13): ADDED Requirements, Purpose, Requirement: Botão, Requirement: Campo de busca, Requirement: Cards, Requirement: Etiqueta de status, Requirement: Tela de carregamento, Scenario: Botão desabilitado (+5 more)

### Community 1 - "ADDED Requirements"
Cohesion: 0.14
Nodes (13): Purpose, Requirement: Botão, Requirement: Campo de busca, Requirement: Cards, Requirement: Etiqueta de status, Requirement: Tela de carregamento, Requirements, Scenario: Botão desabilitado (+5 more)

### Community 2 - "ADDED Requirements"
Cohesion: 0.15
Nodes (12): ADDED Requirements, Purpose, Requirement: Escolha de tema, Requirement: Paleta e medidas comuns, Requirement: Persistência do tema, Scenario: Armazenamento indisponível, Scenario: Automático segue o sistema, Scenario: Escolha persiste (+4 more)

### Community 3 - "Tasks"
Cohesion: 0.15
Nodes (12): Purpose, Requirement: Escolha de tema, Requirement: Paleta e medidas comuns, Requirement: Persistência do tema, Requirements, Scenario: Armazenamento indisponível, Scenario: Automático segue o sistema, Scenario: Escolha persiste (+4 more)

### Community 4 - "genova-church-ui — Instruções para Agentes de IA"
Cohesion: 0.11
Nodes (16): Comandos, Convenções, Fluxo de especificação, genova-church-ui — Instruções para Agentes de IA, Propósito, Regras de operação, Restrições, Stack (+8 more)

### Community 5 - "Proposal"
Cohesion: 0.18
Nodes (10): ADDED Requirements, Purpose, Requirement: Identidade e tema no layout, Requirement: Item ativo, Requirement: Navegação responsiva, Scenario: Celular, Scenario: Desktop, Scenario: Subpágina (+2 more)

### Community 6 - "ADDED Requirements"
Cohesion: 0.18
Nodes (10): 0. Branch, 1. Pacote e tema, 2. Componentes, 3. Layout e consumidor, 4. Testes finais, 5. Pré-PR, 6. PR, 7. Release (+2 more)

### Community 7 - "genova-church-ui"
Cohesion: 0.16
Nodes (14): Button(), ButtonProps, VARIANTS, Card(), DateCard(), DateCardProps, MONTHS, LoadingScreen() (+6 more)

### Community 8 - "Design"
Cohesion: 0.18
Nodes (10): app-layout Specification, Purpose, Requirement: Identidade e tema no layout, Requirement: Item ativo, Requirement: Navegação responsiva, Requirements, Scenario: Celular, Scenario: Desktop (+2 more)

### Community 9 - "package.json"
Cohesion: 0.11
Nodes (17): exports, ./tokens.css, files, name, peerDependencies, next, react, react-dom (+9 more)

### Community 10 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 11 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint, eslint-config-next, jsdom, next, @playwright/test, react, react-dom (+9 more)

### Community 12 - "devDependencies"
Cohesion: 0.12
Nodes (16): dependencies, next, react, react-dom, devDependencies, tailwindcss, @tailwindcss/turbopack, @types/node (+8 more)

### Community 13 - "AppLayout.tsx"
Cohesion: 0.20
Nodes (9): AppLayout(), AppLayoutProps, isActive(), Navigation(), NavItem, NavList(), Placement, STYLES (+1 more)

### Community 14 - "ThemeSelector.tsx"
Cohesion: 0.25
Nodes (7): getTheme(), setTheme(), Theme, OPTIONS, subscribe(), ThemeSelector(), listeners

### Community 15 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, esModuleInterop, isolatedModules, jsx, lib, module, moduleResolution, noEmit (+4 more)

### Community 17 - "layout.tsx"
Cohesion: 0.40
Nodes (3): alata, instrumentSans, navItems

### Community 18 - "setup.mjs"
Cohesion: 0.50
Nodes (3): cwd, removeTarballs(), tarballs()

### Community 26 - "Proposal"
Cohesion: 0.25
Nodes (7): Capabilities, Impact, Modified Capabilities, New Capabilities, Proposal, What Changes, Why

### Community 27 - "ADDED Requirements"
Cohesion: 0.25
Nodes (7): ADDED Requirements, Purpose, Requirement: Contrato documentado, Requirement: Instalação por tag, Scenario: App novo instala o kit, Scenario: Instalação sem consultar o código, Spec Delta

### Community 28 - "kit-distribution Specification"
Cohesion: 0.25
Nodes (7): kit-distribution Specification, Purpose, Requirement: Contrato documentado, Requirement: Instalação por tag, Requirements, Scenario: App novo instala o kit, Scenario: Instalação sem consultar o código

### Community 29 - "Design"
Cohesion: 0.33
Nodes (5): Context, Decisions, Design, Goals / Non-Goals, Risks / Trade-offs

## Knowledge Gaps
- **158 isolated node(s):** `name`, `version`, `private`, `type`, `./tokens.css` (+153 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **Why does `ThemeSelector()` connect `ThemeSelector.tsx` to `AppLayout.tsx`, `genova-church-ui`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _158 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ADDED Requirements` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `ADDED Requirements` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `genova-church-ui — Instruções para Agentes de IA` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._