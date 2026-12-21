import BlogPostPage from "@/components/pages/BlogPostPage";
import BlogPostPageRefonte from "@/components/pages/BlogPostPageRefonte";
import GlossaryWorkshop from "@/components/finance/GlossaryWorkshop";
import GlossaryNote from "@/components/GlossaryNote";
import CaseDirectory from "@/components/finance/CaseDirectory";
import GlossairePage from "@/components/pages/GlossairePage";
import HappyScribeLink from "@/components/finance/HappyScribeLink";
import { ToolExercise, LabDirectoryLink } from '@/components/finance/LabToolLinks';
import InsightLinks from '@/components/blog/InsightLinks';
import ToolFeatureEvidence from '@/components/Outils/ToolFeatureEvidence';
import CategoryEditorial from '@/components/Outils/CategoryEditorial';
import BlogRelatedArticles from '@/components/blog/BlogRelatedArticles';
import { getRelatedArticles } from '@/lib/related-articles';
import BlogListingPage from '@/components/pages/BlogListingPage';
import { getStaticBlogListing } from '@/lib/blog-listing';
import SeoDecisionAnswers from '@/components/SeoDecisionAnswers';
import { InvoiceResourceCard } from '@/components/pages/ElectronicInvoicingPage';
import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { notFound } from 'next/navigation';
import PageLayout from '@/components/PageLayout';
import Footer from '@/components/Footer';
import type { Locale } from '@/lib/i18n';
import { parityHref } from '@/lib/locale-route-map';
import { buildMetadata } from '@/lib/metadata';
import registry from './editorial-locales/registry.json';
import { editorialText, editorialHtml } from './editorial-text';
import { editorialAsset } from './editorial-assets';
import { EDITORIAL_SOURCE_PAGES } from './editorial-source-pages';
import { withInsightImage } from './insights';

type TargetLocale = Exclude<Locale, 'fr'>;
const technical = new Set(['locale', 'slug', 'id', 'key', 'className', 'class', 'style', 'categorySlug', 'type', 'role', 'variant', 'icon', 'color', 'size', 'width', 'height', 'sizes', 'src', 'srcSet',    'dateTime', 'publishedDate', 'updatedDate', 'modifiedDate', 'referencesKey', 'code', '@type', '@context', 'datePublished', 'dateModified', 'datePosted', 'validThrough', 'employmentType', 'unitText', 'currency', 'addressCountry', 'postalCode', 'streetAddress']);
function data(value: unknown, locale: TargetLocale, key = ''): unknown {
  if (key === 'inLanguage') return locale === 'en' ? 'en-GB' : 'es-ES';
  if (typeof value === 'string' && editorialAsset(value, locale) !== value) return editorialAsset(value, locale);
  if (technical.has(key)) return value;
  if (typeof value === 'string') {
    if (key === '__html') {
      try { return JSON.stringify(data(JSON.parse(value), locale)).replace(/</g, '\\u003c'); }
      catch { return editorialHtml(value, locale); }
    }
    if (value.startsWith('/') || value.startsWith('https://www.iteradvisors.com')) {
      // Person and Organization IDs identify one entity across languages.
      if (key === '@id' && /#(?:person|organization|website)$/.test(value)) return value;
      return parityHref(value, locale);
    }
    // NATIF-EN-ES (2026-10-17) — un corps d'article passé en prop `html` à un
    // composant client (gabarit fiscal, articles) arrivait ici comme une seule
    // chaîne : le dictionnaire, indexé par phrase, ne la trouvait pas et le
    // français sortait tel quel sur les pages EN et ES (citation « On voit
    // trop d'entrepreneurs… » sur la page IRPF anglaise). Une chaîne qui
    // contient des balises est traduite nœud par nœud, comme un __html.
    if (/<[a-z][^>]*>/i.test(value)) return editorialHtml(value, locale);
    return editorialText(value, locale);
  }
  if (Array.isArray(value)) return value.map(item => data(item, locale));
  if (value && typeof value === 'object' && !isValidElement(value)) {
    // Do not flatten dates, promises, icon constructors or other React objects.
    if (Object.getPrototypeOf(value) !== Object.prototype) return value;
    return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, data(item, locale, name)]));
  }
  return value;
}

/** Resolve only Server Components; preserve client boundaries and their state.
 * All classes, sections, anchors and original French source components survive.
 * Client components receive translated data and their normal locale parameter.
 */
