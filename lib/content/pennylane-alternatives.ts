import type { Locale } from '@/lib/i18n';
import copy from './pennylane-alternatives.json';
export const PENNYLANE_ALTERNATIVE_PATHS = {"fr": "/ressources/blog/alternatives-pennylane", "en": "/en/resources/blog/pennylane-alternatives", "es": "/es/recursos/blog/alternativas-pennylane"} as const;
export function pennylaneAlternativeContent(locale: Locale) { return copy[locale]; }
