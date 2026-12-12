import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getTheme, setTheme, THEME_KEY, THEME_SCRIPT } from "../../src/theme";
import { ThemeSelector } from "../../src/ThemeSelector";

let systemDark = false;
let listeners: (() => void)[] = [];
const root = document.documentElement;
const runScript = () => new Function(THEME_SCRIPT)();

function setSystemDark(value: boolean) {
  systemDark = value;
  listeners.forEach((listener) => listener());
}

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

beforeEach(() => {
  systemDark = false;
  listeners = [];
  vi.stubGlobal("localStorage", memoryStorage());
  vi.stubGlobal("matchMedia", () => ({
    get matches() {
      return systemDark;
    },
    addEventListener: (_: string, listener: () => void) => listeners.push(listener),
  }));
  root.className = "";
  delete root.dataset.theme;
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("ThemeScript", () => {
  it("usa Automático por padrão e segue o sistema", () => {
    systemDark = true;
    runScript();
    expect(getTheme()).toBe("system");
    expect(root.classList.contains("dark")).toBe(true);

    setSystemDark(false);
    expect(root.classList.contains("dark")).toBe(false);
  });

  it("aplica a escolha salva e ignora o sistema", () => {
    localStorage.setItem(THEME_KEY, "dark");
    runScript();
    setSystemDark(false);
    expect(root.classList.contains("dark")).toBe(true);
  });

  it("trata valor desconhecido como Automático", () => {
    localStorage.setItem(THEME_KEY, "azul");
    runScript();
    expect(getTheme()).toBe("system");
  });

  it("funciona com o armazenamento bloqueado", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("bloqueado");
      },
      setItem: () => {
        throw new Error("bloqueado");
      },
    });
    runScript();
    expect(() => setTheme("dark")).not.toThrow();
    setSystemDark(false);
    expect(root.classList.contains("dark")).toBe(true);
  });
});

describe("ThemeSelector", () => {
  it("marca a escolha atual, troca o tema e persiste", async () => {
    runScript();
    render(<ThemeSelector />);
    const auto = screen.getByRole("button", { name: "Automático" });
    const dark = screen.getByRole("button", { name: "Escuro" });
    expect(auto.getAttribute("aria-pressed")).toBe("true");

    await userEvent.click(dark);
    expect(dark.getAttribute("aria-pressed")).toBe("true");
    expect(root.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem(THEME_KEY)).toBe("dark");

    await userEvent.click(screen.getByRole("button", { name: "Claro" }));
    expect(root.classList.contains("dark")).toBe(false);
  });
});
