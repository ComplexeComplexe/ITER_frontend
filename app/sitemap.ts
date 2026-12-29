import { metricPaths, revision as metricRevision } from "@/lib/content/metric-routes";
import { finalPublicPath } from "@/lib/url-migration";
import localeAliases from "@/lib/content/editorial-locales/aliases.json";
import registry from "@/lib/content/editorial-locales/registry.json";
import { ALIGNED_PAGE_IDS, localeAlignmentDate, alignedPaths } from "@/lib/content/locale-publication";
import { DAF_PILLAR_MODIFIED } from "@/lib/content/daf-pillar";
import { TAX_COMPARISON_MODIFIED } from "@/lib/content/tax-comparison";
import { INSIGHT_PATHS, INSIGHTS_MODIFIED } from '@/lib/content/insights';
import type { MetadataRoute } from "next";
import { PAGE_REVISIONS, latestRevision } from "@/lib/content/page-revisions";
import { DOCUMENTED_CASES } from "@/lib/content/documented-cases";
import { getAuthorSlugs } from "@/lib/content/team";
import { blogPosts } from "@/lib/content/blog-posts";
import { tools, CATEGORIES_WITH_PAGE } from "@/data/tools";
import { getGlossaryPages } from "@/lib/content/glossary-entries";
import { blogHref, resolveBlogArticleHref } from "@/lib/path-localization";
import type { Locale } from "@/lib/i18n";

const BASE = "https://www.iteradvisors.com";

// ── Content-type lastModified dates ──────────────────────────────────────────
// Real per-content-type dates — NOT the build date.
// Google uses lastmod to prioritise recrawl scheduling. Setting "today" on
// every Vercel deploy trains Googlebot to ignore the signal entirely.
// Update each constant only when that category of content meaningfully changes.
const D = {
  homepage:      "2026-09-05", // client count aligned with approved facts
  pillar:        "2026-05-17", // DAF / DRH pillar pages — last major copy update
  dafPillar:     DAF_PILLAR_MODIFIED, // FR pillar content revision
  dafOffer:      "2026-09-05", // EN/ES offer and FR pricing alignment
  service:       "2026-09-01", // REDESIGN-P4 — auteur, date, FAQ RH, maillage DRH
  local:         "2026-05-17", // geo pages (Barcelona, Paris, Toulouse)
  institutional: "2026-03-01", // a-propos, contact, legal — stable
  tools:         "2026-09-05", // REDESIGN-P3 — byline, méthode et limites sur chaque avis
  glossary:      "2026-09-01", // REDESIGN-P3 — définition en tête, byline, termes liés
  author:        "2026-05-17", // Person schema + author bio pages added
  jobs:          "2026-04-01", // noindexed but discoverable (TICKET-12)
  fiscalite:     "2026-09-01", // HYGIENE-FR — aligné sur le dateModified des quatre piliers // Fiscalité Espagne France cocoon — initial publication
  iaFinance:     "2026-09-05", // IA & Finance: sources, cases and six guides
} as const;

// ── Helpers ───────────────────────────────────────────────────────────────────
interface LocalizedPaths {
  fr: string;
  en: string;
  es: string;
}

function buildAlternates(paths: LocalizedPaths) {
  return {
    languages: {
      "fr-FR":     `${BASE}${paths.fr}`,
      "en-GB":     `${BASE}/en${paths.en === "/" ? "" : paths.en}`,
      "es-ES":     `${BASE}/es${paths.es === "/" ? "" : paths.es}`,
      "x-default": `${BASE}${paths.fr}`,
    },
  };
}

/** Three explicit URL entries (FR + EN + ES) sharing the same hreflang cluster.
 *  Use when all three locales return a real HTTP 200. */
function entryAllLocales(
  paths: LocalizedPaths,
  lastModified: string
): MetadataRoute.Sitemap {
  const alternates = buildAlternates(paths);
  return [
    { url: `${BASE}${paths.fr}`,                                    lastModified, alternates },
    { url: `${BASE}/en${paths.en === "/" ? "" : paths.en}`,         lastModified, alternates },
    { url: `${BASE}/es${paths.es === "/" ? "" : paths.es}`,         lastModified, alternates },
  ];
}

