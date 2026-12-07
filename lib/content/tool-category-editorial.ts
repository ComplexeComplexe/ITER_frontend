import { getCategoryContent } from '@/data/categoryContent';
import type { Locale } from '@/lib/i18n';
import { parityHref } from '@/lib/locale-route-map';
import { articleSchema } from '@/lib/schemas';
import { editorialText } from './editorial-text';
import { PAGE_REVISIONS } from './page-revisions';

/** Use recorded content revisions, not the current build date or an inferred publication date. */
export function getToolCategoryEditorial(slug: string, locale: Locale) {
  const content = getCategoryContent(slug);
  if (!content) return null;
  const path = parityHref(`/ressources/outils/${slug}`, locale);
  const dateModified = PAGE_REVISIONS[path];
  if (!dateModified) throw new Error(`Missing documented category revision: ${path}`);
  const translate = (text: string) => locale === 'fr' ? text : editorialText(text, locale);
  const headline = `${translate(content.title)} ${translate('pour PME : le comparatif de nos DAF externalisés')}`;
  return {
    path,
    dateModified,
    schema: {
      ...articleSchema({ headline, description: translate(content.intro), url: path, dateModified }),
      '@type': 'Article',
    },
  };
}
