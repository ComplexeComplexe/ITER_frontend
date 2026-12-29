import { describe, expect, it } from 'vitest';
import registry from '@/lib/content/editorial-locales/registry.json';
import { editorialText } from '@/lib/content/editorial-text';
import { tools } from '@/data/tools';
import { generateHowToSchema, generateToolArticleSchema, getToolAuthor } from '../schemas/toolSchemas';

describe('software guides without undocumented scores', () => {
  it('keeps the software subject, named author and dates without claiming a product rating', () => {
    for (const tool of tools) {
      const schema = generateToolArticleSchema(tool);
      expect(schema['@type']).toBe('Article');
      expect(schema.about).toMatchObject({ '@type': 'Thing', name: tool.name, url: tool.website });
      expect(schema.author).toEqual({ '@id': `https://www.iteradvisors.com${getToolAuthor(tool).url}#person` });
      expect(schema.dateModified >= schema.datePublished).toBe(true);
      expect(schema).not.toHaveProperty('reviewRating');
      expect(schema).not.toHaveProperty('aggregateRating');
      expect(tool).not.toHaveProperty('rating');
    }
  });

  it('keeps unique translated summaries for the guides and their Article markup', () => {
    const descriptions = new Set<string>();
    for (const tool of tools) {
      const source = `/ressources/outils/${tool.slug}`;
      const page = registry[source as keyof typeof registry];
      const article = generateToolArticleSchema(tool);
      expect(page.description, source).toBe(article.description);
      for (const locale of ['fr', 'en', 'es'] as const) {
        const description = locale === 'fr' ? article.description : editorialText(page.description, locale);
        expect(description.length, page.paths[locale]).toBeGreaterThanOrEqual(100);
        expect(description.length, page.paths[locale]).toBeLessThanOrEqual(160);
        expect(descriptions.has(description), page.paths[locale]).toBe(false);
        descriptions.add(description);
      }
    }
  });

  it('does not confuse a human implementation estimate with a machine-readable duration', () => {
    const steps = [{ step: 'Cadrer', detail: 'Définir le périmètre.' }];
    for (const duration of ['2 semaines', '1-3 semaines', undefined, 'P', 'PT']) {
      expect(generateHowToSchema('Outil', 'outil', steps, duration)).not.toHaveProperty('totalTime');
    }
    expect(generateHowToSchema('Outil', 'outil', steps, 'P2W').totalTime).toBe('P2W');
    expect(generateHowToSchema('Outil', 'outil', steps, 'PT30M').totalTime).toBe('PT30M');
  });
});
