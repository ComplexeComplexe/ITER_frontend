import Link from 'next/link';
import { getToolBySlug } from '@/data/tools';
import { labChecks, labTools, type LabTool } from '@/lib/content/lab-tools';
import { IA_FINANCE_HUB } from '@/lib/content/ia-finance-references';
import { parityHref } from '@/lib/locale-route-map';
import type { Locale } from '@/lib/i18n';

const labels = {
  fr: ['Quels contrôles garder après automatisation ?', 'Fiches à consulter', 'LAB IA', 'Tester les contrôles du LAB IA sur des données fictives'],
  en: ['Which checks still need human judgement?', 'Related reviews', 'AI LAB', 'Try the AI LAB checks with sample data'],
  es: ['¿Qué controles requieren revisión tras automatizar el proceso?', 'Fichas relacionadas', 'LAB IA', 'Probar los controles del LAB IA con datos ficticios'],
} as const;
const linkClass = 'font-semibold text-iter-violet underline underline-offset-4';
const toolPath = (slug: LabTool, locale: Locale) => parityHref('/ressources/outils/' + slug, locale);
const hubPath = (locale: Locale) => parityHref(IA_FINANCE_HUB.href, locale);

export function LabDirectoryLink({locale}: {locale: Locale}) {
  return <Link className={linkClass + ' inline-block mt-5'} href={hubPath(locale) + '#automatisations'}>{labels[locale][3]}</Link>;
}

export function ToolExercise({slug, locale}: {slug: string; locale: Locale}) {
  if (!Object.hasOwn(labTools, slug)) return null;
  const item = labTools[slug as LabTool];
  const [question, answer, action] = item[locale];
  return <section id="automation" className="scroll-mt-28 border-b border-border py-8">
    <h2 className="font-heading text-2xl font-bold mb-4">{question}</h2>
    <p className="site-copy text-muted-foreground leading-relaxed">{answer}</p>
    <Link href={hubPath(locale) + '#' + item.target} className={linkClass + ' inline-block mt-4'}>{action} · {labels[locale][2]}</Link>
  </section>;
}

export function LabChecks({locale}: {locale: Locale}) {
  return <section id="automatisations" data-block-key="checks" className="scroll-mt-28">
    <h2 className="mb-2">{labels[locale][0]}</h2>
    {labChecks.map(item => <article key={item.id} id={item.id} className="scroll-mt-28 border-b border-border py-5 grid gap-3 md:grid-cols-[1fr_2fr] md:gap-8">
      <h3 className="font-heading text-xl font-bold">{item[locale][0]}</h3>
      <div>
        <p className="text-muted-foreground leading-relaxed">{item[locale][1]}</p>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-sm"><span>{labels[locale][1]}</span>
          {item.tools.map(slug => <Link key={slug} href={toolPath(slug, locale) + '#automation'} className={linkClass}>{getToolBySlug(slug)!.name}</Link>)}
        </p>
      </div>
    </article>)}
  </section>;
}
