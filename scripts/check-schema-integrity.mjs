import fs from 'node:fs';
import path from 'node:path';
import { require as tsRequire } from 'tsx/cjs/api';
const { COMPANY, COMPANY_PROFILES, ORG_ID, getCompanyIdentity } = tsRequire('../lib/company-facts.ts', import.meta.url);
const site = 'https://www.iteradvisors.com';
const root = '.next/server/app';
const urls = [...fs.readFileSync(`${root}/sitemap.xml.body`, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
function* nodes(value) {
  if (Array.isArray(value)) { for (const item of value) yield* nodes(item); }
  else if (value && typeof value === 'object') { yield value; for (const item of Object.values(value)) yield* nodes(item); }
}
const errors = [], skipped = [], people = new Map();
let checked = 0, articles = 0, services = 0, profiles = 0, prices = 0;
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const file = path.join(root, pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`);
  if (!fs.existsSync(file)) { skipped.push(pathname); continue; }
  checked++;
  const html = fs.readFileSync(file, 'utf8');
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
  const locale = pathname.startsWith('/en/') || pathname === '/en' ? 'en' : pathname.startsWith('/es/') || pathname === '/es' ? 'es' : 'fr';
  const organizations = [...nodes(schemas)].filter(node => node['@id'] === ORG_ID && node.legalName);
  if (organizations.length !== 1) errors.push(`${pathname}: expected one full canonical Organization`);
  // A named @id reference is allowed; repeating descriptive facts creates a second definition.
  const definedOrganizations = [...nodes(schemas)].filter(node => node['@id'] === ORG_ID && node.name && Object.keys(node).some(key => !['@id', '@type', 'name'].includes(key)));
  if (['/clients', '/en/clients', '/es/clientes'].includes(pathname) && definedOrganizations.length !== 1) errors.push(`${pathname}: duplicate or missing canonical Organization definition`);
  for (const organization of organizations) {
    if (JSON.stringify(organization.sameAs) !== JSON.stringify(COMPANY_PROFILES)) errors.push(`${pathname}: official company profiles differ from the registry`);
    if (organization.disambiguatingDescription !== getCompanyIdentity(locale)) errors.push(`${pathname}: company identity is missing or in the wrong language`);
    if (organization.legalName !== COMPANY.legalName || organization.taxID !== COMPANY.taxID || organization.vatID !== COMPANY.vatID) errors.push(`${pathname}: legal identity differs from approved facts`);
  }
  for (const node of nodes(schemas)) {
    const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
    const fail = message => errors.push(`${pathname}: ${message}`);
    if (types.includes('Organization') && node.mentions !== undefined) fail('mentions belongs on CreativeWork, not Organization');
    if (types.includes('ProfessionalService')) fail('deprecated ProfessionalService');
    if (types.includes('Person') && node.name && node['@id']) {
      if (!/\/(?:a-propos|about|quienes-somos)\//.test(pathname)) fail('full Person outside its profile page');
      if (!/^https:\/\/www\.iteradvisors\.com\/a-propos\/[^/#]+#person$/.test(node['@id'])) fail('noncanonical person identity');
      if (node.sameAs?.some(link => link.includes('malt.'))) fail('Malt in Person sameAs');
      if (!people.has(node.name)) people.set(node.name, new Set());
      people.get(node.name).add(node['@id']);
    }
    if (types.includes('ProfilePage')) {
      profiles++;
      if (node.dateModified && !/T.*(?:Z|[+-]\d\d:\d\d)$/.test(node.dateModified)) fail('profile date lacks time or timezone');
    }
    if (types.includes('Service')) {
      services++;
      if (!node['@id']) fail('service lacks ID');
      if (node.provider?.['@id'] !== `${site}/#organization`) fail('service provider lacks canonical organization');
      if (node.inLanguage) fail('inLanguage belongs on the page, not Service');
    }
    if ((types.includes('Article') || types.includes('BlogPosting')) && node.headline) {
      articles++;
      if (!node['@id'] || !node.inLanguage) fail('full article lacks identity or language');
      if (node.publisher?.['@id'] !== `${site}/#organization`) fail('article publisher lacks canonical organization');
      if (node.author?.name === 'Iter Advisors' && node.author['@id'] !== `${site}/#organization`) fail('cabinet author lacks canonical organization');
    }
    if (types.includes('UnitPriceSpecification')) {
      if (/^(?:MONTH|mois|month|mes)$/i.test(node.unitText ?? '') && (node.unitCode !== 'MON' || node.unitText === 'MONTH')) fail('monthly range lacks normalized MON unit');
      prices++;
      if (node.price !== undefined || !(Number(node.maxPrice) > Number(node.minPrice)) || node.valueAddedTaxIncluded !== false || node.priceCurrency !== 'EUR' || !node.unitText) fail('invalid indicative VAT-exclusive range');
    }
    if (node.aggregateRating || node.reviewRating) fail('unexpected rating');
  }
}
for (const [name, ids] of people) if (ids.size > 1) errors.push(`${name}: fragmented identity (${[...ids].join(', ')})`);
const result = { checked, sitemapUrls: urls.length, articles, services, profiles, prices, people: people.size, skipped, errors };
console.log(JSON.stringify(result, null, 2));
if (errors.length) process.exitCode = 1;
