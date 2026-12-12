# Tasks

Commit, push, PR, merge e tag exigem "sim" explícito do usuário a cada execução.

## 0. Branch

- [ ] 0.1 Confirmar o commit inicial, a branch `develop` e o `origin`; verificar com `git branch -a` e `git remote -v`
- [ ] 0.2 Criar o worktree `worktrees/feature/ui-kit-foundation` a partir de `develop` (skill `openspec-worktree`); verificar com `git worktree list`
- [ ] 0.3 Levar esta pasta de mudança para o worktree; verificar com `openspec validate ui-kit-foundation --strict`

## 1. Pacote e tema

- [ ] 1.1 Configurar `package.json` (`exports`, `peerDependencies`), TypeScript, ESLint e Vitest; verificar com um teste de fumaça verde
- [ ] 1.2 Criar `tokens.css` com paleta, medidas, fontes e movimento reduzido; verificar com teste que compara os valores com a tabela do PRD §3
- [ ] 1.3 Criar `ThemeScript` e `ThemeSelector`; verificar com testes de padrão, persistência, valor inválido, armazenamento bloqueado e mudança do sistema
- [ ] 1.4 Commit e push do grupo (após autorização)

## 2. Componentes

- [ ] 2.1 Criar `Button`, `Card` e `DateCard`; verificar com testes de desabilitado, foco e data sem deslocamento de fuso
- [ ] 2.2 Criar `StatusTag`, `SearchField` e `LoadingScreen`; verificar com testes de texto, nome acessível e anúncio
- [ ] 2.3 Commit e push do grupo (após autorização)

## 3. Layout e consumidor

- [ ] 3.1 Criar `AppLayout`; verificar com testes de item ativo, subpágina e `aria-current`
- [ ] 3.2 Criar `tests/consumer` com Next.js 16.5.0 e `basePath`; verificar com `next build` sem erro
- [ ] 3.3 Adicionar Playwright; verificar 1280 px, 375 px, tema após recarregar e classes do kit geradas
- [ ] 3.4 Commit e push do grupo (após autorização)

## 4. Testes finais

- [ ] 4.1 Executar `npm run lint`, `npx tsc --noEmit`, `npm test` e `npm run test:e2e` na sessão atual, todos verdes

## 5. Pré-PR

- [ ] 5.1 Atualizar `README.md` (instalação e componentes) e `AGENTS.md`, e gravar a decisão no MemoryGraph; verificar o `README.md` contra `tests/consumer`
- [ ] 5.2 Rodar `graphify update .`, `git fetch` e `git merge origin/develop`, resolver conflitos e repetir 4.1

## 6. PR

- [ ] 6.1 Commit final, push e PR de `feature/ui-kit-foundation` para `develop` via GitHub (após autorização)

## 7. Release

- [ ] 7.1 Levar `develop` para `main` (após autorização); verificar com os testes de 4.1 em `main`
- [ ] 7.2 Criar e enviar a tag `v0.1.0` em `main` (após autorização); verificar com `git ls-remote --tags origin`
- [ ] 7.3 Instalar `github:wesleyxavier/genova-church-ui#v0.1.0` em uma pasta temporária e repetir o build do consumidor

## Workflow follow-up

- Arquivar a mudança com `/openspec-archive-change` e limpar o worktree.
