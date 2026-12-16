import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import BudgetExample from "../BudgetExample";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe.each(["fr", "en", "es"] as const)("Budget example %s", locale => {
  it("shows the balance before and after the invoice and copies the formulas", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(<BudgetExample locale={locale} />);
    const amounts = screen.getAllByRole("cell").map(td => Number(td.textContent?.replace(/\D/g, "")));
    expect(amounts).toEqual([50000,50000,31000,34000,12000,9000,7000,7000]);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("A1"));
    const [, before, after] = writeText.mock.calls[0][0].split("\n");
    expect(before.split("\t").slice(1)).toEqual(["50000","31000","12000","=B2-C2-D2","3000"]);
    expect(after.split("\t").slice(1,5)).toEqual(["=B2","=C2+F2","=D2-F2","=B3-C3-D3"]);
  });

  it("offers a manual copy if clipboard access is unavailable", async () => {
    vi.stubGlobal("navigator", {});
    render(<BudgetExample locale={locale} />);
    fireEvent.click(screen.getByRole("button"));
    expect((await screen.findByRole("textbox") as HTMLTextAreaElement).value).toContain("=B2-C2-D2");
  });
});
