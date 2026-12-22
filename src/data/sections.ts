import { Calculator, Users, FileText, Calendar, Table2, HelpCircle, type LucideIcon } from 'lucide-react';
import type { DirectorySection } from '@/types/directory';

export interface SectionInfo {
  id: DirectorySection;
  name: string;
  /** Short label for the header nav on small screens. */
  shortName: string;
  path: string;
  icon: LucideIcon;
  /** Masthead lede. */
  description: string;
}

/** One list drives the header nav, footer links and page mastheads. */
export const SECTIONS: SectionInfo[] = [
  {
    id: 'tax-calculators',
    name: 'Tax Calculators',
    shortName: 'Calculators',
    path: '/tax-calculators/compensation',
    icon: Calculator,
    description: 'Estimate income tax, VAT, customs duties and contributions under current Philippine rules.',
  },
  {
    id: 'taxpayer-categories',
    name: 'Taxpayer Categories',
    shortName: 'Taxpayers',
    path: '/taxpayer-categories',
    icon: Users,
    description: 'See the obligations, forms and deadlines that apply to each type of taxpayer.',
  },
  {
    id: 'forms-library',
    name: 'Forms Library',
    shortName: 'Forms',
    path: '/forms-library',
    icon: FileText,
    description: 'Find BIR forms, what each is for, and how to file it.',
  },
  {
    id: 'filing-calendar',
    name: 'Filing Calendar',
    shortName: 'Calendar',
    path: '/filing-calendar',
    icon: Calendar,
    description: 'Tax filing and payment deadlines for the year.',
  },
  {
    id: 'tax-rates',
    name: 'Tax Rates & Tables',
    shortName: 'Rates',
    path: '/tax-rates',
    icon: Table2,
    description: 'Current tax rates, brackets and contribution tables.',
  },
  {
    id: 'faqs',
    name: 'FAQs',
    shortName: 'FAQs',
    path: '/faqs',
    icon: HelpCircle,
    description: 'Answers to common questions about Philippine taxes.',
  },
];

const SECTION_IDS = SECTIONS.map((s) => s.id);

/** The section a pathname belongs to. `/` is the calculators home; any other unknown path (a 404) has none. */
export function matchSection(pathname: string): DirectorySection | null {
  if (pathname === '/') return 'tax-calculators';
  const segment = pathname.slice(1).split('/')[0] as DirectorySection;
  return SECTION_IDS.includes(segment) ? segment : null;
}

/** Reads the section from a pathname such as `/tax-calculators/vat`. Unknown paths fall back to calculators. */
export function sectionFromPath(pathname: string): DirectorySection {
  return matchSection(pathname) ?? 'tax-calculators';
}

export function getSection(id: DirectorySection): SectionInfo {
  return SECTIONS.find((s) => s.id === id) ?? SECTIONS[0];
}
