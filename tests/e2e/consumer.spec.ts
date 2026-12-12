import { expect, test, type Page } from "@playwright/test";

const sidebar = (page: Page) => page.getByRole("navigation", { name: "Navegação principal" });
const bottomBar = (page: Page) => page.getByRole("navigation", { name: "Navegação móvel" });
const darkButton = (page: Page) => page.getByRole("button", { name: "Escuro" });
const html = (page: Page) => page.locator("html");

let errors: string[];

test.beforeEach(({ page }) => {
  errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
});

test.afterEach(() => {
  expect(errors).toEqual([]);
});

test("desktop mostra o menu lateral com as classes do kit geradas", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/members");
  await expect(sidebar(page)).toBeVisible();
  await expect(bottomBar(page)).toBeHidden();
  await expect(page.locator("aside")).toHaveCSS("width", "240px");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(245, 245, 239)");
  await expect(page.locator("main time").first()).toHaveCSS("border-radius", "14px");
  await expect(page.getByRole("button", { name: "Último botão" })).toHaveCSS("background-color", "rgb(16, 63, 53)");
  await expect(page.getByRole("heading", { name: "Membros" })).toHaveCSS("font-family", /Alata/);
});

test("celular mostra a barra inferior sem cobrir o fim do conteúdo", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/members");
  await expect(bottomBar(page)).toBeVisible();
  await expect(sidebar(page)).toBeHidden();
  await expect(darkButton(page)).toBeVisible();

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const last = await page.getByRole("button", { name: "Último botão" }).boundingBox();
  const bar = await bottomBar(page).boundingBox();
  expect(last!.y + last!.height).toBeLessThanOrEqual(bar!.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("subpágina mantém só o próprio item ativo", async ({ page }) => {
  await page.goto("/members/sub");
  const current = sidebar(page).locator('[aria-current="page"]');
  await expect(current).toHaveCount(1);
  await expect(current).toContainText("Subpágina");
});

test("tema escuro persiste e é aplicado antes dos scripts do app", async ({ page }) => {
  await page.goto("/members");
  await darkButton(page).click();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(13, 23, 21)");

  // Sem os bundles, só o script do <head> pode aplicar o tema.
  await page.route("**/*.js", (route) => route.fulfill({ body: "", contentType: "text/javascript" }));
  await page.reload();
  await expect(html(page)).toHaveClass(/\bdark\b/);
});

test("Automático acompanha a mudança do sistema", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/members");
  await expect(html(page)).not.toHaveClass(/\bdark\b/);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(html(page)).toHaveClass(/\bdark\b/);
});

test("troca o tema com o armazenamento bloqueado", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("bloqueado");
      },
    });
  });
  await page.goto("/members");
  await darkButton(page).click();
  await expect(html(page)).toHaveClass(/\bdark\b/);
});

test("movimento reduzido desliga a animação", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/members");
  await expect(page.locator('main [role="status"] [aria-hidden]')).toHaveCSS("animation-duration", "1e-05s");
});
