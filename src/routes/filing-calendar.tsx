import { getSection } from '@/data/sections';
import { pageMeta } from '@/page-meta';
import FilingCalendar from '@/components/FilingCalendar';

const section = getSection('filing-calendar');

export function meta() {
  return pageMeta(section.name, section.description, '/filing-calendar');
}

export default FilingCalendar;
