# kit-distribution Specification

## Purpose

Definir como um app da suíte instala o UI kit em uma versão fixa e o compila junto com o próprio código.

## Requirements

### Requirement: Instalação por tag
O kit SHALL ser instalável como dependência git apontando para uma tag de versão.

#### Scenario: App novo instala o kit
- **WHEN** um app Next.js segue os passos do `README.md` e executa o build
- **THEN** o build termina sem erro e os componentes do kit aparecem com estilo

### Requirement: Contrato documentado
O `README.md` SHALL documentar a instalação, a configuração do app e cada componente exportado.

#### Scenario: Instalação sem consultar o código
- **WHEN** um desenvolvedor segue apenas o `README.md`
- **THEN** o app exibe o layout, o tema e as fontes do kit