/** Real publication date per blog slug, falling back to tools date.
 *  Avoids emitting TODAY for articles that haven't changed since publish. */
function blogModified(slug: string, locale: Locale = "fr"): string {
  if (locale === "fr" && ["ia-finance-automatisation-direction-financiere", "ia-et-automatisation-des-taches-repetitives"].includes(slug)) return "2026-09-05";
  if (slug === "regimes-fiscaux-france-vs-espagne") return TAX_COMPARISON_MODIFIED;
  return (
    blogPosts[locale][slug]?.updatedDate ??
    blogPosts[locale][slug]?.publishedDate ??
    blogPosts.fr[slug]?.updatedDate ??
    blogPosts.fr[slug]?.publishedDate ??
    blogPosts.en[slug]?.updatedDate ??
    blogPosts.en[slug]?.publishedDate ??
    blogPosts.es[slug]?.updatedDate ??
    blogPosts.es[slug]?.publishedDate ??
    D.tools
  );
}

// ── Blog slugs per locale ─────────────────────────────────────────────────────
//
// INDEX-02 (mai 2026) — Previously a single flat BLOG_SLUGS list was looped
// × 3 locales, emitting ~90 URLs of which ~60 were 404s or redirects. Each
// slug appears ONLY in the locales where the article returns a real 200.
const FR_BLOG_SLUGS = [
  /* From lib/content/blog-posts.ts (fr section) */
  "agicap-vs-fygr-outil-tresorerie",
  "cas-etude-happy-scribe",
  "cash-burn-calculer-runway-anticiper-levee",
  "checklist-due-diligence-levee-de-fonds",
  // GEO-P0 (2026-08-02) — 4 slugs retirés : ils 308 vers un canonique déjà
  // présent dans cette liste, un sitemap ne doit contenir que des 200.
  //   cout-daf-externalise-2026-tarifs-par-mission → cout-daf-…-prix-2026
  //   data-room-checklist-levee-de-fonds           → checklist-due-diligence-…
  //   due-diligence-financiere-investisseurs       → checklist-due-diligence-…
  //   externaliser-comptabilite-guide              → externalisation-comptable
  "cout-daf-externalise-tarifs-prix-2026",
  // CONTENU-C4/B1 (2026-08-31) — deux nouvelles pages du plan éditorial.
  "filiale-espagnole-pilotage-financier",
  "choisir-cabinet-daf-externalise",
  "daf-drh-externalises-synergie",
  // W31c (2026-08-02) — article publié (route servie via blogPosts.fr)
  // mais absent du sitemap : il n'était donc pas découvrable.
  "daf-externalise-vs-daf-interimaire",
  "daf-externalise-vs-daf-salarie",
  "daf-externalise-vs-expert-comptable",
  "externalisation-comptable",
  "flux-de-tresorerie",
  // SEO-03 (2026-08-30) — retiré : /ressources/blog/impot-revenu-espagne
  // redirige désormais vers /ressources/fiscalite/impot-revenu-espagne, qui
  // sert le même contenu et concentre les 125 liens internes du pied de page.
  // Les deux se disputaient la requête « impôt sur le revenu espagne ».
  "la-modernisation-du-role-de-cfo",
  "payfit-vs-silae-comparatif-pme",
  "pennylane-vs-sage-comparatif-40-deploiements",
  "quand-embaucher-daf-externalise-5-signes",
  "reduire-bfr-7-leviers-actionnables",
  "stack-financier-saas-series-a",
  "tableau-de-bord-financier-startup-12-kpis",
  "term-sheet-negocier-clauses-cles",
  /* Dedicated FR-only routes under app/ressources/blog/<slug>/ */
  "les-10-outils-pour-cfos-startup",
  // REFONTE-DAF (2026-09-03) — daf-externalise-guide 301 vers /daf-externalise.
  "levee-de-fonds-guide",
  "ia-et-automatisation-des-taches-repetitives",
  "regimes-fiscaux-france-vs-espagne",
  // SEO-REP §6.2 (2026-08-15) — sept articles répondaient 200, étaient
  // auto-canoniques et indexables, mais n'étaient déclarés nulle part.
  "cfo-externe-role-missions-2026",
  "essentiels-outils-tech-finance",
  "ia-finance-automatisation-direction-financiere",
  "loi-beckham-economie-impot-simulation",
  "loi-beckham-espagne-conditions-eligibilite",
  "organiser-sa-direction-financiere",
] as const;


