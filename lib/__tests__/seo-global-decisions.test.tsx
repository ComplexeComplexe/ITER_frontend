import blocks from '../content/seo-decision-answers.json';
import { parityHref } from '../locale-route-map';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import config from '../../next.config';
import sitemap from '../../app/sitemap';
import { CFO_ALTERNATIVE_PATHS } from '../content/cfo-alternatives';
import { PENNYLANE_ALTERNATIVE_PATHS } from '../content/pennylane-alternatives';
import { generateToolArticleSchema } from '../schemas/toolSchemas';
import { tools } from '@/data/tools';
import evidence from '@/data/toolFeatureEvidence.json';
import ToolFeatureEvidence from '@/components/Outils/ToolFeatureEvidence';

describe('global SEO decisions preserve canonical ownership and factual feature claims', () => {
  it('keeps new comparison pages in reciprocal sitemap clusters without reviving the retired comparison alias', async () => {
    const entries = sitemap();
    const redirects = await config.redirects!();
    for (const paths of [CFO_ALTERNATIVE_PATHS, PENNYLANE_ALTERNATIVE_PATHS]) for (const path of Object.values(paths)) {
      const page = entries.filter(row => row.url === 'https://www.iteradvisors.com' + path);
      expect(page, path).toHaveLength(1);
      for (const target of Object.values(paths)) expect(Object.values(page[0].alternates!.languages!)).toContain('https://www.iteradvisors.com' + target);
      expect(redirects.find(rule => rule.source === path), path).toBeUndefined();
    }
    expect(redirects.find(rule => rule.source === '/ressources/blog/daf-externalise-vs-alternatives')).toMatchObject({ destination: '/ressources/blog/daf-externalise-vs-daf-salarie' });
    for (const [source, destination] of [['/tarifs-daf-externalise', '/daf-externalise/tarifs'], ['/es/precios-cfo-externo', '/es/externalizacion-daf/precios'], ['/es/cfo-externo-barcelona', '/es/cfo-externalizado-barcelona']]) {
      expect(redirects.find(rule => rule.source === source)).toMatchObject({ destination, statusCode: 301 });
      expect(redirects.find(rule => rule.source === destination)).toBeUndefined();
    }
  });
  it('links each direct answer to a published canonical page in the matching language', () => {
    const urls = new Set(sitemap().map(row => row.url));
    const sections = blocks as Record<string, Partial<Record<'fr' | 'en' | 'es', { links?: { href: string }[] }[]>>>;
    for (const locales of Object.values(sections)) for (const locale of ['fr', 'en', 'es'] as const) for (const section of locales[locale] ?? []) for (const link of section.links ?? []) {
      if (link.href.startsWith('/')) expect(urls.has('https://www.iteradvisors.com' + parityHref(link.href, locale)), `${locale}: ${link.href}`).toBe(true);
    }
  });
  it('only declares explicitly confirmed capabilities and renders their plan limitations in every language', () => {
    for (const tool of tools) {
      const item = evidence[tool.slug as keyof typeof evidence];
      expect(item, tool.slug).toBeDefined();
      const schema = generateToolArticleSchema(tool);
      const confirmed = item.locales.fr.rows.filter(row => row.status === 'yes').map(row => row.feature);
      expect(schema.about.featureList ?? []).toEqual(confirmed);
      expect(schema.about).not.toHaveProperty('offers');
      expect(schema.about).not.toHaveProperty('aggregateRating');
      for (const locale of ['fr', 'en', 'es'] as const) {
        const html = renderToStaticMarkup(<ToolFeatureEvidence slug={tool.slug} locale={locale} />);
        expect(html).toContain(item.source.replace(/&/g, '&amp;'));
        expect(html).toContain('data-tool-evidence');
        expect((html.match(/<tbody>/g) ?? []).length).toBe(1);
        if (locale !== 'fr') expect(html).not.toContain('Documentation éditeur vérifiée');
        if (locale === 'fr') expect(html).toContain('Documentation éditeur vérifiée');
      }
    }
    expect(generateToolArticleSchema(tools.find(tool => tool.slug === 'sage')!).about).not.toHaveProperty('featureList');
  });
});
