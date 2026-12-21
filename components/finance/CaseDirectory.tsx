import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getReviewedCases } from "@/lib/content/documented-case-locales";
import { parityHref } from "@/lib/locale-route-map";

const questions = {
  SolarMente: {
    fr: "Comment préparer une levée de fonds et une acquisition en parallèle ?",
    en: "How do you prepare for a funding round and an acquisition at the same time?",
    es: "¿Cómo preparar una ronda de financiación y una adquisición a la vez?",
  },
  Seasonly: {
    fr: "Comment suivre les marges par canal et le stock qui mobilise la trésorerie ?",
    en: "How do you track margins by channel and cash tied up in stock?",
    es: "¿Cómo controlar el margen por canal y la caja inmovilizada en existencias?",
  },
  "Opti Digital": {
    fr: "Comment organiser la clôture mensuelle et changer d’ERP ?",
    en: "How do you manage the monthly close and switch ERP systems?",
    es: "¿Cómo organizar el cierre mensual y cambiar de ERP?",
  },
  "Happy Scribe": {
    fr: "Quand passer d’un DAF à temps partagé à un CFO interne ?",
    en: "When should you move from a fractional CFO to an in-house CFO?",
    es: "¿Cuándo pasar de un CFO a tiempo parcial a uno interno?",
  },
};

export default function CaseDirectory({locale, current}: {locale: Locale; current?: string}) {
  const cases = [
    ...getReviewedCases(locale),
    {company:"Happy Scribe" as const, href:parityHref("/ressources/blog/cas-etude-happy-scribe", locale)},
  ].filter(c => c.company !== current);
  const headline = {
    fr: "Quatre missions de DAF externalisé chez nos clients",
    en: "Four fractional CFO engagements in practice",
    es: "Cuatro casos reales de CFO externo",
  }[locale];
  const title = current
    ? {fr:"Comparer avec d’autres missions", en:"Compare other engagements", es:"Compare otros proyectos"}[locale]
    : {fr:"Quelle décision devez-vous prendre ?", en:"What decision are you facing?", es:"¿Qué decisión tiene que tomar?"}[locale];
  const url = "https://www.iteradvisors.com" + parityHref("/ressources/cas-clients", locale);
  const schema = {
    "@context":"https://schema.org", "@type":"CollectionPage", "@id":url + "#webpage", url,
    name:headline, inLanguage:locale,
    isPartOf:{"@id":"https://www.iteradvisors.com/#website"},
    mainEntity:{"@type":"ItemList",itemListElement:cases.map((c,index) => ({
      "@type":"ListItem",position:index+1,name:c.company + " · " + questions[c.company][locale],
      url:"https://www.iteradvisors.com"+c.href,
    }))},
  };
  return <section className="mt-7" data-case-directory>
    {!current && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />}
    {!current && <h1 className="text-4xl lg:text-5xl font-bold font-heading text-foreground mb-6">{headline}</h1>}
    <h2 className="text-xl font-heading font-bold mb-3">{title}</h2>
    <ul className="divide-y divide-border border-y border-border">
      {cases.map(c => <li key={c.href}>
        <Link href={c.href} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4 hover:underline underline-offset-4">
          <span className="font-semibold">{c.company}</span>
          <span className="text-iter-violet">{questions[c.company][locale]}</span>
        </Link>
      </li>)}
    </ul>
  </section>;
}
