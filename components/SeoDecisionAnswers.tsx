import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { parityHref } from '@/lib/locale-route-map';
import { getDafOffer } from '@/lib/content/daf-offer';
import blocks from '@/lib/content/seo-decision-answers.json';

type Block = { id: string; title: string; paragraphs: string[]; headers?: string[]; rows?: string[][]; links?: { href: string; label: string }[] };
export type DecisionTopic = keyof typeof blocks;

/** Native copy: do not send these answers through the legacy translation dictionary. */
export default function SeoDecisionAnswers({ topic, locale }: { topic: DecisionTopic; locale: Locale }) {
  const sections = (blocks[topic] as Partial<Record<Locale, Block[]>>)[locale];
  if (!sections) return null;
  const offer = getDafOffer(locale).price;
  return <div data-decision-topic={topic}>{sections.map(section => <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-border py-6">
    <h2 className="font-heading text-2xl font-bold mb-4">{section.title}</h2>
    {section.paragraphs.map(p => <p key={p} className="text-muted-foreground leading-relaxed mb-4">{p.replaceAll('{offer}', offer)}</p>)}
    {section.rows && <div className="overflow-x-auto my-5" role="region" aria-label={section.title} tabIndex={0}><table className="w-full text-sm text-left"><caption className="sr-only">{section.title}</caption><thead><tr>{section.headers?.map(h => <th scope="col" key={h} className="p-3 border-b border-border">{h}</th>)}</tr></thead><tbody>{section.rows.map(row => <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th scope="row" key={i} className="p-3 border-b border-border font-medium align-top">{cell}</th> : <td key={i} className="p-3 border-b border-border align-top">{cell}</td>)}</tr>)}</tbody></table></div>}
    {section.links && <ul className="flex flex-wrap gap-x-6 gap-y-3 my-4">{section.links.map(link => <li key={link.href}><Link className="text-iter-violet underline underline-offset-4" href={parityHref(link.href, locale)}>{link.label}</Link></li>)}</ul>}
  </section>)}</div>;
}
