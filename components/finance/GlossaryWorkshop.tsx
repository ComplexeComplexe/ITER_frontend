import type { Locale } from "@/lib/i18n";
import { hasWorkshop, workshopCopy, workshopLabels, workshopPath } from "@/lib/content/glossary-workshops";
import WorkshopControls from "./WorkshopControls";

export default function GlossaryWorkshop({ slug, locale }: { slug?: string; locale: Locale }) {
  if (!hasWorkshop(slug)) return null;
  const copy = workshopCopy(slug, locale);
  const t = workshopLabels[locale];
  const file = workshopPath(slug, locale).split("/").at(-1);
  return <section id="simulation" aria-labelledby="example-heading"
    className="scroll-mt-24 mb-9 rounded-2xl bg-muted/50 border border-border p-4 sm:p-7 space-y-5">
    <h2 id="example-heading" className="font-heading font-bold text-2xl">{copy.heading}</h2>
    <p className="leading-relaxed"><strong>{t.case}.</strong> {copy.example}</p>
    <WorkshopControls id={slug} locale={locale} labels={copy.labels}
      reset={t.reset} choice={t.choice} result={t.result} />
    <p className="leading-relaxed">{copy.tip}</p>
    <div className="flex flex-col items-start text-iter-violet underline-offset-4">
      <a className="underline py-3" href={copy.related}>{copy.more}</a>
      <a className="underline py-3" href={copy.url}>{copy.source}</a>
      <a className="underline py-3" download href={`/markdown/${locale}/${file}.md`}>{t.download}</a>
    </div>
  </section>;
}
