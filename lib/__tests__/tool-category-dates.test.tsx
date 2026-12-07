import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import CategoryEditorial from '@/components/Outils/CategoryEditorial';
import { getToolCategoryEditorial } from '@/lib/content/tool-category-editorial';
import { categoryContent } from '@/data/categoryContent';
import sitemap from '@/app/sitemap';
import answers from '@/lib/content/seo-decision-answers.json';

describe('tool comparison dates describe the local editorial page', () => {
  it('renders the same recorded revision in the visible time, Article and sitemap across all 12 pages', () => {
    const entries = sitemap();
    const labels = { fr: 'mis à jour le', en: 'updated on', es: 'actualizado el' };
    for (const slug of Object.keys(categoryContent)) for (const locale of ['fr', 'en', 'es'] as const) {
      const editorial = getToolCategoryEditorial(slug, locale)!;
      const html = renderToStaticMarkup(<CategoryEditorial slug={slug} locale={locale} />);
      const page = entries.find(entry => entry.url === `https://www.iteradvisors.com${editorial.path}`)!;
      const document = new DOMParser().parseFromString(html, 'text/html');
      expect(document.querySelector('time')?.getAttribute('datetime')).toBe(editorial.dateModified);
      expect(html).toContain(labels[locale]);
      expect(editorial.schema).toMatchObject({ '@type': 'Article', dateModified: editorial.dateModified, author: { '@id': 'https://www.iteradvisors.com/#organization' } });
      expect(editorial.schema).not.toHaveProperty('datePublished');
      expect(editorial.schema).not.toHaveProperty('reviewedBy');
      expect(new Date(page.lastModified!).toISOString().slice(0, 10)).toBe(editorial.dateModified);
      expect(html).not.toMatch(/2026-12-07|2026-05-10/);
    }
  });
  it('uses the working official departure/arrival source in all three tax answers', () => {
    const json = JSON.stringify(answers);
    expect(json).not.toContain('https://www.impots.gouv.fr/international-particulier"');
    expect(json.match(/https:\/\/www\.impots\.gouv\.fr\/particulier\/je-pars-letranger-ou-jarrive-en-france/g)).toHaveLength(3);
  });
});
