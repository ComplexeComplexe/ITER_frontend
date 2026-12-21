"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

type Guide = { title: string; href: string };
type Entry = { slug: string; title: string; definition: string; guide?: string };

const labels = {
  fr: ["Rechercher un terme ou un sigle", "Tous", "Aucun résultat. Essayez un autre terme.", "Effacer", "Fiches détaillées", "Résultats"],
  en: ["Find a term or acronym", "All", "No results. Try another term.", "Clear", "In-depth guides", "Results"],
  es: ["Buscar un término o una sigla", "Todos", "Sin resultados. Pruebe con otro término.", "Borrar", "Guías detalladas", "Resultados"],
};

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").trim();
}

export default function GlossaryLetterIndex({ terms, guides, locale }: {
  terms: Entry[];
  guides: Guide[];
  locale: Locale;
}) {
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState("");
  const [search, all, empty, clear, more, count] = labels[locale];
  const initial = (title: string) => normalize(title).charAt(0).toUpperCase();
  const letters = Array.from(new Set([...terms, ...guides].map(item => initial(item.title)))).sort();
  const matches = (title: string, extra = "") => letter
    ? initial(title) === letter
    : normalize(title + " " + extra).includes(normalize(query));
  const entries = terms.filter(t => matches(t.title, t.definition));
  const pages = guides.filter(g => matches(g.title));
  const total = entries.length + pages.length;

  return <div className="space-y-6">
    <div role="search">
      <label htmlFor="glossary-search" className="block font-semibold mb-2">{search}</label>
      <div className="flex items-center gap-3">
        <input id="glossary-search" type="search" value={query} placeholder="EBITDA, CAC, runway…"
          className="min-w-0 flex-1 border border-border rounded-xl px-4 py-3 focus:outline-iter-violet [&::-webkit-search-cancel-button]:hidden"
          onChange={event => { setQuery(event.target.value); setLetter(""); }} />
        {query && <button className="text-iter-violet underline min-h-11" type="button" onClick={() => {
          setQuery(""); document.getElementById("glossary-search")?.focus();
        }}>{clear}</button>}
      </div>
    </div>
    <div className={query ? "hidden sm:flex sm:flex-wrap sm:gap-1" : "flex flex-wrap gap-1"}>
      {["", ...letters].map(l => <button key={l} type="button" aria-pressed={letter === l && !query}
        onClick={() => { setLetter(l); setQuery(""); }}
        className="min-h-11 min-w-11 cursor-pointer rounded-lg px-2 text-sm font-medium bg-muted/60 hover:bg-muted aria-pressed:bg-iter-violet aria-pressed:text-white">
        {l || all}
      </button>)}
    </div>
    <p role="status" className="text-sm text-muted-foreground">{total ? count + " (" + total + ")" : empty}</p>
    {entries.length > 0 && <ul className="divide-y divide-border">
      {entries.map(t => <li id={'term-' + t.slug} key={t.slug} className="py-5 scroll-mt-24">
        <h2 className="text-xl font-semibold font-heading mb-2">{t.title}</h2>
        <p className="text-muted-foreground leading-relaxed">{t.definition}</p>
        {t.guide && <Link href={t.guide} className="mt-2 inline-flex items-center min-h-11 font-medium text-iter-violet underline underline-offset-4">
          {locale === "fr" ? "Approfondir" : locale === "es" ? "Ver guía" : "Read more"} · {t.title}
        </Link>}
      </li>)}
    </ul>}
    {pages.length > 0 && <section>
      <h2 className="text-2xl font-bold font-heading mb-4">{more}</h2>
      <ul className="grid sm:grid-cols-2 gap-3">
        {pages.map(page => <li key={page.href}><Link className="block rounded-xl border border-border px-4 py-3 text-sm font-medium hover:text-iter-violet" href={page.href}>{page.title}</Link></li>)}
      </ul>
    </section>}
  </div>;
}
