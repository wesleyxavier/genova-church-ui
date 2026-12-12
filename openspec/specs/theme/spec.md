# theme Specification

## Purpose

Definir a identidade visual comum da suíte e a escolha de tema compartilhada entre apps da mesma origem.

## Requirements

### Requirement: Paleta e medidas comuns
O kit SHALL fornecer a paleta clara e escura, os espaçamentos 4/8/12/16/24 px, cantos de 14 px e animações de 0,18 s da §3 do PRD base.

#### Scenario: Tema escuro aplicado
- **WHEN** o tema escuro está ativo
- **THEN** fundo, cards e texto usam os valores escuros da paleta

#### Scenario: Movimento reduzido
- **WHEN** o sistema pede redução de movimento
- **THEN** os componentes não animam

### Requirement: Escolha de tema
O kit SHALL oferecer os temas Automático, Claro e Escuro, com Automático como padrão.

#### Scenario: Automático segue o sistema
- **WHEN** o tema é Automático e o sistema muda para escuro com o app aberto
- **THEN** o app passa a usar o tema escuro

#### Scenario: Valor desconhecido salvo
- **WHEN** o armazenamento contém um valor diferente de `light`, `dark` ou `system`
- **THEN** o app usa o tema Automático

### Requirement: Persistência do tema
O kit SHALL guardar a escolha na chave `genova-theme` do `localStorage` e aplicá-la antes da primeira pintura.

#### Scenario: Escolha persiste
- **WHEN** o usuário escolhe Escuro e recarrega a página
- **THEN** o app continua escuro, sem piscar o tema claro

#### Scenario: Armazenamento indisponível
- **WHEN** o navegador bloqueia o armazenamento local
- **THEN** a troca de tema funciona até o recarregamento, sem erro
