import { afterEach, describe, expect, it } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { getGlossaryContent } from "@/lib/content/glossary";
import { getReviewedCases } from "@/lib/content/documented-case-locales";
import { demoCopy, demoIds } from "@/lib/content/lab-demos";
import LabDemos from "../LabDemos";
import CaseDirectory from "../CaseDirectory";
import GlossaryLetterIndex from "../../GlossaryLetterIndex";

afterEach(() => {
  cleanup();
  history.replaceState(null, "", "/");
});

describe.each(["fr", "en", "es"] as const)("Resource journeys in %s", locale => {
  it("finds terms, clears filters and preserves guide-only matches", () => {
    const terms = getGlossaryContent(locale).terms;
    expect(new Set(terms.map(t => t.slug)).size).toBe(16);
    expect(terms.map(t => t.definition).join(" ")).not.toMatch(/\*\*|\]\(/);
    render(<GlossaryLetterIndex terms={terms} locale={locale} guides={[{href:"/guide",title:"Forecasting"}]} />);
    const query = screen.getByRole("searchbox");
    fireEvent.change(query, {target:{value:"sAfE"}});
    expect(screen.getByRole("heading", {name:/SAFE/})).toBeTruthy();
    fireEvent.change(query, {target:{value:"forecasting"}});
    expect(screen.getByRole("link",{name:"Forecasting"})).toBeTruthy();
    fireEvent.change(query, {target:{value:""}});
    fireEvent.click(screen.getByRole("button",{name:"E"}));
    expect(screen.getByText("EBITDA")).toBeTruthy();
    expect((query as HTMLInputElement).value).toBe("");
  });

  it("lists four localized cases and excludes the current one on detail pages", () => {
    const {container,rerender} = render(<CaseDirectory locale={locale} />);
    const links = screen.getAllByRole("link");
    const list = JSON.parse(container.querySelector("script")!.textContent!).mainEntity.itemListElement;
    expect(links).toHaveLength(4);
    expect(list.map((item:{url:string}) => item.url)).toEqual(links.map(a => "https://www.iteradvisors.com"+a.getAttribute("href")));
    for (const c of getReviewedCases(locale)) {
      rerender(<CaseDirectory locale={locale} current={c.company} />);
      expect(screen.getAllByRole("link")).toHaveLength(3);
      expect(container.querySelector("script")).toBeNull();
      expect(screen.queryByText(c.company)).toBeNull();
    }
  });

  it("offers a relevant next step for each simulation", () => {
    const steps = demoIds.map(id => ({href:"/service/"+id,label:"Next "+id}));
    render(<LabDemos locale={locale} t={demoCopy[locale]} links={demoIds.map(id => "#"+id)} nextSteps={steps} />);
    const tabs = screen.getAllByRole("button").slice(0,4);
    steps.forEach((s,i) => {
      fireEvent.click(tabs[i]);
      expect(screen.getByRole("link",{name:s.label}).getAttribute("href")).toBe(s.href);
    });
  });
});
