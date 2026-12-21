import GlossaryNote from "@/components/GlossaryNote";
import { dafPricingGraph } from "@/lib/schemas/pillars";
import PageByline from "@/components/PageByline";
import { ITER_AUTHOR, type EditorialAuthor } from "@/lib/schemas/editorial";
import Link from "@/components/PublishedLocaleLink";
import { parityHref } from "@/lib/locale-route-map";
import { dafClusterHref } from "@/lib/path-localization";
import Image from "next/image";
import { ArrowRight, TrendingUp, BarChart3, Shield, Rocket, Settings, Target, Compass, Zap } from "lucide-react";
import ReactMarkdown, { type Components } from "react-markdown";
import { Locale } from "@/lib/i18n";
import { getContactPath } from "@/lib/navigation";
import { DafSubContent } from "@/lib/content/daf-sub";
import { parseDafSubFaqItem } from "@/lib/daf-sub-schema";
import type { CmsNavItem } from "@/lib/static-content";
import PageLayout from "@/components/PageLayout";
import Breadcrumb from "@/components/Breadcrumb";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import CaseProofLinks from "@/components/CaseProofLinks";

interface DafSubPageProps {
  locale: Locale;
  content: DafSubContent;
  cmsNavigation?: CmsNavItem[];
  author?: EditorialAuthor;
  contactContext?: string;
  /** Per-route hero illustration. Displayed below the hero text when provided. */
  heroImage?: { src: string; alt: string };
}

const sectionIcons = [TrendingUp, BarChart3, Shield, Rocket, Settings, Target, Compass, Zap];

/** Detect whether a section heading marks a FAQ block */
function isFaqHeading(heading?: string): boolean {
  if (!heading) return false;
  const h = heading.toLowerCase();
  return (
    h.startsWith("faq") ||
    h.includes("questions fréquentes") ||
    h.includes("questions frequentes")
  );
}

/**
 * Découpage Q/R des items de FAQ. Partagé avec buildDafSubFaqSchema pour que
 * l'accordéon visible et le JSON-LD FAQPage soient identiques au caractère
 * près (exigence Google).
 */
const parseFaqItem = parseDafSubFaqItem;

/** ReactMarkdown component overrides: inline elements only (no block <p>). */
const markdownComponents = (locale: Locale): Components => ({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  p: ({ node, ...props }) => <span {...props} />,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  a: ({ node, href, children, ...props }) => (
    <Link
      locale={locale}
      href={parityHref(href || "#", locale)}
      className="text-iter-violet underline underline-offset-2 hover:no-underline"
      {...props}
    >
      {children}
    </Link>
  ),
});

