# genova-church-ui

UI kit compartilhado da suíte Genova Church (App para igreja - foco Ipb): layout, tema, paleta e componentes mínimos.

Distribuído como código-fonte TSX, sem etapa de build. Requer Next.js 16.5, React 19.3 e Tailwind CSS 4.3.

## Instalação no app

```bash
npm install github:wesleyxavier/genova-church-ui#v0.1.0
```

A máquina de build precisa de acesso ao repositório.

### 1. `next.config.ts`

```ts
const nextConfig: NextConfig = {
  transpilePackages: ["genova-church-ui"],
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};
```

### 2. `app/globals.css`

```css
@import "tailwindcss";
@import "genova-church-ui/tokens.css";
```

A folha do kit já traz o `@source` dos componentes. O app não precisa declarar outro.

### 3. `app/layout.tsx`

```tsx
import { Alata, Instrument_Sans } from "next/font/google";
import { AppLayout, ThemeScript } from "genova-church-ui";
import "./globals.css";

const alata = Alata({ variable: "--font-alata", subsets: ["latin"], weight: "400" });
const instrumentSans = Instrument_Sans({ variable: "--font-instrument-sans", subsets: ["latin"] });

const navItems = [{ href: "/", label: "Membros", icon: "●" }];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${alata.variable} ${instrumentSans.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <AppLayout appName="Genova Membros" navItems={navItems}>
          {children}
        </AppLayout>
      </body>
    </html>
  );
}
```

## Componentes

| Componente | Props principais | Uso |
| --- | --- | --- |
| `AppLayout` | `appName`, `navItems`, `children` | Menu lateral a partir de 1024 px, barra inferior abaixo disso. Já inclui o `ThemeSelector` |
| `ThemeScript` | — | No `<head>`; aplica o tema antes da pintura |
| `ThemeSelector` | — | Automático, Claro e Escuro |
| `Card` | props de `div` | Cartão simples |
| `DateCard` | `date` (`AAAA-MM-DD`), `children` | Cartão com dia e mês em destaque |
| `StatusTag` | `tone`: `neutral`, `success`, `warning`, `danger`, `info` | Etiqueta de status |
| `Button` | `variant`: `primary`, `secondary`; props de `button` | `type="button"` por padrão |
| `SearchField` | `label`, `onValueChange`; props de `input` | Campo de busca (usar em componente client quando houver `onValueChange`) |
| `LoadingScreen` | — | Use em `app/loading.tsx` |

`navItems`: `{ href, label, icon?, badge? }`. `href` é o caminho interno, sem o `basePath`. `icon` é qualquer `ReactNode`; o kit não traz biblioteca de ícones.

## Tema e estilo

- A escolha fica em `localStorage`, chave `genova-theme` (`light`, `dark`, `system`). Padrão: `system`.
- Cores: `brand`, `green`, `accent`, `accent-soft`, `gold`, `gold-soft`, `cream`, `surface`, `surface-subtle`, `ink`, `muted`, `line`, `success`, `warning`, `danger`, `info` (com `-bg`) e `focus`. Exemplo: `bg-surface text-ink`. O tema escuro troca os valores sozinho.
- Espaçamento 4/8/12/16/24 px: classes `1`, `2`, `3`, `4` e `6` do Tailwind. Cantos de 14 px: `rounded-card`. Animação: 0,18 s.
- Fontes: `font-sans` (Instrument Sans) e `font-heading` (Alata).

## Desenvolvimento do kit

```bash
npm install
npm run lint
npm run typecheck
npm test
npm run test:e2e
```

`test:e2e` empacota o kit, instala em `tests/consumer`, gera o build e roda o Playwright na porta 3100. Na primeira vez, rode `npx playwright install chromium`.
