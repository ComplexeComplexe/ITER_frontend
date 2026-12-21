import type { Locale } from "../i18n";
import { calculations, isCalculation, formatValue, type WorkshopId } from "../glossary-workshop";
import { workshopCopy, workshopLabels, workshopPath } from "./glossary-workshops";
import { getGlossaryEntryContent } from "./glossary-entries";
import { editorialText } from "./editorial-text";
import { PAGE_REVISIONS } from "./page-revisions";

const site = "https://www.iteradvisors.com";

export function exportWorkshop(id: WorkshopId, locale: Locale) {
  const { labels, heading, example, tip, more, related, source, url } = workshopCopy(id, locale);
  const path = workshopPath(id, locale);
  const entry = getGlossaryEntryContent("fr", id)!;
  const title = entry.h1;
  const definition = entry.sections[0].content[0];
  const t = workshopLabels[locale];
  const lines = [
    "# " + (locale === "fr" ? title : editorialText(title, locale)), "",
    `[Iter Advisors](${site + path}) · ${PAGE_REVISIONS[path]}`, "",
    locale === "fr" ? definition : editorialText(definition, locale), "",
    "## " + heading, "", "**" + t.case + ".** " + example, "",
  ];
  if (isCalculation(id)) {
    const {fields, units, solve} = calculations[id];
    lines.push(`| ${t.settings} | ${t.value} |`, "| --- | ---: |");
    fields.forEach(([v, , , , unit], i) => lines.push(`| ${labels[i]} | ${formatValue(locale, unit, v)} |`));
    lines.push("", `| ${t.result} | ${t.value} |`, "| --- | ---: |");
    solve(fields.map(f => f[0])).forEach((n, i) =>
      lines.push(`| ${labels[fields.length+i]} | ${formatValue(locale, units[i], n)} |`));
  } else {
    lines.push(`| ${t.choice} | ${t.action} |`, "| --- | --- |");
    for (let i = 0; i < labels.length; i += 2) lines.push(`| ${labels[i]} | ${labels[i+1]} |`);
  }
  return [...lines, "", tip, "", `[${more}](${site + related})`, "", `[${source}](${url})`, ""].join("\n");
}
