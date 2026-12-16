import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import { LabChecks, ToolExercise, LabDirectoryLink } from '../LabToolLinks';
import { labTools } from '@/lib/content/lab-tools';
import { demoIds } from '@/lib/content/lab-demos';
import { parityHref } from '@/lib/locale-route-map';

describe('tool reviews and LAB', () => {
  for (const locale of ['fr','en','es'] as const) {
    it('links each relevant review to an existing control and back in ' + locale, () => {
      const hub = parityHref('/ressources/ia-finance', locale);
      const html = renderToStaticMarkup(<LabChecks locale={locale} />);
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const links = [...doc.querySelectorAll('a')].map(a => a.getAttribute('href'));
      expect(links.length).toBe(Object.keys(labTools).length);
      expect(renderToStaticMarkup(<LabDirectoryLink locale={locale} />)).toContain(hub + '#automatisations');
      for (const [slug, item] of Object.entries(labTools)) {
        const tool = parityHref('/ressources/outils/' + slug, locale);
        if (locale !== 'fr') expect(tool.startsWith('/' + locale + '/')).toBe(true);
        expect(links).toContain(tool + '#automation');
        const text = renderToStaticMarkup(<ToolExercise slug={slug} locale={locale} />);
        expect(text).toContain(item[locale][0]);
        expect(text).toContain(hub + '#' + item.target);
        expect([...demoIds, ...[...doc.querySelectorAll('[id]')].map(el => el.id)]).toContain(item.target);
      }
      expect(renderToStaticMarkup(<ToolExercise slug="carta" locale={locale} />)).toBe('');
    });
  }
});
