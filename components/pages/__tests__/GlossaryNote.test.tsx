import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import GlossaryNote, { glossaryNotes } from "@/components/GlossaryNote";
import { parityHref } from "@/lib/locale-route-map";
import sitemap from "@/app/sitemap";
import { metricPaths, type Metric } from "@/lib/content/metric-routes";

// The 35 priority queries span 24 concepts. Keep the same editorial paths in every locale.
const priorityMetrics: Metric[] = [
  "arpu", "caf", "cap-table", "capex", "contribution", "current", "day", "deferred",
  "dpo", "dscr", "fcf", "fte", "fund", "gross", "interest", "marginal", "markup",
  "op", "payroll", "recon", "roic", "safety", "stock", "unit",
];

describe("Contextual glossary links", () => {
  it("keeps all links in the source language and in the sitemap", async () => {
    const paths = new Set((await sitemap()).map(item => new URL(item.url).pathname));
    for (const locale of ["fr", "en", "es"] as const) {
      const prefix = { fr: "/ressources/glossaire/", en: "/en/resources/glossary/", es: "/es/recursos/glosario/" }[locale];
      const sources = new Map<string, Set<string>>();
      for (const source of Object.keys(glossaryNotes)) {
        const path = parityHref(source, locale);
        expect(paths.has(path), path).toBe(true);
        const doc = document.createElement("div");
        doc.innerHTML = renderToStaticMarkup(<GlossaryNote path={path} locale={locale} />);
        const links = doc.querySelectorAll("a");
        expect(links.length, path).toBeGreaterThan(0);
        for (const a of links) {
          const href = a.getAttribute("href")!;
          expect(href.startsWith(prefix), href).toBe(true);
          expect(paths.has(href), href).toBe(true);
          expect(a.textContent?.trim()).toBeTruthy();
          const incoming = sources.get(href) ?? new Set<string>();
          expect(incoming.has(path), path + " links twice to " + href).toBe(false);
          incoming.add(path);
          sources.set(href, incoming);
        }
      }
      expect(sources.size).toBeGreaterThanOrEqual(72);
      for (const id of priorityMetrics) {
        const target = metricPaths[id][locale];
        expect(sources.get(target)?.size ?? 0, target).toBeGreaterThanOrEqual(2);
      }
    }
  });
});
