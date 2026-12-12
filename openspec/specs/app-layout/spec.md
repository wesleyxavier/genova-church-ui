# app-layout Specification

## Purpose

Definir a casca de navegação responsiva que todos os apps da suíte usam.

## Requirements

### Requirement: Navegação responsiva
O layout SHALL exibir menu lateral a partir de 1024 px de largura e barra inferior abaixo disso.

#### Scenario: Desktop
- **WHEN** a tela tem 1280 px de largura
- **THEN** o menu lateral aparece e a barra inferior não aparece

#### Scenario: Celular
- **WHEN** a tela tem 375 px de largura
- **THEN** a barra inferior aparece, o menu lateral não aparece e o fim do conteúdo não fica coberto

### Requirement: Item ativo
O layout SHALL marcar como ativo o item de navegação da página atual, inclusive para tecnologia assistiva.

#### Scenario: Subpágina
- **WHEN** o usuário abre uma subpágina de um item do menu
- **THEN** o item continua ativo e o item inicial não fica ativo

### Requirement: Identidade e tema no layout
O layout SHALL exibir o nome do app, "App para igreja - foco Ipb" e o seletor de tema nas duas larguras.

#### Scenario: Trocar tema no celular
- **WHEN** o usuário está em uma tela de 375 px
- **THEN** o seletor de tema está visível e troca o tema
