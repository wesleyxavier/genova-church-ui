// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("../../src/tokens.css", import.meta.url), "utf8");

// Tabela da §3 do PRD base: [token, claro, escuro].
const PRD: [string, string, string][] = [
  ["brand", "#0d4b3b", "#10231e"],
  ["green", "#103f35", "#8bd5b5"],
  ["accent", "#247a67", "#8bd5b5"],
  ["accent-soft", "#e7f2eb", "#294d3e"],
  ["gold", "#c99524", "#e5bd55"],
  ["cream", "#f5f5ef", "#0d1715"],
  ["surface", "#ffffff", "#172722"],
  ["surface-subtle", "#f0f4ef", "#22382f"],
  ["ink", "#17352d", "#f1f6f2"],
  ["muted", "#52645b", "#bdcec4"],
  ["line", "#dae3da", "#365348"],
  ["success", "#2f7d5c", "#83d2a7"],
  ["success-bg", "#e2efe5", "#1e3b30"],
  ["warning", "#8b6713", "#f0cb6b"],
  ["warning-bg", "#fff2cf", "#3c321c"],
  ["danger", "#b42318", "#ff9d91"],
  ["danger-bg", "#fde9e7", "#472723"],
  ["info", "#27617a", "#8bc9e2"],
  ["info-bg", "#e5f0f4", "#1c3641"],
  ["focus", "#75b99d", "#9bdcbc"],
];

const block = (selector: string) => css.split(`\n${selector} {`)[1].split("\n}")[0];

describe("tokens.css", () => {
  it.each(PRD)("define %s nos dois temas", (token, light, dark) => {
    expect(block(":root")).toContain(`--gc-${token}: ${light};`);
    expect(block(".dark")).toContain(`--gc-${token}: ${dark};`);
    expect(css).toContain(`--color-${token}: var(--gc-${token});`);
  });

  it("define medidas e movimento reduzido", () => {
    expect(css).toContain("--radius-card: 14px;");
    expect(css).toContain("--default-transition-duration: 180ms;");
    expect(css).toContain("prefers-reduced-motion: reduce");
  });
});
