import PageByline from '@/components/PageByline';
import { getToolCategoryEditorial } from '@/lib/content/tool-category-editorial';
import type { Locale } from '@/lib/i18n';
import { jsonLdString } from '@/lib/schemas';
import { ITER_AUTHOR } from '@/lib/schemas/editorial';

/** Cabinet attribution does not claim that a named expert has personally reviewed this comparison. */
export default function CategoryEditorial({ slug, locale }: { slug: string; locale: Locale }) {
  const editorial = getToolCategoryEditorial(slug, locale);
  if (!editorial) return null;
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(editorial.schema) }} />
    <PageByline locale={locale} author={ITER_AUTHOR} dateModified={editorial.dateModified} className="mb-6" />
  </>;
}
