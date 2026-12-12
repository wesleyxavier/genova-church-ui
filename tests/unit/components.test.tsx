import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button, Card, DateCard, LoadingScreen, SearchField, StatusTag } from "../../src";

afterEach(cleanup);

describe("Button", () => {
  it("não envia formulário por padrão e recebe foco", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Salvar</Button>);
    const button = screen.getByRole("button", { name: "Salvar" });
    expect(button.getAttribute("type")).toBe("button");

    await userEvent.tab();
    expect(document.activeElement).toBe(button);
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("não age quando desabilitado", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled variant="secondary" onClick={onClick}>
        Salvar
      </Button>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("cards", () => {
  it("Card mostra o conteúdo e aceita classes extras", () => {
    render(<Card className="extra">Conteúdo</Card>);
    expect(screen.getByText("Conteúdo").className).toContain("extra");
  });

  it.each(["America/Sao_Paulo", "Pacific/Kiritimati"])("DateCard não desloca o dia em %s", (zone) => {
    vi.stubEnv("TZ", zone);
    const { container } = render(<DateCard date="2026-12-15">Culto</DateCard>);
    expect(container.querySelector("time")?.textContent).toBe("15dez");
    vi.unstubAllEnvs();
  });

  it("DateCard omite o bloco de data inválida", () => {
    const { container } = render(<DateCard date="15/12/2026">Culto</DateCard>);
    expect(container.querySelector("time")).toBeNull();
    expect(screen.getByText("Culto")).toBeTruthy();
  });
});

describe("StatusTag, SearchField e LoadingScreen", () => {
  it("StatusTag informa o status por texto", () => {
    render(<StatusTag tone="danger">Cancelado</StatusTag>);
    expect(screen.getByText("Cancelado")).toBeTruthy();
  });

  it("SearchField tem nome acessível e entrega o texto", async () => {
    const onValueChange = vi.fn();
    render(<SearchField label="Buscar membro" onValueChange={onValueChange} />);
    await userEvent.type(screen.getByRole("searchbox", { name: "Buscar membro" }), "ana");
    expect(onValueChange).toHaveBeenLastCalledWith("ana");
  });

  it("LoadingScreen é anunciada", () => {
    render(<LoadingScreen />);
    expect(screen.getByRole("status").textContent).toBe("Carregando");
  });
});