export default function DafSubPage({ locale, content, cmsNavigation, heroImage, author = ITER_AUTHOR, contactContext }: DafSubPageProps) {
  const mdComponents = markdownComponents(locale);
  const firstSection = content.sections[0];
  const bodySections = content.sections.slice(1);

  return (
    <PageLayout locale={locale} cmsNavigation={cmsNavigation}>
      {contactContext === "tarifs" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dafPricingGraph(locale, content)).replace(/</g, "\\u003c") }} />}

      {/* ─── Hero ─── */}
      <section className="site-hero bg-gradient-to-br from-background via-background to-iter-violet/5 pt-20 sm:pt-28 lg:pt-32 pb-12 sm:pb-16">
        <div className="container max-w-3xl">
          <Breadcrumb
            locale={locale}
            items={[
              { label: content.parentLabel, href: content.parentHref },
              { label: content.breadcrumbLabel },
            ]}
          />
          <div className="mt-6 sm:mt-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-foreground mb-6 sm:mb-8 leading-tight">
              {content.h1}
            </h1>

            {contactContext !== "tarifs" && content.modified && <PageByline locale={locale} author={author} dateModified={content.modified.date} dateLabel={content.modified.label} className="mb-6" />}

            {/* Intro paragraphs from section 0 */}
            {firstSection?.content.map((p, i) => {
              const IntroTag = contactContext === "tarifs" && i === 0 ? "p" : "div";
              return (
              <IntroTag
                key={i}
                className={`mb-4 leading-relaxed prose prose-sm max-w-none [&>p]:m-0 [&>strong]:font-semibold [&>strong]:text-foreground [&>a]:text-iter-violet [&>a]:underline [&>a]:underline-offset-2 hover:[&>a]:no-underline ${
                  i === 0
                    ? "text-base sm:text-lg text-foreground/80 font-medium"
                    : "text-sm sm:text-base text-muted-foreground"
                }`}
              >
                <ReactMarkdown components={mdComponents}>{p}</ReactMarkdown>
              </IntroTag>
              );
            })}
            {contactContext === "tarifs" && content.modified && <PageByline locale={locale} author={author} dateModified={content.modified.date} dateLabel={content.modified.label} className="mt-6" />}

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
              <Link
                locale={locale}
                href={getContactPath(locale) + `#${contactContext ?? "daf"}`}
                className="site-button site-button-primary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-iter-chartreuse text-iter-dark font-semibold hover:shadow-lg transition-all duration-300"
              >
                {content.ctaButton}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                locale={locale}
                href={content.parentHref}
                className="site-button site-button-secondary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-border/60 text-foreground font-medium hover:border-iter-violet hover:text-iter-violet transition-all"
              >
                {content.parentLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Optional hero illustration ─── */}
      {heroImage && !heroImage.src.endsWith(".svg") && (
        <section className="bg-background pt-0 pb-8 sm:pb-12">
          <div className="container max-w-3xl">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              width={800}
              height={450}
              sizes="(max-width: 816px) calc(100vw - 48px), 768px"
              className="rounded-2xl object-cover w-full"
              priority={false}
            />
          </div>
        </section>
      )}

      {/* ─── Body sections ─── */}
      <section className="site-section py-12 sm:py-16 lg:py-24 bg-background">
        <div className="container max-w-3xl">
          {bodySections.map((section, i) => {
            const isFaq = isFaqHeading(section.heading);
            const Icon = sectionIcons[i % sectionIcons.length];

            return (
              <div key={i} data-block-key={section.id ?? `section-${i + 1}`} id={section.id} className="scroll-mt-24 mb-12 sm:mb-16 lg:mb-20">

                {/* Section heading */}
                {section.heading && (
                  <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
                    <div className="w-10 sm:w-11 h-10 sm:h-11 rounded-xl bg-iter-violet/10 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-iter-violet" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold font-heading text-foreground leading-tight">
                      {section.heading}
                    </h2>
                  </div>
                )}

                {section.lead && <p className="site-copy text-base text-foreground mb-5"><ReactMarkdown components={mdComponents}>{section.lead}</ReactMarkdown></p>}

                {section.table && (
                  <div className="overflow-x-auto mb-6" role="region" aria-label={section.table.caption} tabIndex={0}>
                    <table className="w-full min-w-[640px] text-sm border-collapse">
                      <caption className="text-left text-muted-foreground mb-3">{section.table.caption}</caption>
                      <thead className="bg-iter-violet/5">
                        <tr>{section.table.headers.map(header => <th key={header} scope="col" className="p-3 text-left border-b border-border">{header}</th>)}</tr>
                      </thead>
                      <tbody>{section.table.rows.map(([name, ...cells]) => (
                        <tr key={name} className="even:bg-muted/30">
                          <th scope="row" className="p-3 text-left align-top border-b border-border">{name}</th>
                          {cells.map((cell, index) => <td key={index} className="p-3 align-top border-b border-border">{cell}</td>)}
                        </tr>
                      ))}</tbody>
                    </table>
                  </div>
                )}

                {/* FAQ accordion */}
                {isFaq ? (
                  <div className="space-y-3">
                    {section.content.map((item, j) => {
                      const faqItem = parseFaqItem(item);
                      if (faqItem) {
                        return (
                          <details
                            key={j}
                            className="group rounded-lg border border-border/60 bg-background"
                          >
                            <summary className="cursor-pointer p-4 sm:p-5 font-semibold text-foreground flex items-start justify-between gap-3 list-none">
                              <h3 className="text-base sm:text-lg font-heading m-0">
                                {faqItem.question}
                              </h3>
                              <span
                                aria-hidden="true"
                                className="text-iter-violet shrink-0 text-xl leading-none transition-transform group-open:rotate-45"
                              >
                                +
                              </span>
                            </summary>
                            <div className="site-copy px-4 sm:px-5 pb-4 sm:pb-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                              <ReactMarkdown components={mdComponents}>{faqItem.answer}</ReactMarkdown>
                            </div>
                          </details>
                        );
                      }
                      // Non-FAQ item inside a FAQ section — render as paragraph
                      return (
                        <div
                          key={j}
                          className="site-copy text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 prose prose-sm max-w-none [&>p]:m-0 [&>strong]:font-semibold [&>strong]:text-foreground [&>a]:text-iter-violet [&>a]:underline [&>a]:underline-offset-2"
                        >
                          <ReactMarkdown components={mdComponents}>{item}</ReactMarkdown>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* Regular prose paragraphs */
                  section.content.map((p, j) => (
                    <div
                      key={j}
                      className="site-copy text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 prose prose-sm max-w-none [&>p]:m-0 [&>strong]:font-semibold [&>strong]:text-foreground [&>a]:text-iter-violet [&>a]:underline [&>a]:underline-offset-2 hover:[&>a]:no-underline"
                    >
                      <ReactMarkdown components={mdComponents}>{p}</ReactMarkdown>
                    </div>
                  ))
                )}
              </div>
            );
          })}
          {content.sectorPath && <GlossaryNote path={content.sectorPath} locale={locale} />}
        </div>
      </section>

      {/* ─── Related Services ─── */}
      <section className="site-section bg-muted/30 py-16 sm:py-24">
        <div className="container">
          <span className="text-xs font-semibold uppercase tracking-widest text-iter-violet mb-3 block">
            {locale === "fr" ? "Services liés" : locale === "en" ? "Related services" : "Servicios relacionados"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-8 sm:mb-10">
            {locale === "fr"
              ? "Découvrez nos autres expertises"
              : locale === "en"
                ? "Discover our other services"
                : "Descubra nuestros otros servicios"}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {[
              {
                title:
                  locale === "fr"
                    ? "DAF externalisé"
                    : locale === "en"
                      ? "Fractional CFO"
                      : "CFO externo",
                href:
                  dafClusterHref("", locale),
                icon: TrendingUp,
              },
              {
                title:
                  locale === "fr"
                    ? "DAF à temps partagé"
                    : locale === "en"
                      ? "Recurring Fractional CFO"
                      : "CFO a tiempo parcial",
                href:
                  dafClusterHref("temps-partage", locale),
                icon: Rocket,
              },
              {
                title:
                  locale === "fr"
                    ? "DAF de transition"
                    : locale === "en"
                      ? "Interim CFO"
                      : "CFO de transición",
                href:
                  dafClusterHref("transition", locale),
                icon: BarChart3,
              },
              {
                title:
                  locale === "fr"
                    ? "Métier de DAF"
                    : locale === "en"
                      ? "CFO role & skills"
                      : "Funciones del CFO",
                href:
                  dafClusterHref("metier", locale),
                icon: Shield,
              },
              {
                title:
                  locale === "fr"
                    ? "Tarifs du DAF externalisé"
                    : locale === "en"
                      ? "CFO pricing"
                      : "Precios del CFO externo",
                href:
                  dafClusterHref("tarifs", locale),
                icon: Target,
              },
              {
                title:
                  locale === "fr"
                    ? "DAF externalisé par secteur"
                    : locale === "en"
                      ? "CFO by industry"
                      : "CFO externo por sector",
                href:
                  parityHref("/daf-externalise/secteurs", locale),
                icon: Compass,
              },
            ].map((service, i) => (
              <Link
                locale={locale}
                key={i}
                href={parityHref(service.href, locale)}
                className="site-card group flex items-center gap-4 bg-background border border-border/50 rounded-2xl p-5 sm:p-6 hover:border-iter-violet/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-iter-violet/10 flex items-center justify-center shrink-0 group-hover:bg-iter-violet/20 transition-colors">
                  <service.icon size={20} className="text-iter-violet" strokeWidth={1.5} />
                </div>
                <span className="site-copy font-semibold text-foreground group-hover:text-iter-violet transition-colors text-sm sm:text-base">
                  {service.title}
                </span>
                <ArrowRight
                  size={16}
                  className="ml-auto text-foreground/30 group-hover:text-iter-violet transition-all group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection locale={locale} />
      {content.proofSlugs && <CaseProofLinks locale={locale} slugs={content.proofSlugs} />}
      <CTASection locale={locale} context={contactContext ?? "daf"} />
    </PageLayout>
  );
}
