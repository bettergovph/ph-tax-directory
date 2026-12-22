import { getSection } from '@/data/sections';
import { pageMeta } from '@/page-meta';
import FAQs from '@/components/FAQs';

const section = getSection('faqs');

export function meta() {
  return pageMeta(section.name, section.description, '/faqs');
}

export default FAQs;
