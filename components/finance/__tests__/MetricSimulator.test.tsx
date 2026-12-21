import { afterEach, describe, expect, it } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { models, comparison, euros } from "@/lib/metric-model";
import { metrics, metricPaths, metricSlug, findMetric } from "@/lib/content/metric-routes";
import { exportMetric, metricFile } from "@/lib/content/metric-files";
import { parityHref } from "@/lib/locale-route-map";
import MetricSimulator from "../MetricSimulator";

afterEach(cleanup);

it("distinguishes lower receivables from a higher break-even target", () => {
  expect(comparison("dso", [3600000,55,45])).toEqual([550000,450000,-100000]);
  expect(comparison("dso", [3600000,0,0])).toEqual([0,0,0]);
  expect(comparison("breakeven", [30000,40,4000])).toEqual([75000,85000,10000]);
  expect(comparison("breakeven", [30000,40,0])).toEqual([75000,75000,0]);
});

describe.each(["fr","en","es"] as const)("Metric cards in %s",locale=>{
  it.each(metrics)("uses the same text, routes and figures for %s", id=>{
    const route = metricPaths[id];
    expect(findMetric(metricSlug(id,locale),locale)).toBe(id);
    expect(parityHref(route.fr,locale)).toBe(route[locale]);
    const md = exportMetric(id,locale);
    const file = metricFile(id,locale);
    expect(md).toContain(file.headline);
    expect(md).toContain(file.detail);
    expect(md).toContain(route[locale]);
    const {container}=render(<MetricSimulator id={id} locale={locale}/>);
    if (id === "breakeven") {
      expect(screen.getAllByRole("slider")[1].getAttribute("aria-valuetext")).toBe(locale === "en" ? "40%" : "40 %");
    }
    const initial = comparison(id,models[id].defaults).map(n=>euros(locale).format(n));
    expect([...container.querySelectorAll("td")].map(cell=>cell.textContent?.replace(/^\+/,""))).toEqual(initial);
    initial.forEach(amount=>expect(md).toContain(amount));
    const slider = screen.getAllByRole("slider")[2];
    fireEvent.change(slider,{target:{value:"0"}});
    expect(container.querySelector("td[aria-live]")?.textContent).not.toContain(initial[2]);
    fireEvent.click(screen.getByRole("button"));
    expect(container.querySelector("td[aria-live]")?.textContent).toContain(initial[2]);
  });
});
