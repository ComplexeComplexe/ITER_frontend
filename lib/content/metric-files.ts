import { readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import type { Locale } from "../i18n";
import { comparison, euros, models } from "../metric-model";
import { metricPaths, revision, type Metric } from "./metric-routes";

const site = "https://www.iteradvisors.com";
export const sources = {
  dso: ["Banque de France", "https://www.banque-france.fr/index.php/system/files/2024-10/BDF254_4_Delais_paiements_web.pdf#page=15"],
  breakeven: ["Bpifrance Création", "https://bpifrance-creation.fr/seuil-rentabilite"],
};

export function metricFile(id: Metric, locale: Locale) {
  const path = join(process.cwd(),"lib/content/metrics",id+"."+locale+".md");
  const {data,content} = matter(readFileSync(path,"utf8"));
  const [intro,...rest] = content.trim().split("\n## ");
  if (!rest.length || ![data.name,data.title,data.summary,data.headline].every(x=>typeof x==="string"&&x.trim())) {
    throw new Error("Missing metric fields in "+path);
  }
  return { name:String(data.name), title:String(data.title), headline:String(data.headline),
    summary:String(data.summary), intro, detail:"## "+rest.join("\n## ") };
}

export function exportMetric(id: Metric, locale: Locale) {
  const {intro,detail,headline,summary} = metricFile(id,locale);
  const model = models[id], labels=model[locale];
  const money = euros(locale);
  const example = {fr:"Exemple fictif",en:"Illustrative example",es:"Ejemplo ficticio"}[locale];
  return ["# "+headline, "[Iter Advisors]("+site+metricPaths[id][locale]+") · "+revision,summary,intro,
    ["| "+example+" | EUR |","| --- | ---: |",
    ...comparison(id,model.defaults).map((v,i)=>"| "+labels[i+3]+" | "+money.format(v)+" |")].join("\n"),
    detail, "["+sources[id][0]+"]("+sources[id][1]+")"].join("\n\n")+"\n";
}
