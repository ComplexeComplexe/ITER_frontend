import { PENNYLANE_ALTERNATIVE_PATHS } from '@/lib/content/pennylane-alternatives';
import Link from 'next/link';
import evidence from '@/data/toolFeatureEvidence.json';
import { getToolBySlug } from '@/data/tools';
import { toolReviews } from '@/data/toolReviews';
import { parityHref } from '@/lib/locale-route-map';
import type { Locale } from '@/lib/i18n';
const labels = {
  fr: { title: 'Fonctionnalités : ce qui est documenté', heads: ['Module ou fonction', 'Disponibilité', 'Périmètre à vérifier'], yes: 'Oui', partial: 'Partiel / selon offre', source: 'Documentation éditeur vérifiée le 3 décembre 2026', bank: 'Connectivité bancaire : confirmez les banques, le protocole, l’historique récupéré et les droits. Une API ou un export comptable ne prouve pas une connexion à toutes les banques.', compare: 'Comparer avant de choisir' },
  en: { title: 'Features: what is documented', heads: ['Module or feature', 'Availability', 'Scope to check'], yes: 'Yes', partial: 'Partial / plan-dependent', source: 'Vendor documentation checked on 3 December 2026', bank: 'Bank connectivity: confirm banks, protocol, available history and permissions. An API or accounting export does not prove connectivity with every bank.', compare: 'Compare before choosing' },
  es: { title: 'Funcionalidades documentadas', heads: ['Módulo o función', 'Disponibilidad', 'Alcance a verificar'], yes: 'Sí', partial: 'Parcial / según plan', source: 'Documentación del proveedor comprobada el 3 de diciembre de 2026', bank: 'Conectividad bancaria: confirme bancos, protocolo, histórico y permisos. Una API o exportación contable no prueba conexión con todos los bancos.', compare: 'Comparar antes de elegir' },
};
export default function ToolFeatureEvidence({ slug, locale }: { slug: string; locale: Locale }) {
  const item = evidence[slug as keyof typeof evidence];
  if (!item) return null;
  const ui = labels[locale];
  const copy = item.locales[locale];
  const tool = getToolBySlug(slug)!;
  const alternative = getToolBySlug(toolReviews[slug].alternatives[0]);
  return <section id="fonctionnalites" className="scroll-mt-28 border-b border-border py-8" data-tool-evidence={slug}>
    <h2 className="font-heading text-2xl font-bold mb-4">{ui.title}</h2>
    <div role="region" aria-label={`${tool.name}: ${ui.title}`} tabIndex={0} className="overflow-x-auto"><table className="w-full text-sm text-left"><caption className="sr-only">{tool.name}: {ui.title}</caption><thead><tr>{ui.heads.map(h => <th scope="col" key={h} className="p-3 border-b border-border">{h}</th>)}</tr></thead><tbody>{copy.rows.map(row => <tr key={row.feature}><th scope="row" className="p-3 border-b border-border align-top">{row.feature}</th><td className="p-3 border-b border-border align-top">{row.status === 'yes' ? ui.yes : ui.partial}</td><td className="p-3 border-b border-border align-top">{row.scope}</td></tr>)}</tbody></table></div>
    <p className="text-sm text-muted-foreground mt-4"><a className="text-iter-violet underline" href={item.source}>{ui.source}</a></p>
    <p className="text-muted-foreground leading-relaxed mt-4">{ui.bank}</p>
    <h3 className="font-heading text-xl font-bold mt-6 mb-3">{slug === "power-bi" ? "Power BI vs Excel / Sheets" : alternative ? `${tool.name} vs ${alternative.name}` : ui.compare}</h3>
    <p className="text-muted-foreground leading-relaxed">{copy.comparison}</p>
    {slug === "pennylane" && <p className="mt-4"><Link className="text-iter-violet underline" href={PENNYLANE_ALTERNATIVE_PATHS[locale]}>{{ fr: "Alternatives à Pennylane : remplacement ou complément ?", en: "Pennylane alternatives: replacement or complement?", es: "Alternativas a Pennylane: ¿sustitución o complemento?" }[locale]}</Link></p>}
    {alternative && <p className="mt-3"><Link className="text-iter-violet underline" href={parityHref(`/ressources/outils/${alternative.slug}`, locale)}>{alternative.name}</Link></p>}
  </section>;
}
