import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactNode } from 'react';
import ClientsPage from '@/components/pages/ClientsPage';
import { clients, getClientsPageContent } from '@/lib/content/clients';
import { ORGANIZATION_ID, WEBSITE_ID } from '@/lib/schemas/identity';

vi.mock('@/components/PageLayout', () => ({ default: ({ children }: { children: ReactNode }) => <main>{children}</main> }));

describe('client page schema', () => {
  for (const [locale, path, language] of [
    ['fr', '/clients', 'fr-FR'],
    ['en', '/en/clients', 'en-GB'],
    ['es', '/es/clientes', 'es-ES'],
  ] as const) {
    it(`describes the ${locale} page without redefining the cabinet`, () => {
      const doc = new DOMParser().parseFromString(renderToStaticMarkup(<ClientsPage locale={locale} />), 'text/html');
      const schemas = [...doc.querySelectorAll('script[type="application/ld+json"]')].map(script => JSON.parse(script.textContent!));
      const page = schemas.find(schema => schema['@type'] === 'CollectionPage');
      expect(schemas.filter(schema => schema['@id'] === ORGANIZATION_ID)).toHaveLength(0);
      expect(page).toMatchObject({
        '@id': `https://www.iteradvisors.com${path}#webpage`,
        url: `https://www.iteradvisors.com${path}`,
        inLanguage: language,
        name: getClientsPageContent(locale).h1,
        description: getClientsPageContent(locale).meta.description,
        publisher: { '@id': ORGANIZATION_ID },
        isPartOf: { '@id': WEBSITE_ID },
      });
      expect(page.name).toBe(doc.querySelector('h1')!.textContent);
      expect(page.mentions.map((client: { name: string }) => client.name)).toEqual(clients.map(client => client.name));
      for (const client of page.mentions) expect(doc.body.textContent).toContain(client.name);
      expect(page).not.toHaveProperty('datePublished');
      expect(page).not.toHaveProperty('aggregateRating');
    });
  }
});
