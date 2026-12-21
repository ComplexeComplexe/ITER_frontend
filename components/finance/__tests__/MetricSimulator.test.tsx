import { afterEach, describe, expect, it } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { models, comparison, resultText } from "@/lib/metric-model";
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
    expect(md).toContain(file.detail.replaceAll("](/", "](https://www.iteradvisors.com/"));
    expect(md).not.toContain("](/");
    expect(md).toContain(route[locale]);
    const {container}=render(<MetricSimulator id={id} locale={locale}/>);
    if (id === "breakeven") {
      expect(screen.getAllByRole("slider")[1].getAttribute("aria-valuetext")).toBe(locale === "en" ? "40%" : "40 %");
    }
    const initial = comparison(id,models[id].defaults).map((n,i)=>resultText(id,locale,n,i));
    expect([...container.querySelectorAll("td")].map(cell=>cell.textContent?.replace(/^\+/,""))).toEqual(initial);
    initial.forEach(amount=>expect(md).toContain(amount));
    expect(file.title.length).toBeLessThanOrEqual(60);
    expect(file.summary.length).toBeLessThanOrEqual(160);
    const index = id==="contribution" || models[id].defaults.length===2 ? 1 : 2;
    const slider = screen.getAllByRole("slider")[index];
    const changed = [...models[id].defaults];
    changed[index] = models[id].limits[index][0];
    fireEvent.change(slider,{target:{value:String(changed[index])}});
    const updated = resultText(id,locale,comparison(id,changed)[2],2);
    expect(updated).not.toBe(initial[2]);
    expect(container.querySelector("td[aria-live]")?.textContent?.replace(/^\+/,"")).toBe(updated);
    fireEvent.click(screen.getByRole("button"));
    expect(container.querySelector("td[aria-live]")?.textContent?.replace(/^\+/,"")).toBe(initial[2]);
  });
});

it("ties the worked examples to the displayed totals",()=>{
  const examples = {
    quick:[100000,125000,0.8],
    opmargin:[500000,60000,12],
    analytic:[60000,57000,3000],
    standard:[12000,13000,1000],
    deposit:[9000,14000,-5000],
    dilution:[60,36,24],
    safe:[4,3.2,0.8],
    payback:[900,112.5,8],
    closing:[4,2,6],
    matching:[5000,4600,400],
    creditline:[300000,275000,25000],
    absorption:[36,40,76],
    flex:[20800,21600,800],
    yearend:[1200000,1250000,50000],
    cohort:[180,135,75],
    equity:[5000000,900000,4100000],
    adjusted:[480000,35000,515000],
    targetwc:[450000,390000,-60000],
    sod:[11,6,2],
    trail:[100,8,92],
    netcash:[110000,38000,72000],
    leverage:[50000,35000,-15000],
    interest:[180000,60000,3],
    cutoff:[240000,229000,-11000],
    covenant:[1200000,1050000,150000],
    rolling:[1200000,1230000,30000],
    receivables:[135000,55000,80000],
    allocation:[14400,6000,-8400],
    discount:[1000,490,510],
    forty:[25,12,37],
    day:[800,600,75], convert:[50000,52000,2000], prepaid:[12000,3000,9000],
    accrued:[8000,8400,400], "cap-table":[100000,125000,64], fixed:[500,1000,1500],
    safety:[125000,100000,20], stock:[90000,150000,6], sensitivity:[20000,12000,8000],
    zero:[36000,29520,6480],
    payroll:[600000,36000,636000], fte:[10,9,1], caf:[40000,60000,25000],
    marginal:[12,14,400], op:[300000,310000,-10000], arpu:[300,700,30],
    earn:[1500000,100000,1600000], roic:[900000,1100000,8],
    deferred:[12000,3000,9000], current:[150000,100000,1.5],
    factoring:[100000,90000,89000], capex:[33600,36000,2400], unit:[10,20,30],
    vesting:[4800,3000,1800], fund:[140000,170000,-30000], markup:[100*40/60,40,40],
    gross:[200000,110000,45], dscr:[120000,100000,1.2], recon:[82000,81500,500],
    fcf:[180000,65000,115000],
    dpo:[250000,200000,-50000], ageing:[90000,30000,10000], cycle:[95,30,65],
    contribution:[2600,1600,-1000], variance:[1000,600,1600], committed:[1000,3000,-2000],
    nrr:[100000,105000,105], debt:[380000,400000,20000],
  };
  for (const id of Object.keys(examples) as Array<keyof typeof examples>) {
    expect(comparison(id,models[id].defaults)).toEqual(examples[id]);
  }
  expect(comparison("safety",[80000,100000])[2]).toBe(-25);
  expect(comparison("creditline",[300000,180000,140000])[2]).toBe(-20000);
  expect(comparison("absorption",[36,48000,2000,2])[2]).toBe(84);
  expect(comparison("flex",[8000,4,3200,20800])[2]).toBe(0);
  expect(comparison("yearend",[1200000,870000,330000])[2]).toBe(0);
  expect(comparison("cohort",[120,0,60])[2]).toBeCloseTo(66.67,2);
  expect(comparison("equity",[5000000,1200000,200000])[2]).toBe(4000000);
  expect(comparison("adjusted",[480000,40000,25000])[2]).toBe(495000);
  expect(comparison("targetwc",[3600000,-10,0])[0]).toBe(-100000);
  expect(comparison("sod",[9,4,0])[2]).toBe(0);
  expect(comparison("trail",[100,0,0])[2]).toBe(100);
  expect(comparison("zero",[100,110,30])[2]).toBe(-3600);
  expect(comparison("stock",[0,20000,10000])[2]).toBe(0);
  expect(comparison("day",[12000,15,20,6])[2]).toBe(100);
  expect(comparison("convert",[500000,0,10])[2]).toBe(0);
  expect([11,12,48,60].map(month=>comparison("vesting",[4800,48,month])[2])).toEqual([0,1200,4800,4800]);
  expect(comparison("recon",[85000,4000,1000,82000])[2]).toBe(0);
  expect(comparison("unit",[1000,20,50])[2]).toBe(40);
  expect(comparison("dscr",[95000,80000,20000])[2]).toBe(0.95);
  expect([300000,400000,700000].map(ebitda=>comparison("earn",[1500000,500000,ebitda,400000])[1])).toEqual([0,0,500000]);
  expect(comparison("fte",[4,3,75])).toEqual([7,6.25,0.75]);
  expect(comparison("deferred",[12000,12])).toEqual([12000,12000,0]);
  expect(comparison("roic",[100000,25,500000,1000000])[2]).toBe(10);
  expect(comparison("arpu",[30000,300,0])[2]).toBe(100);
  expect(comparison("marginal",[1800,1200,200,14])[2]).toBe(-200);
  expect(comparison("cycle",[10,5,30])[2]).toBe(-15);
  expect(comparison("debt",[50000,100000,0])[1]).toBe(-50000);
  expect(comparison("committed",[12000,9800,1200,3000])[2]).toBe(-2000);
  expect(comparison("variance",[100,50,90,55])).toEqual([-500,450,-50]);
  expect(comparison("nrr",[100000,10000,3000])[2]).toBe(93);
});
