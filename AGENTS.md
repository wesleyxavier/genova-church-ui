# genova-church-ui — Instruções para Agentes de IA

> Documentação para humanos: [README.md](README.md).
> Campos "A definir" devem ser preenchidos pelo dono do projeto. Não invente valores.

## Propósito
UI kit compartilhado da suíte Genova Church (App para igreja - foco Ipb): layout, tema, componentes mínimos e paleta usados por todos os apps.
Fonte das regras visuais: PRD `../docs/prd/genova-church.md` §3 e Spec 01 (fora deste repositório). As menções a Shell e Web Component no PRD estão desatualizadas.

## Stack
Biblioteca TSX sem etapa de build. React 19.3.1, Next.js 16.5.0 (`peerDependency`), TypeScript, Tailwind CSS 4.3.3, npm.
Os apps instalam por dependência git com tag e compilam com `transpilePackages`; o `@source` fica em `src/tokens.css`.

## Comandos
| Ação | Comando |
| ---- | ------- |
| Build | Não há (o app consumidor compila) |
| Testes | `npm test`, `npm run test:e2e`, `npm run typecheck`, `npm run lint` |
| Executar | Não se aplica |

## Regras de operação
1. **Regra Zero:** nunca presuma. Requisito ambíguo vira pergunta curta ao usuário.
2. **Autorização:** nunca `commit`, `push`, tag ou PR sem "sim" explícito do usuário na conversa.
3. **Nunca sobrescreva** arquivo existente sem perguntar.
4. **graphify:** com `graphify-out/graph.json` presente, consulte `graphify query "<pergunta>"` antes de varrer arquivos. Após alterar código, rode `graphify update .`.

## Fluxo de especificação
OpenSpec (`openspec/`).

## Convenções
- Next.js 16 tem mudanças incompatíveis com versões anteriores: consulte `node_modules/next/dist/docs/` antes de escrever código.
- Uma versão publicada é uma tag git `vX.Y.Z`. Nunca mova uma tag publicada.

## Restrições
- O kit não contém regra de negócio, acesso a dados nem código de um app específico.
- O kit não usa Shell nem Web Component.
- Doulos e Guia de Negócios são sistemas de terceiros: não integrar nem copiar código.
