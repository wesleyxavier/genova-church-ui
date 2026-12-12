export type Theme = "light" | "dark" | "system";

export const THEME_KEY = "genova-theme";

/** Disparado em `window` quando a escolha de tema muda. */
export const THEME_EVENT = "genova-theme-change";

const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Script executado antes da primeira pintura. `<html data-theme>` guarda a escolha
 * da sessão, então a troca funciona mesmo com o `localStorage` bloqueado.
 */
export const THEME_SCRIPT = `(function(){
var root=document.documentElement;
var media=window.matchMedia("${DARK_QUERY}");
var saved;
try{saved=localStorage.getItem("${THEME_KEY}")}catch(e){}
root.dataset.theme=saved==="light"||saved==="dark"?saved:"system";
function apply(){var t=root.dataset.theme;root.classList.toggle("dark",t==="dark"||(t==="system"&&media.matches))}
apply();
media.addEventListener("change",apply);
})();`;

export function getTheme(): Theme {
  const value = document.documentElement.dataset.theme;
  return value === "light" || value === "dark" ? value : "system";
}

export function setTheme(theme: Theme): void {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle(
    "dark",
    theme === "dark" || (theme === "system" && window.matchMedia(DARK_QUERY).matches),
  );
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* armazenamento bloqueado: a escolha vale até o recarregamento */
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}
