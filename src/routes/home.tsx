import { pageMeta, SITE_NAME } from '@/page-meta';
import TaxCalculators from './tax-calculators';

export function meta() {
  return pageMeta(SITE_NAME, 'A comprehensive tax directory and calculator for the Philippines', '/');
}

/** The home page opens on the tax calculators. */
export default TaxCalculators;
