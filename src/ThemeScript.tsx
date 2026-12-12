import { THEME_SCRIPT } from "./theme";

/** Coloque no `<head>` do layout raiz e use `suppressHydrationWarning` no `<html>`. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />;
}
