import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppLayout } from "../../src/AppLayout";

let pathname = "/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));
vi.mock("next/link", () => ({
  default: (props: React.ComponentProps<"a">) => <a {...props} />,
}));

afterEach(cleanup);

const items = [
  { href: "/", label: "Membros" },
  { href: "/aniversariantes", label: "Aniversariantes", badge: 3 },
];

function renderAt(path: string) {
  pathname = path;
  render(
    <AppLayout appName="Membros" navItems={items}>
      conteúdo
    </AppLayout>,
  );
  return screen.getAllByRole("navigation");
}

describe("AppLayout", () => {
  it("marca o item inicial nas duas navegações", () => {
    const navs = renderAt("/");
    expect(navs).toHaveLength(2);
    for (const nav of navs) {
      expect(within(nav).getByRole("link", { current: "page" }).textContent).toBe("Membros");
    }
  });

  it("mantém o item ativo na subpágina e não marca o inicial", () => {
    for (const nav of renderAt("/aniversariantes/12")) {
      const current = within(nav).getAllByRole("link", { current: "page" });
      expect(current).toHaveLength(1);
      expect(current[0].getAttribute("href")).toBe("/aniversariantes");
    }
  });

  it("mostra igreja e seletor de tema nas duas larguras", () => {
    renderAt("/");
    expect(screen.getAllByText("App para igreja - foco Ipb")).toHaveLength(2);
    expect(screen.getAllByRole("group", { name: "Tema" })).toHaveLength(2);
  });
});
