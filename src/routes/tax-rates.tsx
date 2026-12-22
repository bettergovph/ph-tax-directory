import { getSection } from '@/data/sections';
import { pageMeta } from '@/page-meta';
import TaxRates from '@/components/TaxRates';

const section = getSection('tax-rates');

export function meta() {
  return pageMeta(section.name, section.description, '/tax-rates');
}

export default TaxRates;
