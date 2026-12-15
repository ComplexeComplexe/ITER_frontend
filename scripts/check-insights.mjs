/** Check the publication contract against built HTML, not just component props. */
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { INSIGHTS, INSIGHT_PATHS } = require('../lib/content/insights.ts');
const { publishedPaths } = require('../lib/locale-route-map.ts');
const { REMUNERATION_ALTS } = require('../lib/content/director-remuneration-guide.ts');

const base = 'https://www.iteradvisors.com';
const htmlAt = path => readFileSync(`.next/server/app${path}.html`, 'utf8');
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map(m => m[0]);
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
const metas = (html, name) => tags(html, 'meta').filter(t => attr(t, 'property') === name || attr(t, 'name') === name).map(t => attr(t, 'content'));
const sitemap = readFileSync('.next/server/app/sitemap.xml.body', 'utf8');
const walk = obj => {
  if (!obj || typeof obj !== 'object') return [];
  return [obj, ...Object.values(obj).flatMap(walk)];
};
let checked = 0;
for (const locale of ['fr', 'en', 'es']) {
  const path = INSIGHT_PATHS[locale];
  const html = htmlAt(path);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: H1`);
  assert.ok(sitemap.includes(`<loc>${base}${path}</loc>`), `${path}: sitemap`);
  assert.ok(metas(html, 'robots').some(m => m.includes('max-image-preview:large') && !m.includes('noindex')), `${path}: robots`);
  for (const [lang, target] of Object.entries({ 'fr-FR': INSIGHT_PATHS.fr, 'en-GB': INSIGHT_PATHS.en, 'es-ES': INSIGHT_PATHS.es, 'x-default': INSIGHT_PATHS.fr })) {
    assert.ok(tags(html, 'link').some(t => attr(t, 'hrefLang') === lang && attr(t, 'href') === base + target), `${path}: ${lang}`);
  }
  for (const item of INSIGHTS) {
    assert.ok(html.includes(`href="${item.paths[locale]}"`), `${path}: article link`);
    assert.equal(publishedPaths(item.source)?.[locale], item.paths[locale], `${item.source}: published route`);
    assert.ok(existsSync(`public${item.image.src}`), `${item.source}: image file`);
    assert.ok(item.image.width >= 1200 && item.image.width * item.image.height > 300000, `${item.source}: image dimensions`);
    const article = htmlAt(item.paths[locale]);
    if (item.source.includes('/cash-burn-') && locale === 'es') {
      const body = article.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]?.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, '') || '';
      assert.match(body, /cash burn/i);
      assert.match(body, /runway/i);
      assert.doesNotMatch(body, /\b(?:pista|quema de efectivo|tasa de quemado)\b/i, 'Check Spanish financial terminology after glossary links are inserted');
    }
    assert.ok(sitemap.includes(`<loc>${base}${item.paths[locale]}</loc>`), `${item.source}: sitemap ${locale}`);
    assert.ok(tags(article, 'a').some(a => attr(a, 'href') === path), `${item.source}: missing return to ${path}`);
    assert.ok(tags(article, 'a').some(a => attr(a, 'rel') === 'author' && attr(a, 'href')), `${item.source}: author link ${locale}`);
    const links = tags(article, 'link');
    for (const [lang, target] of Object.entries({ 'fr-FR': item.paths.fr, 'en-GB': item.paths.en, 'es-ES': item.paths.es, 'x-default': item.paths.fr })) {
      assert.ok(links.some(t => attr(t, 'hrefLang') === lang && attr(t, 'href') === base + target), `${item.source}: ${locale} to ${lang}`);
    }
    assert.ok(links.some(t => attr(t, 'rel') === 'canonical' && attr(t, 'href') === base + item.paths[locale]), `${item.source}: canonical`);
    assert.deepEqual(metas(article, 'og:image'), [base + item.image.src], `${item.source}: og image ${locale}`);
    assert.deepEqual(metas(article, 'twitter:image'), [base + item.image.src], `${item.source}: Twitter image ${locale}`);
    const schemas = [...article.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m => walk(JSON.parse(m[1])));
    const posting = schemas.find(s => s['@type'] === 'BlogPosting' || s['@type'] === 'Article');
    assert.ok(posting, `${item.source}: Article`);
    assert.equal(posting.url, base + item.paths[locale], `${item.source}: Article URL ${locale}`);
    assert.ok(JSON.stringify(posting.image || '').includes(item.image.src), `${item.source}: Article image ${locale}`);
    assert.ok(posting.datePublished && posting.dateModified && posting.author, `${item.source}: authorship and dates`);
    const allowedAlts = [item.image.alt[locale], ...(item.source.includes('remuneration-dirigeant') ? [REMUNERATION_ALTS[locale]] : [])];
    assert.ok(tags(article, 'img').some(t => (attr(t, 'src') || '').includes(encodeURIComponent(item.image.src)) && allowedAlts.includes(attr(t, 'alt'))), `${item.source}: visible image and localized alt ${locale}`);
    checked++;
  }
}
console.log(`Insights checks passed: 3 hubs, ${checked} articles, canonical routes, hreflang, sitemap, visible/social/Article images, authors and dates.`);
