# ui-components Specification

## Purpose

Definir os componentes mínimos de tela que os apps da suíte compartilham, com comportamento acessível.

## Requirements

### Requirement: Cards
O kit SHALL fornecer um card simples e um card com data, que destaca dia e mês ao lado do conteúdo.

#### Scenario: Data sem deslocamento de fuso
- **WHEN** o card recebe a data `2026-12-15` em qualquer fuso
- **THEN** o card mostra o dia 15 e o mês em português

### Requirement: Etiqueta de status
O kit SHALL fornecer uma etiqueta com os tons neutro, sucesso, atenção, perigo e informação, sempre com texto.

#### Scenario: Status legível sem cor
- **WHEN** a etiqueta é exibida
- **THEN** o texto informa o status sem depender da cor

### Requirement: Botão
O kit SHALL fornecer botão principal e secundário, com estado desabilitado e foco visível.

#### Scenario: Botão desabilitado
- **WHEN** o usuário aciona um botão desabilitado
- **THEN** nenhuma ação ocorre

### Requirement: Campo de busca
O kit SHALL fornecer um campo de busca com nome acessível e que avisa o app a cada alteração do texto.

#### Scenario: Digitação
- **WHEN** o usuário digita no campo
- **THEN** o app recebe o texto atual

### Requirement: Tela de carregamento
O kit SHALL fornecer uma tela de carregamento anunciada por leitor de tela.

#### Scenario: Carregamento anunciado
- **WHEN** a tela de carregamento é exibida
- **THEN** o leitor de tela anuncia "Carregando"