// ── Tool pages (FR-only — EN/ES tool pages return 404) ────────────────────────
const TOOL_SLUGS = tools.map(tool => tool.slug);

// Hubs de catégories d'outils (FR-only) — absents du sitemap jusqu'ici.
const TOOL_CATEGORY_SLUGS = [...CATEGORIES_WITH_PAGE];

// ── Glossary pages (FR-only — EN/ES glossary have no [slug] routes) ───────────
// SITEMAP-QA (2026-05-19) — "bfr" removed: it duplicates "besoin-fonds-roulement-bfr"
// (both map to the same concept). A 301 redirect is added in next.config.ts so
// existing backlinks and internal links to /ressources/glossaire/bfr don't break.
const GLOSSARY_SLUGS = getGlossaryPages("fr").map(entry => entry.slug);

// ── HR service pages (FR-only for now) ───────────────────────────────────────
const HR_SERVICE_SLUGS = [
  "recrutement-talent-acquisition",
  "gestion-paie-charges-sociales",
  "formation-developpement",
  "conformite-droit-travail",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // ── Homepage ──────────────────────────────────────────────────────────────
  entries.push(
    ...entryAllLocales({ fr: "/", en: "/", es: "/" }, D.homepage)
  );

  // ── DAF Externalise ───────────────────────────────────────────────────────
  // HARMO-01: EN canonical aligned on /fractional-cfo/*, ES on /externalizacion-daf/*
  entries.push(
    ...entryAllLocales(
      { fr: "/daf-externalise", en: "/fractional-cfo", es: "/externalizacion-daf" },
      D.dafPillar
    ).map(item => ({ ...item, lastModified: item.url === `${BASE}/daf-externalise` ? D.dafPillar : D.dafOffer }))
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/daf-externalise/metier", en: "/fractional-cfo/role", es: "/externalizacion-daf/funciones" },
      D.pillar
    )
  );
  // tarifs — FR-only (no EN/ES equivalent page exists yet)
  entries.push({
    url: `${BASE}/daf-externalise/tarifs`,
    lastModified: D.dafOffer,
  });
  // SEO-007 (2026-08-10) — page commerciale « Fractional CFO pour startups ».
  // Elle vivait sous /jobs/, dont le hub est en noindex, et n'avait jamais été
  // déclarée au sitemap : une page qui se positionne en 10e position sur
  // « fractional CFO » n'était soumise nulle part. FR-only.
  entries.push({
    url: `${BASE}/fractional-cfo-startups`,
    lastModified: D.pillar,
  });
  // secteurs — FR-only (SITEMAP-QA 2026-05-19: was missing from sitemap)
  // EN localizedPath points to /en/fractional-cfo; /es/externalizacion-daf/sectores not built yet.
  entries.push({
    url: `${BASE}/daf-externalise/secteurs`,
    lastModified: D.pillar,
  });
  // GEO-03 (2026-08-26) — trois pages sectorielles répondaient 200 et étaient
  // indexables, mais ne figuraient ni ici ni dans aucun lien interne. Le seul
  // document du site à les mentionner était /llms.txt.
  for (const secteur of ["ecommerce", "industrie", "deep-tech"]) {
    entries.push({
      url: `${BASE}/daf-externalise/${secteur}`,
      lastModified: D.pillar,
    });
  }
  entries.push(
    ...entryAllLocales(
      { fr: "/daf-externalise/temps-partage", en: "/fractional-cfo/shared-time", es: "/externalizacion-daf/tiempo-compartido" },
      D.pillar
    )
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/daf-externalise/transition", en: "/fractional-cfo/transition", es: "/externalizacion-daf/transicion" },
      D.pillar
    )
  );

  // ── DRH Externalise ───────────────────────────────────────────────────────
  entries.push(
    ...entryAllLocales(
      { fr: "/drh-externalise", en: "/hr-outsourcing", es: "/externalizacion-rrhh" },
      D.pillar
    )
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/drh-externalise/temps-partage", en: "/hr-outsourcing/shared-time", es: "/externalizacion-rrhh/tiempo-compartido" },
      D.pillar
    )
  );

  // ── Services ──────────────────────────────────────────────────────────────
  entries.push(
    ...entryAllLocales({ fr: "/services", en: "/services", es: "/services" }, D.service)
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/services/previsionnel-tresorerie", en: "/services/cash-flow-forecast", es: "/services/prevision-tesoreria" },
      D.service
    )
  );

  // SITEMAP-FIX: EN "outsourced-financial-management" 308 → /en/fractional-cfo.
  // Emit FR + ES only. SITEMAP-QA (2026-05-19): mutual alternates added so
  // Google can cluster FR↔ES (EN intentionally excluded).
  // GEO-P0 (2026-08-02) — /services/gestion-financiere-externalisee retiré
  // du sitemap. La page répond 200 mais déclare un canonical vers
  // /services/controle-de-gestion-externalise (ticket F3) : déclarer dans le
  // sitemap une URL qui se canonise ailleurs envoie deux signaux
  // contradictoires à Google. La version ES, elle, est auto-canonique et
  // reste déclarée.
  // NB : le fond reste à arbitrer (garder la 301 implicite via canonical,
  // ou faire de cette URL un vrai pilier "direction financière
  // externalisée" avec contenu propre et canonical auto-référent).
  {
    // SEO-REP §4.1 / §6.2 (2026-08-15) — la page FR est réintégrée : son
    // canonical croisé vers /services/controle-de-gestion-externalise a été
    // supprimé, elle est de nouveau auto-canonique. Pas d'alternates FR↔ES :
    // faute d'équivalent EN et ES réel de « gestion financière », les
    // alternates désignaient le contrôle de gestion, une autre offre.
    entries.push(
      { url: `${BASE}/services/gestion-financiere-externalisee`, lastModified: D.service },
      { url: `${BASE}/es/servicios/gestion-financiera-externalizada`, lastModified: D.service },
    );
  }

  entries.push(
    ...entryAllLocales(
      { fr: "/services/accompagnement-levee-de-fond", en: "/services/fund-raising-support", es: "/services/soporte-financiacion" },
      D.service
    )
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/services/comptabilite-externalisation", en: "/services/outsource-your-accounting", es: "/services/externalizar-contabilidad" },
      D.service
    )
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/services/controle-de-gestion-externalise", en: "/services/outsourced-management-control", es: "/services/control-gestion-externalizado" },
      D.service
    )
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/services/ma-due-diligence", en: "/services/ma-due-diligence", es: "/services/ma-due-diligence" },
      D.service
    )
  );

  // ── Ressources ────────────────────────────────────────────────────────────
  const insightAlternates = { languages: { 'fr-FR': BASE + INSIGHT_PATHS.fr, 'en-GB': BASE + INSIGHT_PATHS.en, 'es-ES': BASE + INSIGHT_PATHS.es, 'x-default': BASE + INSIGHT_PATHS.fr } };
  for (const path of Object.values(INSIGHT_PATHS)) entries.push({ url: BASE + path, lastModified: INSIGHTS_MODIFIED, alternates: insightAlternates });
  // SITEMAP-FIX: ES canonical for /ressources/ is /es/recursos/ — explicit per-locale paths below.
  entries.push(
    ...entryAllLocales({ fr: "/ressources", en: "/ressources", es: "/recursos" }, D.institutional)
  );
  entries.push(
    ...entryAllLocales({ fr: "/ressources/blog", en: "/ressources/blog", es: "/recursos/blog" }, D.institutional)
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/ressources/glossaire", en: "/ressources/glossaire", es: "/recursos/glosario" },
      D.glossary
    )
  );
  // SITEMAP-FIX: testimonials + case-studies both 308 → /ressources/cas-clients.
  entries.push(
    ...entryAllLocales(
      // GEO-P0 (2026-08-02) — /es/recursos/cas-clients 308 vers
      // casos-de-exito depuis l'audit multilingue : le sitemap et le
      // hreflang pointaient encore sur l'ancienne URL.
      { fr: "/ressources/cas-clients", en: "/ressources/cas-clients", es: "/recursos/casos-de-exito" },
      D.institutional
    )
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/ressources/outils", en: "/ressources/tools", es: "/recursos/herramientas" },
      D.tools
    )
  );
  // Fiscalité Espagne France cocoon — FR-only (no EN/ES equivalents yet).
  // Hub + 1 pillar (Résidence fiscale) shipped 2026-05-31; the 13 remaining
  // pillar/satellite URLs will be added here as each page ships.
  entries.push({
    url: `${BASE}/ressources/fiscalite-espagne-france`,
    lastModified: D.fiscalite,
  });
  entries.push({
    url: `${BASE}/ressources/fiscalite/residence-fiscale-france-espagne`,
    lastModified: D.fiscalite,
  });
  // Piliers 2-5 shipped 2026-05-31 (ticket: complete fiscalite cocoon).
  entries.push({
    url: `${BASE}/ressources/fiscalite/double-imposition-france-espagne`,
    lastModified: D.fiscalite,
  });
  entries.push({
    url: `${BASE}/ressources/fiscalite/impot-revenu-espagne`,
    lastModified: D.fiscalite,
  });
  entries.push({
    url: `${BASE}/ressources/fiscalite/loi-beckham`,
    lastModified: D.fiscalite,
  });
  entries.push({
    url: `${BASE}/ressources/fiscalite/modelo-720`,
    lastModified: D.fiscalite,
  });
  // IA & Finance — FR-only, including attributed public case studies.
  for (const slug of [
    "",
    "/automatiser-reporting-financier",
    "/chatgpt-finance",
    "/llm-finance",
    "/outils",
    "/feuille-de-route-90-jours",
    "/retours-experience",
    "/agents-ia-finance",
    "/claude-finance",
  ]) {
    entries.push({
      url: `${BASE}/ressources/ia-finance${slug}`,
      lastModified: D.iaFinance,
    });
  }
  // Named-clients page (GEO-5 from AI Visibility audit)
  entries.push(
    ...entryAllLocales(
      { fr: "/clients", en: "/clients", es: "/clientes" },
      D.institutional
    )
  );

  // ── Pages institutionnelles ───────────────────────────────────────────────
  entries.push(
    ...entryAllLocales({ fr: "/a-propos", en: "/about", es: "/quienes-somos" }, D.institutional)
  );
  entries.push(
    ...entryAllLocales({ fr: "/contact", en: "/contact", es: "/contact" }, D.institutional)
  );
  // GEO-P0 (2026-08-02) — /jobs, /en/jobs et /es/jobs retirés du sitemap :
  // les 3 pages portent "noindex, nofollow" (TICKET-12), les déclarer envoie
  // à Google deux signaux contradictoires. À réintégrer si la politique
  // d'indexation de ces pages change (elles restent liées depuis la nav).
  entries.push(
    ...entryAllLocales({ fr: "/mentions-legales", en: "/legal-notice", es: "/aviso-legal" }, D.institutional)
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/politique-de-confidentialite", en: "/privacy-policy", es: "/politica-de-privacidad" },
      D.institutional
    )
  );

  // ── Pages locales DAF ─────────────────────────────────────────────────────
  entries.push(
    ...entryAllLocales(
      { fr: "/daf-externalise-barcelone", en: "/fractional-cfo-barcelona", es: "/cfo-externalizado-barcelona" },
      D.local
    )
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/daf-externalise-paris", en: "/fractional-cfo-paris", es: "/cfo-externalizado-paris" },
      D.local
    )
  );
  entries.push(
    ...entryAllLocales(
      { fr: "/daf-externalise-toulouse", en: "/fractional-cfo-toulouse", es: "/cfo-externalizado-toulouse" },
      D.local
    )
  );

  // AUDIT-2026-07-25: /en/fractional-cfo-barcelona removed — 301 redirect to
  // /en/fractional-cfo-barcelona (already in the Barcelona cluster above).

  // ── Blog articles ─────────────────────────────────────────────────────────
  //
  // INDEX-02 — emit exactly one URL per locale-where-the-article-exists,
  // with hreflang alternates restricted to those same locales.
  // lastModified uses the real publishedDate from blog-posts.ts (not build date).
  const publishedSlugs = (locale: Locale, dedicated: readonly string[] = []) =>
    new Set([...dedicated, ...Object.keys(blogPosts[locale])].filter(slug =>
      resolveBlogArticleHref(locale, slug) === blogHref(locale, slug)
    ));
  const frSet = publishedSlugs("fr", FR_BLOG_SLUGS);
  const enSet = publishedSlugs("en");
  const esSet = publishedSlugs("es", ["regimes-fiscaux-france-vs-espagne"]);
  const allSlugs = new Set<string>([
    ...frSet,
    ...enSet,
    ...esSet,
  ]);

  for (const slug of allSlugs) {
    const inFr = frSet.has(slug);
    const inEn = enSet.has(slug);
    const inEs = esSet.has(slug);
    const frPath = `/ressources/blog/${slug}`;
    // SITEMAP-FIX: ES canonical blog path is /es/recursos/blog/ (not /es/ressources/blog/)
    const esUrl = `${BASE}/es/recursos/blog/${slug}`;
    const lastModified = blogModified(slug);

    const languages: Record<string, string> = {};
    if (inFr) languages.fr = `${BASE}${frPath}`;
    if (inEn) languages.en = `${BASE}/en${frPath}`;
    if (inEs) languages.es = esUrl;
    // x-default = FR if available, otherwise the only available locale
    languages["x-default"] = inFr
      ? `${BASE}${frPath}`
      : inEn
        ? `${BASE}/en${frPath}`
        : esUrl;

    const common = { lastModified, alternates: { languages } };
    if (inFr) entries.push({ url: `${BASE}${frPath}`, ...common });
    if (inEn) entries.push({ url: `${BASE}/en${frPath}`, ...common, lastModified: blogModified(slug, "en") });
    if (inEs) entries.push({ url: esUrl, ...common, lastModified: blogModified(slug, "es") });
  }

  for (const path of ["/ressources/outils/methodologie", "/en/resources/tools/methodology", "/es/recursos/herramientas/metodologia"]) entries.push({ url: `${BASE}${path}`, lastModified: "2026-10-03" });

  // ── Tool sheets (FR-only) ─────────────────────────────────────────────────
  // SITEMAP-FIX: EN/ES tool pages return 404 (no route). FR only.
  for (const slug of TOOL_SLUGS) {
    entries.push({
      url: `${BASE}/ressources/outils/${slug}`,
      lastModified: D.tools,
    });
  }
  for (const slug of TOOL_CATEGORY_SLUGS) {
    entries.push({ url: `${BASE}/ressources/outils/${slug}`, lastModified: D.tools });
  }
  // SEO-REP §6.2 (2026-08-15) — page recrutement Fractional CFO, distincte de
  // /fractional-cfo-startups (commerciale) et absente du sitemap jusqu'ici.
  entries.push({ url: `${BASE}/carrieres/fractional-cfo`, lastModified: D.jobs });
  // Offres d'emploi confirmées actives le 15/08/2026. À retirer (410) dès
  // qu'une offre est pourvue : une annonce expirée au sitemap est un signal
  // de fraîcheur faux, et Google for Jobs la déclasse.
  for (const slug of ["finance-analyst-junior-fr", "marketing-growth-strategy", "senior-finance-manager"]) {
    entries.push({ url: `${BASE}/jobs/${slug}`, lastModified: D.jobs });
  }

  // malibou (2026-07-30) — shipped separately from the TOOL_SLUGS batch
  // above, so it gets its own lastModified instead of bumping D.tools
  // (which would falsely imply all 13 other tool pages changed today).
  entries.push({
    url: `${BASE}/ressources/outils/malibou`,
    lastModified: "2026-07-30",
  });

  // ── Glossary terms ────────────────────────────────────────────────────────
  // "bfr" removed (duplicate of "besoin-fonds-roulement-bfr") — 301 in next.config.ts.
  for (const slug of GLOSSARY_SLUGS) {
    entries.push({
      url: `${BASE}/ressources/glossaire/${slug}`,
      lastModified: D.glossary,
    });
  }
  // TRAFIC-01 (2026-08-31) — trois fiches ont une version anglaise servie.
  // La fiche CFO se classait déjà sur 19 requêtes anglophones depuis la page
  // française : elle a maintenant sa propre URL, encore faut-il la déclarer.
  for (const { slug } of getGlossaryPages("en")) {
    entries.push({
      url: `${BASE}/en/resources/glossary/${slug}`,
      lastModified: D.glossary,
    });
  }

  // ── HR service pages (FR-only) ────────────────────────────────────────────
  for (const slug of HR_SERVICE_SLUGS) {
    entries.push({
      url: `${BASE}/services/${slug}`,
      lastModified: D.service,
    });
  }

  // Native EN/ES Beckham guides, reviewed against AEAT on 2026-09-05.
  // The French guide is broader, so no synthetic translation cluster.
  // EN↔ES form one cluster (same x-default as lib/metadata.ts).
  const beckhamAlternates = {
    languages: {
      "en-GB": `${BASE}/en/services/beckham-law`,
      "es-ES": `${BASE}/es/servicios/ley-beckham`,
      "x-default": `${BASE}/en/services/beckham-law`,
    },
  };
  for (const locale of ["en", "es"]) {
    entries.push({ url: `${BASE}/${locale}/services/ley-beckham`, lastModified: "2026-09-05", alternates: beckhamAlternates });
  }

  for (const paths of Object.values(metricPaths)) {
    const languages = {"fr-FR": BASE+paths.fr,"en-GB": BASE+paths.en,"es-ES": BASE+paths.es,"x-default": BASE+paths.fr};
    for (const path of Object.values(paths)) {
      entries.push({url: BASE+path, lastModified: metricRevision, alternates:{languages}});
    }
  }

  // ── Author pages ──────────────────────────────────────────────────────────
  // Hreflang cluster: FR /a-propos/<slug>, EN /en/about/<slug>, ES /es/quienes-somos/<slug>.
  // All published team biographies, including Hugo and Gonzalo, are indexable.
  for (const slug of getAuthorSlugs()) {
    entries.push(
      ...entryAllLocales(
        { fr: `/a-propos/${slug}`, en: `/about/${slug}`, es: `/quienes-somos/${slug}` },
        D.author
      )
    );
  }

  entries.push(...DOCUMENTED_CASES.map(item => ({ url: `${BASE}${item.href}`, lastModified: item.modified })));

  const transactionalUpdates = new Set(["/services/controle-de-gestion-externalise", "/services/comptabilite-externalisation", "/en/services/outsourced-management-control", "/es/servicios/control-gestion-externalizado", "/es/servicios/gestion-financiera-externalizada", "/es/servicios/externalizar-contabilidad", "/es/servicios/prevision-tesoreria", "/es/servicios/soporte-financiacion", "/services/gestion-financiere-externalisee", "/ressources/blog/les-10-outils-pour-cfos-startup", "/ressources/blog/cash-burn-calculer-runway-anticiper-levee", "/daf-externalise", "/fractional-cfo-startups", "/daf-externalise-toulouse", "/en/fractional-cfo-toulouse", "/es/cfo-externalizado-toulouse", "/contact", "/en/contact", "/es/contacto", "/daf-externalise/temps-partage", "/daf-externalise/secteurs", "/services/accompagnement-levee-de-fond"]);
  const consistencyUpdates = new Set([
    "",
    "/daf-externalise-toulouse",
    "/daf-externalise/deep-tech",
    "/daf-externalise/ecommerce",
    "/daf-externalise/industrie",
    "/daf-externalise/temps-partage",
    "/en",
    "/en/fractional-cfo/shared-time",
    "/en/resources",
    "/en/services/beckham-law",
    "/es",
    "/es/cfo-externalizado-toulouse",
    "/es/recursos",
    "/es/recursos/blog/regimes-fiscaux-france-vs-espagne",
    "/es/servicios/ley-beckham",
    "/fractional-cfo-startups",
    "/ressources",
    "/ressources/blog/cout-daf-externalise-tarifs-prix-2026",
    "/ressources/blog/ia-et-automatisation-des-taches-repetitives",
    "/ressources/blog/stack-financier-saas-series-a",
    "/ressources/cas-clients/opti-digital-structuration-financement",
    "/ressources/cas-clients/seasonly-marge-par-canal-bfr",
    "/ressources/cas-clients/solarmente-serie-b-cleantech",
    "/ressources/glossaire/controle-de-gestion",
    "/ressources/glossaire/drh-externalise",
    "/ressources/glossaire/fractional-cfo",
    "/ressources/ia-finance/automatiser-reporting-financier",
    "/ressources/ia-finance/outils",
    "/ressources/outils/logiciels-tresorerie",
    "/services/controle-de-gestion-externalise"
  ]);
  for (const item of entries) {
    item.url = finalPublicPath(item.url);
    if (item.alternates?.languages) {
      item.alternates.languages = Object.fromEntries(Object.entries(item.alternates.languages).map(([lang, href]) => [lang, typeof href === "string" ? finalPublicPath(href) : href]));
    }
  }
  // Replace the migrated clusters atomically: no proposed or duplicate URLs.
  for (const sourcePath of ALIGNED_PAGE_IDS) {
    const paths = alignedPaths(sourcePath)!;
    const urls = new Set(Object.values(paths).map(path => `${BASE}${path}`));
    const originals = entries.filter(item => urls.has(item.url));
    for (let i = entries.length - 1; i >= 0; i--) if (urls.has(entries[i].url)) entries.splice(i, 1);
    const alternates = { languages: { "fr-FR": `${BASE}${paths.fr}`, "en-GB": `${BASE}${paths.en}`, "es-ES": `${BASE}${paths.es}`, "x-default": `${BASE}${paths.fr}` } };
    for (const locale of ["fr", "en", "es"] as const) {
      const url = `${BASE}${paths[locale]}`;
      entries.push({ url, lastModified: locale === "fr" ? originals.find(item => item.url === url)?.lastModified ?? D.service : localeAlignmentDate(sourcePath), alternates });
    }
  }
  // Full translations are indexed as one reciprocal three-language cluster.
  for (const [source, page] of Object.entries(registry)) {
    if (page.noindex) continue;
    const paths = page.paths;
    const originals = entries.filter(item => Object.values(paths).some(path => item.url === BASE + path));
    for (let i = entries.length - 1; i >= 0; i--) if (Object.values(paths).some(path => entries[i].url === BASE + path)) entries.splice(i, 1);
    const alternates = { languages: { "fr-FR": BASE + paths.fr, "en-GB": BASE + paths.en, "es-ES": BASE + paths.es, "x-default": BASE + paths.fr } };
    // Translated blog pages render the source article, including its revisions.
    // Keep the original translation date when the source has not changed since.
    const sharedRevision = source.startsWith('/ressources/blog/')
      ? latestRevision('2026-10-03', PAGE_REVISIONS[source])
      : '2026-10-03';
    for (const locale of ['fr', 'en', 'es'] as const) entries.push({ url: BASE + paths[locale], lastModified: locale === 'fr' ? originals.find(item => item.url === BASE + source)?.lastModified ?? D.service : page.sharedEditorial ? sharedRevision : originals.find(item => item.url === BASE + paths[locale])?.lastModified ?? localeAlignmentDate(source), alternates });
  }
  return entries.filter(item => !(item.url.slice(BASE.length) in localeAliases)).map(item => ({
    ...item,
    lastModified: latestRevision(PAGE_REVISIONS[item.url.slice(BASE.length) || "/"], item.lastModified, consistencyUpdates.has(item.url.slice(BASE.length)) ? "2026-09-06" : transactionalUpdates.has(item.url.slice(BASE.length)) || [...tools.filter(tool => !tool.logo).map(tool => `/ressources/outils/${tool.slug}`), "/daf-externalise/deep-tech", "/daf-externalise/industrie", "/daf-externalise/ecommerce", "/ressources/outils", "/ressources/blog/stack-financier-saas-series-a", "/daf-externalise-paris", "/ressources/blog/cout-daf-externalise-tarifs-prix-2026", "/ressources/cas-clients", "/en/resources/case-studies"].some(path => item.url === `${BASE}${path}`)
      ? "2026-09-05" : undefined),
  }));
}
