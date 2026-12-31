import HappyScribeLink from "@/components/finance/HappyScribeLink";
import { CFO_ALTERNATIVE_PATHS } from '@/lib/content/cfo-alternatives';
import { PAGE_REVISIONS } from '@/lib/content/page-revisions';
import { cfoHiringFaq } from '@/lib/content/cfo-hiring-faq';
import ScopeResponsibilities from "@/components/finance/ScopeResponsibilities";
import { indicativePriceSpecification } from "@/lib/schemas/identity";
import PublishedLocaleLink from "@/components/PublishedLocaleLink";
import Image from "next/image";
import { Linkedin } from "lucide-react";
import { PEOPLE, personId, COMPANY } from "@/lib/company-facts";
import type { CmsNavItem, StrapiTeamMember } from "@/lib/static-content";
import { strapiMediaUrl } from "@/lib/static-content";
import { getFallbackTeamMembers } from "@/lib/content/team";
import { aboutHref } from "@/lib/path-localization";
import { dafDefinition, dafFormats, DAF_PILLAR_MODIFIED, DAF_PILLAR_MODIFIED_LABEL, DAF_PILLAR_PATH, DAF_PILLAR_PUBLISHED, DAF_PILLAR_TRANSLATIONS_MODIFIED } from "@/lib/content/daf-pillar";
import DafExamples from "@/components/finance/DafExamples";
import type { Locale } from "@/lib/i18n";
import { parityHref } from "@/lib/locale-route-map";
import { getDafPillarContent, pillarInterface } from "@/lib/content/daf-pillar-locales";
import { faqPageSchema } from "@/lib/schemas";
import { editorialWebPageSchema } from "@/lib/schemas/editorial";
import { renderInlineMarkdownLinks, stripInlineMarkdown } from "@/lib/render-markdown-inline-links";
import PageLayout from "@/components/PageLayout";
import ServiceHero from "@/components/design/ServiceHero";
import ServiceTable from "@/components/design/ServiceTable";
import ServiceFaq from "@/components/design/ServiceFaq";
import Section from "@/components/design/ServiceSection";
import ServiceContact from "@/components/design/ServiceContact";
import PageByline from "@/components/PageByline";
import { PILLAR_DECISIONS } from "@/lib/content/pillar-decisions";

const AUTHOR = { name: PEOPLE.sebastien.name, slug: PEOPLE.sebastien.slug };
const SITE = "https://www.iteradvisors.com";
const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
const body = "text-base text-muted-foreground leading-relaxed";
const link = "inline-flex min-h-11 items-center text-iter-violet underline underline-offset-4 font-medium";

