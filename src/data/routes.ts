import type { TaxType } from '@/types/tax';

// Plain data (no React imports) so react-router.config.ts can read it at build time.
export const TAX_TYPE_IDS: TaxType[] = ['compensation', 'vat', 'customs', 'freelancer'];

/** Every URL that is pre-rendered to its own HTML page. */
export const SECTION_PATHS = [
  '/tax-calculators',
  ...TAX_TYPE_IDS.map((t) => `/tax-calculators/${t}`),
  '/taxpayer-categories',
  '/forms-library',
  '/filing-calendar',
  '/tax-rates',
  '/faqs',
];