async function localizedTree(node: ReactNode, locale: TargetLocale): Promise<ReactNode> {
  if (node && typeof node === 'object' && 'then' in node) return localizedTree(await node, locale);
  if (typeof node === 'string') return editorialText(node, locale);
  if (Array.isArray(node)) {
    const children = await Promise.all(node.map(child => localizedTree(child, locale)));
    // NATIF-EN-ES phase 2 (2026-10-18) — JSX sépare « </Link>{" "}— l'une de… »
    // en un nœud espace et un nœud texte ; traduit, le second commence par « : »
    // et l'espace française réapparaissait devant (« externalizado : una »).
    for (let i = 0; i < children.length - 1; i++) {
      if (typeof children[i] === 'string' && /^\s+$/.test(children[i] as string) && typeof children[i + 1] === 'string' && /^[:;]/.test(children[i + 1] as string)) children[i] = '';
    }
    return children.map((child, index) => isValidElement(child) && child.key === null ? cloneElement(child, { key: `localized-${index}` }) : child);
  }
  if (!isValidElement(node)) return node;
  const element = node as ReactElement<Record<string, unknown>>;
  const original = element.props;
  const props = Object.fromEntries(Object.entries(original).filter(([key]) => key !== 'children').map(([key, value]) => [key, data(value, locale, key)]));
  const children = await localizedTree(original.children as ReactNode, locale);
  const type = element.type as unknown as { $$typeof?: symbol; $$id?: string };
  // The blog templates combine this root with the untranslated source slug.
  // Localise the complete URL when traversing the rendered links and schema.
  if (element.type === BlogPostPage || element.type === BlogPostPageRefonte) {
    const source = original.breadcrumbs as { blogHref: string };
    props.breadcrumbs = { ...(props.breadcrumbs as object), blogHref: source.blogHref };
  }
  if (element.type === GlossaryWorkshop) return <GlossaryWorkshop slug={original.slug as string} locale={locale} />;
  if (element.type === GlossaryNote) return <GlossaryNote locale={locale} path={original.path as string} />;
  if (element.type === InsightLinks) return <InsightLinks locale={locale} path={original.path as string} />;
  if (element.type === ToolExercise) return <ToolExercise slug={original.slug as string} locale={locale} />;
  if (element.type === LabDirectoryLink) return <LabDirectoryLink locale={locale} />;
  if (element.type === GlossairePage) return <GlossairePage locale={locale} />;
  if (element.type === CaseDirectory) return <CaseDirectory locale={locale} />;
  if (element.type === HappyScribeLink) return <HappyScribeLink locale={locale} />;
  if (element.type === ToolFeatureEvidence) return <ToolFeatureEvidence slug={original.slug as string} locale={locale} />;
  if (element.type === CategoryEditorial) return <CategoryEditorial slug={original.slug as string} locale={locale} />;
  // Select genuinely published target-language articles before rendering their cards.
  if (element.type === BlogListingPage) return localizedTree(BlogListingPage({ locale, articles: getStaticBlogListing(locale) }), locale);
  if (element.type === BlogRelatedArticles && typeof original.currentSlug === 'string') {
    const currentSlug = original.currentSlug ? parityHref(`/ressources/blog/${original.currentSlug}`, locale).split('/').pop() ?? '' : '';
    return <BlogRelatedArticles locale={locale} items={getRelatedArticles(locale, currentSlug, props.category as string | undefined, 3)} />;
  }
  if (element.type === SeoDecisionAnswers) return <SeoDecisionAnswers topic={original.topic as Parameters<typeof SeoDecisionAnswers>[0]['topic']} locale={locale} />;
  if (element.type === Footer) return <Footer locale={locale} />;
  if (element.type === InvoiceResourceCard) return <InvoiceResourceCard locale={locale} />;
  if (element.type === PageLayout) return <PageLayout locale={locale}>{children}</PageLayout>;
  // React marks imported client boundaries; invoking one would break its hooks.
  const client = type?.$$typeof === Symbol.for('react.client.reference');
  if (client && ('locale' in props || (type.$$id?.includes('/components/') || type.$$id?.includes('/app/')))) props.locale = locale;
  if (typeof element.type === 'function' && !client) {
    const render = element.type as (props: Record<string, unknown>) => ReactNode | Promise<ReactNode>;
    return localizedTree(await render({ ...props, children }), locale);
  }
  return cloneElement(element, props, children);
}
export const EDITORIAL_REGISTRY = registry;
export function editorialSourceFor(path: string) {
  return Object.entries(registry).find(([, page]) => page.sharedEditorial && Object.values(page.paths).includes(path));
}
export function editorialMetadata(source: string, locale: TargetLocale) {
  const page = registry[source as keyof typeof registry];
  if (!page) notFound();
  return withInsightImage(buildMetadata({ locale, title: editorialText(page.title, locale), description: editorialText(page.description, locale), path: page.paths[locale], localizedPaths: page.paths, noindex: page.noindex }), source, locale);
}
export default async function LocalizedEditorialPage({ source, locale, searchParams }: { source: string; locale: TargetLocale; searchParams?: Promise<Record<string, string | string[] | undefined>> }) {
  const entry = EDITORIAL_SOURCE_PAGES[source as keyof typeof EDITORIAL_SOURCE_PAGES];
  if (!entry) notFound();
  const render = entry.component as (props: { params: Promise<Record<string, string>>; searchParams: Promise<Record<string, string | string[] | undefined>> }) => ReactNode | Promise<ReactNode>;
  return localizedTree(await render({ params: Promise.resolve(entry.params), searchParams: searchParams ?? Promise.resolve({}) }), locale);
}
