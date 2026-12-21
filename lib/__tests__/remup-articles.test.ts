import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import posts from '@/lib/content/remup-articles.json';
import { blogPosts } from '@/lib/content/blog-posts';
import { REMUNERATION_GUIDE } from '@/lib/content/director-remuneration-guide';
import { BLOG_ILLUSTRATIONS } from '@/lib/blog-illustrations';
import { remupMetadata } from '@/components/pages/RemupArticlePage';
import { blogHreflangDisabled } from '@/lib/blog-hreflang';
import { articleSchema } from '@/lib/schemas';

describe('RemUp guest contributions', () => {
  for (const slug of Object.keys(posts) as Array<keyof typeof posts>) {
    it(`publishes ${slug} as a French article with truthful links and attribution`, () => {
      const post = posts[slug];
      expect(blogPosts.fr[slug]).toBeDefined();
      expect(blogHreflangDisabled(slug)).toEqual(['en', 'es']);
      const url = `https://www.iteradvisors.com/ressources/blog/${slug}`;
      expect(remupMetadata(slug).alternates).toEqual({canonical: url, languages: {fr: url, 'x-default': url}});
      expect(post.author).toBe('Eliott Godet');
      expect(post.meta.description.length).toBeLessThanOrEqual(160);
      const doc = new DOMParser().parseFromString(post.htmlContent, 'text/html');
      expect(doc.querySelector('h1,script,style')).toBeNull();
      expect(doc.body.textContent).not.toMatch(/500 audits|31,4|18,6|83 600|80 000|opposable à l'administration|de préférence au nom du dirigeant/);
      const booking = doc.querySelector('a[href="https://remup.fr/partenaire/iter-advisors/"]')!;
      expect(booking.getAttribute('rel')).toContain('nofollow');
      expect(booking.getAttribute('rel')).toContain('sponsored');
      expect(doc.querySelector('a[href="/daf-externalise"]')).not.toBeNull();
      const other = Object.keys(posts).find(key => key !== slug)!;
      expect(doc.querySelector(`a[href="/ressources/blog/${other}"]`)).not.toBeNull();
      expect(existsSync(path.join(process.cwd(), 'public', BLOG_ILLUSTRATIONS[slug].src))).toBe(true);
    });
  }
  it('links the existing remuneration guide to both contributions', () => {
    for (const guide of Object.values(REMUNERATION_GUIDE)) {
      for (const slug of Object.keys(posts)) expect(guide.htmlContent).toContain(`/ressources/blog/${slug}`);
      expect(guide.publishedDate).toBe('2026-10-21');
      expect(guide.updatedDate).toBe('2026-12-15');
    }
  });
  it('describes the external guest author without inventing a profile identity on another site', () => {
    const schema = articleSchema({ headline: 'Marque de PME', description: 'Contribution invitée', url: '/ressources/blog/marque-actif-immateriel-pme', authorName: 'Eliott Godet', authorUrl: 'https://remup.fr/equipe/eliott-godet/' });
    expect(schema.author).toEqual({ '@type': 'Person', name: 'Eliott Godet', url: 'https://remup.fr/equipe/eliott-godet/' });
  });
});
