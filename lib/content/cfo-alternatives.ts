import type { Locale } from '@/lib/i18n';
import copy from './cfo-alternatives.json';
export const CFO_ALTERNATIVE_PATHS = {"fr": "/ressources/blog/iter-advisors-alternatives", "en": "/en/resources/blog/iter-advisors-alternatives", "es": "/es/recursos/blog/iter-advisors-alternativas"} as const;
export const CFO_ALTERNATIVES_DATE = '2026-12-03';
export function cfoAlternativeContent(locale: Locale) { return copy[locale]; }
