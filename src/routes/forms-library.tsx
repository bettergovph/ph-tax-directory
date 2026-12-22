import { getSection } from '@/data/sections';
import { pageMeta } from '@/page-meta';
import FormsLibrary from '@/components/FormsLibrary';

const section = getSection('forms-library');

export function meta() {
  return pageMeta(section.name, section.description, '/forms-library');
}

export default FormsLibrary;
