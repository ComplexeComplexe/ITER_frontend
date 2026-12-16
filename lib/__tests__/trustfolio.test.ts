import { describe, expect, it } from 'vitest';
import { getHomePilotage } from '@/lib/content/home-pilotage';
import { editorialText } from '@/lib/content/editorial-text';
import registry from '@/lib/content/editorial-locales/registry.json';
import { TRUSTFOLIO_RATING, TRUSTFOLIO_REVIEW_COUNT, trustfolioScore } from '@/lib/content/facts';

describe('Trustfolio aggregate', () => {
  for (const locale of ['fr', 'en', 'es'] as const) {
    it(`keeps the ${locale} home and shared pages aligned with the verified profile`, () => {
      const score = TRUSTFOLIO_RATING.toLocaleString(locale) + '/5';
      const count = String(TRUSTFOLIO_REVIEW_COUNT);
      const proof = getHomePilotage(locale).proofs[2];
      expect(proof.value).toBe(score);
      expect(proof.label).toContain(count);
      expect(proof.label).toContain('Trustfolio');
      if (locale === 'fr') return;

      const career = `${trustfolioScore('fr')} sur ${count} avis Trustfolio`;
      for (const copy of [career, registry['/campagne'].description, registry['/ressources/cas-clients'].description]) {
        const translated = editorialText(copy, locale);
        expect(translated).toContain(score);
        expect(translated).toContain(count);
        expect(translated).toContain('Trustfolio');
        expect(translated).not.toMatch(/\{trustfolio|\bavis\b/);
      }
    });
  }
});
