import { getSection } from '@/data/sections';
import { pageMeta } from '@/page-meta';
import TaxpayerCategories from '@/components/TaxpayerCategories';

const section = getSection('taxpayer-categories');

export function meta() {
  return pageMeta(section.name, section.description, '/taxpayer-categories');
}

export default TaxpayerCategories;