/** Server-rendered content and native FAQ; shared navigation remains interactive. */
export default function DafPillarPage({ cmsNavigation, teamMembers, locale = "fr" }: { locale?: Locale; cmsNavigation?: CmsNavItem[]; teamMembers?: StrapiTeamMember[] }) {
  const t = getDafPillarContent(locale);
  const faq = locale === "fr" ? t.faq : [...t.faq, ...cfoHiringFaq(locale).slice(0, 1)];
  const ui = pillarInterface[locale];
  const decisions = PILLAR_DECISIONS[locale];
  const dateModified = PAGE_REVISIONS[parityHref(DAF_PILLAR_PATH, locale)] ?? (locale === "fr" ? DAF_PILLAR_MODIFIED : DAF_PILLAR_TRANSLATIONS_MODIFIED);
  const href = (path: string) => parityHref(path, locale);
  const path = href(DAF_PILLAR_PATH);
  const teamSource = teamMembers?.length ? teamMembers : getFallbackTeamMembers(locale);
  const experts = t.experts.slugs.map(slug => teamSource.find(m => m.slug === slug)).filter((m): m is StrapiTeamMember => Boolean(m));
  const cases = (
    <Section id="preuves" title={t.cases.heading}>
      <p className={body}>{t.cases.intro}</p>
      <div className={locale === "fr" ? "divide-y divide-border" : "grid md:grid-cols-2 gap-6"}>
        {t.cases.items.map(item => (
          <article key={item.company} className={locale === "fr" ? "py-5 first:pt-0 last:pb-0" : "site-card border border-border p-5 sm:p-7 flex flex-col"}>
            <h3 className="font-semibold text-foreground">{item.company} : {item.title}</h3>
            <p className={`${body} mt-4`}>{item.text}</p>
            <p className={`${body} mt-4`}>{item.takeaway}</p>
            <PublishedLocaleLink locale={locale} href={href(item.href)} className={`${link} mt-auto pt-5`}>{item.linkLabel}</PublishedLocaleLink>
          </article>
        ))}
      </div>
      <figure id="avis" className="border-l-2 border-iter-violet pl-5 scroll-mt-24"><blockquote className="site-copy text-foreground">« {t.cases.quote.text} »</blockquote><figcaption className="mt-3 text-sm text-muted-foreground"><strong className="text-foreground">{t.cases.quote.author}</strong>, {t.cases.quote.role}<br /><a className={link} href={t.cases.quote.sourceUrl} target="_blank" rel="noopener noreferrer">{t.cases.quote.sourceLabel}</a></figcaption></figure>
      <PublishedLocaleLink locale={locale} href={href(t.contact.href)} className="site-button site-button-primary">{t.hero.cta}</PublishedLocaleLink>
    </Section>
  );
  const method = (
    <Section id="methode" title={t.method.heading} tinted>
      <p className={body}>{t.method.intro}</p>
      <ol className="space-y-6">{t.method.steps.map(step => <li key={step.title}><h3 className="font-semibold text-foreground">{step.title}</h3><p className={`${body} mt-2`}>{step.text}</p></li>)}</ol>
      <p className={body}>{t.method.note}</p>
      <div id="villes" className="scroll-mt-24"><p className={body}>{t.method.cities}</p>
        {locale === "fr" && <p className={`${body} mt-3`}>Si vous avez des entités en France et en Espagne, nous pouvons coordonner leur reporting et le suivi de trésorerie. Le devis précise les entités, les langues de travail et les déplacements. Vos prestataires locaux restent chargés de la comptabilité, de la paie et des déclarations convenues.</p>}
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3">{["/daf-externalise-paris", "/daf-externalise-barcelone", "/daf-externalise-toulouse"].map((cityPath, index) => <li key={cityPath}><PublishedLocaleLink locale={locale} className={link} href={href(cityPath)}>{ui.cityPrefix} {ui.cities[index]}</PublishedLocaleLink></li>)}</ul></div>
    </Section>
  );

  return <PageLayout locale={locale} cmsNavigation={cmsNavigation}>
    <ServiceHero locale={locale} title={t.hero.h1} label={t.breadcrumbLabel}
      lead={t.hero.lead} intro={t.hero.intro}
      primary={{ href: href(t.contact.href), label: t.hero.cta }} secondary={locale === "fr" ? undefined : { href: "#tarifs", label: ui.pricing }}
      summary={t.hero.landmarks} navigation={t.nav}
      showTeamLink={locale !== "fr"}
      proof={
        <div className="mt-6 space-y-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">{t.hero.proofs.map(item => <li key={item}>{item}</li>)}</ul>
          {locale === "fr" ? (
            <div className="flex flex-wrap items-center gap-x-4 text-sm">
              <strong>Cas clients</strong>
              {t.cases.items.map(item => <PublishedLocaleLink key={item.href} locale={locale} href={item.href} className={link}>{item.company}</PublishedLocaleLink>)}
            </div>
          ) : <div className="flex flex-wrap gap-x-6"><a href="#preuves" className={link}>{ui.proof}</a></div>}
        </div>
      } />

    {locale === "fr" && (
      <Section id="definition" title={dafDefinition.heading}>
        <p className={body}>{dafDefinition.text}</p>
        <dl className="divide-y divide-border">{dafDefinition.rows.map(([label, value]) => (
          <div key={label} className="grid sm:grid-cols-3 gap-1 sm:gap-6 py-3">
            <dt className="font-semibold">{label}</dt>
            <dd className={`sm:col-span-2 ${body}`}>{value}</dd>
          </div>
        ))}</dl>
      </Section>
    )}

    <Section id="besoin" title={t.needs.heading} tinted={locale === "fr"}>
      <span id="pour-qui" className="block scroll-mt-24" />
      <span id="comprendre" className="block scroll-mt-24" />
      <p className={body}>{renderInlineMarkdownLinks(t.needs.intro.replace(/\]\((\/[^)]+)\)/g, (_, linkPath: string) => `](${href(linkPath)})`))}</p>
      <div className="space-y-6">{t.needs.items.map(item => <div key={item.title}><h3 className="font-semibold text-foreground">{item.title}</h3><p className={`${body} mt-2`}>{item.text}</p></div>)}</div>
      <p className={`${body} border-l-2 border-iter-violet pl-5`}>{t.needs.note}</p>
    </Section>

    {locale === "fr" && cases}

    <Section id="missions" title={t.missions.heading} tinted>
      <span id="livrables-pme" className="block scroll-mt-24" />
      <p className={body}>{t.missions.intro}</p>
      {locale !== "fr" && <ul className="list-disc pl-5 space-y-2 text-muted-foreground">{t.missions.overview.map(item => <li key={item}>{item}</li>)}</ul>}
      <div className="divide-y divide-border">{t.missions.items.map(item => <article key={item.title} className="py-6 first:pt-0">
        <h3 className="font-semibold text-foreground">{item.title}</h3>
        <dl className="mt-4 grid sm:grid-cols-2 gap-5"><div><dt className="font-semibold text-foreground">{ui.deliverable}</dt><dd className={`${body} mt-2`}>{item.deliverable}</dd></div><div><dt className="font-semibold text-foreground">{ui.decision}</dt><dd className={`${body} mt-2`}>{item.decision}</dd></div></dl>
        <PublishedLocaleLink locale={locale} className={`${link} inline-flex mt-4`} href={href(item.href)}>{item.linkLabel}</PublishedLocaleLink>
      </article>)}</div>
      {locale !== "fr" && <ScopeResponsibilities locale={locale} kind="finance" />}
      {locale === "fr" ? <DafExamples /> : <figure className="site-card bg-white border border-border p-5 sm:p-7">
        <figcaption><h3 className="font-semibold text-foreground">{t.missions.example.heading}</h3><p className={`${body} mt-2`}>{t.missions.example.intro}</p></figcaption>
        <ServiceTable caption={ui.caption} headers={ui.headers} rows={t.missions.example.rows} captionHidden />
      </figure>}
    </Section>

    {locale === "fr" && (
      <Section id="formats" title="Quelle forme de direction financière externalisée choisir ?">
        <dl className="divide-y divide-border">
          {dafFormats.map(([need, label, url]) => (
            <div key={url} className="grid items-center sm:grid-cols-2 sm:gap-6 py-3">
              <dt className={body}>{need}</dt>
              <dd><PublishedLocaleLink locale={locale} href={url} className={link}>{label}</PublishedLocaleLink></dd>
            </div>
          ))}
        </dl>
      </Section>
    )}

    <Section id="expert-comptable" tinted={locale === "fr"} title={decisions.comparison.title}>
      <p className={body}>{t.accounting.text}</p>
      <ServiceTable caption={decisions.comparison.title} headers={decisions.comparison.headers} rows={decisions.comparison.rows} captionHidden />
      <HappyScribeLink locale={locale} />
    </Section>

    {locale !== "fr" && cases}
    {locale !== "fr" && method}

    <Section id="tarifs" title={t.pricing.heading}>
      <p className={`${body} font-medium text-foreground`}>{t.pricing.intro}</p>
      <div className="my-6 border-l-2 border-iter-violet pl-5">
        <h3 className="font-semibold">{{
          fr: "Que recevez-vous chaque mois avec la formule Essentiel ?",
          en: "What do you get each month with the Essentiel plan?",
          es: "¿Qué incluye cada mes el plan Essentiel?",
        }[locale]}</h3>
        <p className={body}>{{
          fr: "Votre DAF prépare le reporting mensuel et le prévisionnel de trésorerie. Lors de la revue financière, vous examinez ensemble les écarts et les décisions à prendre. Pour un recrutement, vous pouvez par exemple comparer le solde de trésorerie avec une arrivée en mars ou en juin.",
          en: "Your CFO prepares the monthly report and cash flow forecast. At the finance review, you discuss variances and decide what to do next. For a new hire, you could compare cash balances for a March start against a June start.",
          es: "Su CFO prepara el informe mensual y la previsión de tesorería. En la reunión de seguimiento, revisan las desviaciones y acuerdan los próximos pasos. Si prevé contratar, por ejemplo, puede comparar cómo quedaría la tesorería si la incorporación fuera en marzo o en junio.",
        }[locale]}</p>
      </div>
      {t.pricing.paragraphs.map(text => <p key={text} className={body}>{renderInlineMarkdownLinks(text.replace(/\]\((\/[^)]+)\)/g, (_, linkPath: string) => `](${href(linkPath)})`))}</p>)}
      <PublishedLocaleLink locale={locale} href={href(t.pricing.link.href)} className={link}>{t.pricing.link.label}</PublishedLocaleLink>
    </Section>

    {locale === "fr" && method}

    <Section id="pourquoi-iter" title={t.experts.heading} tinted={locale !== "fr"}>
      <p className={body}>{t.experts.intro}</p>
      <div id="experts" className="scroll-mt-24">
              <ul className="mt-6 grid sm:grid-cols-2 gap-4">
                {experts.map((e) => {
                  // Strapi ne renvoie pas toujours la photo : repli sur le
                  // portrait local (Florent apparaissait sans visage).
                  const photo =
                    strapiMediaUrl(e.photo) ||
                    strapiMediaUrl(getFallbackTeamMembers(locale).find((m) => m.slug === e.slug)?.photo);
                  return (
                    <li key={e.slug} className="site-card rounded-2xl border border-border/50 p-4 sm:p-5 flex items-center gap-4">
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl overflow-hidden bg-iter-violet/10">
                        {photo && (
                          <Image
                            src={photo}
                            alt={`${e.firstName} ${e.lastName}, ${e.role}, Iter Advisors`}
                            fill
                            className="object-cover object-top"
                            sizes="80px"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-base font-semibold font-heading text-foreground">
                          <PublishedLocaleLink locale={locale} href={aboutHref(locale, e.slug)} className="hover:text-iter-violet">
                            {e.firstName} {e.lastName}
                          </PublishedLocaleLink>
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground">{e.role}</p>
                        {e.linkedIn && (
                          <a
                            href={e.linkedIn}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-1.5 text-xs text-iter-violet hover:underline"
                            aria-label={`${ui.linkedIn} ${e.firstName} ${e.lastName}`}
                          >
                            <Linkedin size={13} />
                            LinkedIn
                          </a>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
      </div>
      {t.experts.paragraphs.map(text => <p className={body} key={text}>{text}</p>)}
      <PublishedLocaleLink locale={locale} href={href("/ressources/ia-finance")} className={link}>{ui.ai}</PublishedLocaleLink>
      <p className="text-sm text-muted-foreground">{locale === "fr" ? "Cette mise à jour détaille trois missions clients et illustre les livrables à partir de données fictives." : decisions.financeRevision}</p>
      <PageByline locale={locale} author={AUTHOR} dateModified={dateModified} dateLabel={locale === "fr" && dateModified === DAF_PILLAR_MODIFIED ? DAF_PILLAR_MODIFIED_LABEL : undefined} />
    </Section>

    <Section id="faq" title={ui.faq}>
      <ServiceFaq items={faq.map(item => ({ question: item.question, answer: renderInlineMarkdownLinks(item.answer.replace(/\]\((\/[^)]+)\)/g, (_, linkPath: string) => `](${href(linkPath)})`)) }))} />
      <p className="my-5"><PublishedLocaleLink locale={locale} href={CFO_ALTERNATIVE_PATHS[locale]} className={link}>{{ fr: "Comparer Iter Advisors aux autres solutions de direction financière", en: "Compare Iter Advisors with other finance setups", es: "Comparar Iter Advisors con otras organizaciones financieras" }[locale]}</PublishedLocaleLink></p>
      <nav id="secteurs" aria-label={ui.sectors} className="scroll-mt-24 text-sm"><p className="font-semibold mb-3">{ui.explore}</p><ul className="flex flex-wrap gap-x-5 gap-y-3">{[[locale === "fr" ? "Startups et SaaS" : locale === "en" ? "Startups and SaaS" : "Startups y SaaS", "/fractional-cfo-startups"], ["E-commerce", "/daf-externalise/ecommerce"], [ui.industry, "/daf-externalise/industrie"], ["Deep-tech", "/daf-externalise/deep-tech"]].map(([label, sectorPath]) => <li key={sectorPath}><PublishedLocaleLink locale={locale} href={href(sectorPath)} className={link}>{label}</PublishedLocaleLink></li>)}</ul></nav>
    </Section>

    <ServiceContact locale={locale} title={t.contact.heading} text={t.contact.text} href={href(t.contact.href)} label={t.hero.cta} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJson({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${SITE}${path}#service-offer`,
            serviceType: ui.service,
            name: t.hero.h1,
            description: t.meta.description,
            provider: { "@id": `${SITE}/#organization` },
            mainEntityOfPage: { "@id": `${SITE}${path}#webpage` },
            audience: { "@type": "BusinessAudience", audienceType: { fr: "PME, startups et scale-ups", en: "SMEs, startups and scale-ups", es: "Pymes, startups y scale-ups" }[locale] },
            areaServed: [
              { "@type": "Country", name: "France" },
              { "@type": "Country", name: ui.spain },
            ],
            url: `${SITE}${path}`,
            offers: {
              "@type": "Offer",
              description: t.pricing.intro,
              url: `${SITE}${path}#tarifs`,
              priceSpecification: indicativePriceSpecification(
                COMPANY.dafMonthlyPrice.min, COMPANY.dafMonthlyPrice.max, locale === "fr" ? "mois" : locale === "en" ? "month" : "mes",
              ),
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJson(
            { ...editorialWebPageSchema({
              path,
              name: t.meta.title,
              description: t.meta.description,
              locale,
              author: AUTHOR,
              datePublished: DAF_PILLAR_PUBLISHED,
              dateModified,
            }), mainEntity: { "@id": `${SITE}${path}#service-offer` }, contributor: { "@id": personId(PEOPLE.florent.slug) } },
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJson(
            faqPageSchema(
              faq.map((item) => ({ question: item.question, answer: stripInlineMarkdown(item.answer) })),
            ),
          ),
        }}
      />
    </PageLayout>;
}
