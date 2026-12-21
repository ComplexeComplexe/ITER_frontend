import { describe, it, expect } from "vitest";
import { calculations, isCalculation, maximum, type WorkshopId } from "../glossary-workshop";
import { findWorkshop, workshopCopy, workshopPath } from "../content/glossary-workshops";
import { exportWorkshop } from "../content/workshop-markdown";
import { getGlossaryPages } from "../content/glossary-entries";
import { findMetric } from "../content/metric-routes";
import { locales } from "../i18n";

describe("Existing glossary workshops", () => {
  const cases = getGlossaryPages("fr");
  for (const {slug} of cases) for (const locale of locales) {
    it(`keeps ${slug} local and exports its worked example in ${locale}`, () => {
      const id = slug as WorkshopId;
      const path = workshopPath(id, locale);
      const file = path.split("/").at(-1)!;
      expect(findWorkshop(file, locale)).toBe(id);
      expect(findMetric(file, locale)).toBeUndefined();
      const copy = workshopCopy(id, locale);
      const md = exportWorkshop(id, locale);
      expect(md).toContain(copy.heading);
      expect(md).toContain(copy.example);
      expect(md).toContain(copy.url);
      expect(md).toContain(copy.related);
      expect(md).not.toMatch(/undefined|NaN|Infinity/);
      expect(copy.labels).toHaveLength(isCalculation(id) ? calculations[id].fields.length + 3 : 6);
      copy.labels.forEach(label => expect(md).toContain(label));
      if (locale !== "fr") expect(copy.heading).not.toEqual(workshopCopy(id, "fr").heading);
    });
  }
  it("reconciles all nine initial scenarios", () => {
    const expected = {
      "besoin-fonds-roulement-bfr":70000, ebitda:100000, "cac-ltv":5,
      "cash-burn-runway":8, "arr-mrr":120000, "churn-rate":4,
      "run-rate":840000, "bspce-bsa":100/11, "controle-de-gestion":-1400,
    };
    for (const [id, model] of Object.entries(calculations)) {
      expect(model.solve(model.fields.map(field => field[0]))[2]).toBeCloseTo(expected[id as keyof typeof expected]);
    }
  });
  it("keeps undefined lifetimes and runways out of the results", () => {
    expect(calculations["cac-ltv"].solve([100,2,10,0])).toEqual([50,null,null]);
    expect(calculations["cash-burn-runway"].solve([120,50,50])[2]).toBeNull();
    expect(calculations["cash-burn-runway"].solve([120,50,80])[2]).toBeNull();
    expect(calculations["cash-burn-runway"].solve([0,50,20])[2]).toBe(0);
    expect(maximum("run-rate",1,[3000,0])).toBe(3000);
    expect(maximum("churn-rate",1,[4,0])).toBe(4);
  });
});
