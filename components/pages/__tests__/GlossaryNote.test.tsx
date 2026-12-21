import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import GlossaryNote, { glossaryNotes } from "@/components/GlossaryNote";
import { parityHref } from "@/lib/locale-route-map";
import sitemap from "@/app/sitemap";

describe("Contextual glossary links", () => {
  it("keeps all links in the source language and in the sitemap", async () => {
    const paths = new Set((await sitemap()).map(item => new URL(item.url).pathname));
    for (const locale of ["fr", "en", "es"] as const) {
      const prefix = { fr: "/ressources/glossaire/", en: "/en/resources/glossary/", es: "/es/recursos/glosario/" }[locale];
      const targets: string[] = [];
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
          targets.push(href);
        }
      }
      expect(new Set(targets).size).toBe(targets.length);
      expect(targets.length).toBeGreaterThanOrEqual(42);
    }
  });
});
