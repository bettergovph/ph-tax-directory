import React, { useState } from 'react';
import { Calendar, Clock, AlertTriangle, CheckCircle, Users, Building, Receipt } from 'lucide-react';
import { Badge, type BadgeProps } from '@/components/ui';

interface TaxDeadline {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  frequency: 'monthly' | 'quarterly' | 'annually';
  category: 'individual' | 'business' | 'withholding' | 'all';
  form?: string;
  priority: 'high' | 'medium' | 'low';
  applicableTo: string[];
}

const TAX_DEADLINES: TaxDeadline[] = [
  // Monthly Deadlines
  {
    id: 'withholding-compensation',
    title: 'Withholding Tax on Compensation',
    description: 'Monthly remittance of income tax withheld from employees',
    dueDate: '10th of following month',
    frequency: 'monthly',
    category: 'withholding',
    form: 'BIR Form 1601C',
    priority: 'high',
    applicableTo: ['All employers', 'Withholding agents']
  },
  {
    id: 'withholding-expanded',
    title: 'Expanded Withholding Tax',
    description: 'Monthly remittance of expanded withholding tax',
    dueDate: '10th of following month',
    frequency: 'monthly',
    category: 'withholding',
    form: 'BIR Form 1601E',
    priority: 'high',
    applicableTo: ['Withholding agents', 'Government agencies']
  },
  {
    id: 'vat-monthly',
    title: 'Monthly VAT Declaration',
    description: 'Monthly value-added tax return and payment',
    dueDate: '20th of following month',
    frequency: 'monthly',
    category: 'business',
    form: 'BIR Form 2550M',
    priority: 'high',
    applicableTo: ['VAT-registered businesses']
  },

  // Quarterly Deadlines
  {
    id: 'income-tax-individual',
    title: 'Quarterly Income Tax (Individual)',
    description: 'Quarterly income tax return for self-employed and professionals',
    dueDate: 'Last day of month following quarter',
    frequency: 'quarterly',
    category: 'individual',
    form: 'BIR Form 1701Q',
    priority: 'high',
    applicableTo: ['Self-employed', 'Professionals', 'Business owners']
  },
  {
    id: 'income-tax-corporate',
    title: 'Quarterly Income Tax (Corporate)',
    description: 'Quarterly corporate income tax return',
    dueDate: 'Last day of month following quarter',
    frequency: 'quarterly',
    category: 'business',
    form: 'BIR Form 1702Q',
    priority: 'high',
    applicableTo: ['Corporations']
  },
  {
    id: 'percentage-tax',
    title: 'Quarterly Percentage Tax',
    description: 'Percentage tax for non-VAT registered businesses',
    dueDate: 'Last day of month following quarter',
    frequency: 'quarterly',
    category: 'business',
    form: 'BIR Form 2551Q',
    priority: 'medium',
    applicableTo: ['Non-VAT registered businesses']
  },
  {
    id: 'vat-quarterly',
    title: 'Quarterly VAT Summary',
    description: 'Quarterly summary of monthly VAT declarations',
    dueDate: '25th day of month following quarter',
    frequency: 'quarterly',
    category: 'business',
    form: 'BIR Form 2550Q',
    priority: 'medium',
    applicableTo: ['VAT-registered businesses']
  },

  // Annual Deadlines
  {
    id: 'annual-itr-individual',
    title: 'Annual Income Tax Return (Individual)',
    description: 'Annual income tax return for individuals',
    dueDate: 'April 15',
    frequency: 'annually',
    category: 'individual',
    form: 'BIR Form 1700/1701',
    priority: 'high',
    applicableTo: ['All individual taxpayers']
  },
  {
    id: 'annual-itr-corporate',
    title: 'Annual Income Tax Return (Corporate)',
    description: 'Annual corporate income tax return',
    dueDate: 'April 15',
    frequency: 'annually',
    category: 'business',
    form: 'BIR Form 1702',
    priority: 'high',
    applicableTo: ['All corporations']
  },
  {
    id: 'compensation-certificate',
    title: 'Certificate of Compensation Payment',
    description: 'Issuance of BIR Form 2316 to employees',
    dueDate: 'January 31',
    frequency: 'annually',
    category: 'withholding',
    form: 'BIR Form 2316',
    priority: 'high',
    applicableTo: ['All employers']
  }
];

const FilingCalendar: React.FC = () => {
  const [selectedFrequency, setSelectedFrequency] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const frequencies = [
    { id: 'all', name: 'All Frequencies' },
    { id: 'monthly', name: 'Monthly' },
    { id: 'quarterly', name: 'Quarterly' },
    { id: 'annually', name: 'Annual' }
  ];

  const categories = [
    { id: 'all', name: 'All Categories', icon: Calendar },
    { id: 'individual', name: 'Individual', icon: Users },
    { id: 'business', name: 'Business', icon: Building },
    { id: 'withholding', name: 'Withholding Tax', icon: Receipt }
  ];

  const filteredDeadlines = TAX_DEADLINES.filter(deadline => {
    const matchesFrequency = selectedFrequency === 'all' || deadline.frequency === selectedFrequency;
    const matchesCategory = selectedCategory === 'all' || deadline.category === selectedCategory || deadline.category === 'all';
    return matchesFrequency && matchesCategory;
  });

  // Status colors carry meaning only: high priority = warning, low = success (DESIGN.md › Color).
  const priorityVariant: Record<TaxDeadline['priority'], BadgeProps['variant']> = {
    high: 'yellow',
    medium: 'gray',
    low: 'green',
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return AlertTriangle;
      case 'medium': return Clock;
      case 'low': return CheckCircle;
      default: return Clock;
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="border border-ed-rule bg-ed-paper-2 p-3 md:p-5">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="ds-field flex-1">
            <label htmlFor="deadline-frequency">Filter by frequency</label>
            <select
              id="deadline-frequency"
              value={selectedFrequency}
              onChange={(e) => setSelectedFrequency(e.target.value)}
              className="ds-input"
            >
              {frequencies.map(freq => (
                <option key={freq.id} value={freq.id}>{freq.name}</option>
              ))}
            </select>
          </div>
          <div className="ds-field flex-1">
            <label htmlFor="deadline-category">Filter by category</label>
            <select
              id="deadline-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="ds-input"
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>
        <p className="mt-3 text-xs text-ed-ink-2 md:text-sm" aria-live="polite">
          Showing {filteredDeadlines.length} of {TAX_DEADLINES.length} deadlines
        </p>
      </div>

      {/* Deadlines */}
      <ul className="grid gap-4">
        {filteredDeadlines.map((deadline) => {
          const PriorityIcon = getPriorityIcon(deadline.priority);

          return (
            <li key={deadline.id} className="ds-card reveal grid gap-4 p-4 sm:p-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8">
              <div className="md:border-r md:border-ed-rule md:pr-6">
                <p className="ds-label">Due</p>
                <p className="mt-1 flex items-start gap-2 font-serif-ed text-lg font-bold leading-snug text-ed-navy-ink">
                  <Clock className="mt-1 size-4 shrink-0 text-ed-navy" aria-hidden />
                  {deadline.dueDate}
                </p>
                {deadline.form && (
                  <p className="mt-3 font-mono-ed text-xs font-semibold text-ed-navy">{deadline.form}</p>
                )}
              </div>

              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge variant="blue" size="sm">
                    <Calendar className="size-3" aria-hidden />
                    {deadline.frequency}
                  </Badge>
                  <Badge variant={priorityVariant[deadline.priority]} size="sm">
                    <PriorityIcon className="size-3" aria-hidden />
                    {deadline.priority} priority
                  </Badge>
                </div>
                <h2 className="mb-2 text-lg md:text-xl">{deadline.title}</h2>
                <p className="mb-3 text-ed-ink-2">{deadline.description}</p>

                <h3 className="ds-label mb-2">Applicable to</h3>
                <ul className="flex flex-wrap gap-2">
                  {deadline.applicableTo.map((item, index) => (
                    <li key={index} className="border border-ed-rule bg-ed-paper-2 px-2 py-1 text-xs text-ed-ink-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>

      {filteredDeadlines.length === 0 && (
        <div className="ds-empty text-center">
          <Calendar className="mx-auto mb-4 size-12 text-ed-rule-strong" aria-hidden />
          <h2 className="mb-2 text-lg md:text-xl">No deadlines found</h2>
          <p className="text-ed-ink-2">Try adjusting your filter criteria.</p>
        </div>
      )}

      {/* Important Notes */}
      <aside className="ds-notice ds-notice-warning reveal">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-1 size-5 shrink-0 text-ed-warning" aria-hidden />
          <div>
            <h2 className="mb-2 text-lg md:text-xl">Important reminders</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-ed-ink-2">
              <li>Deadlines falling on weekends or holidays are moved to the next business day</li>
              <li>Late filing incurs penalties and interest charges</li>
              <li>Electronic filing (eBIRForms) is available for most returns</li>
              <li>Always verify current deadlines with the BIR as they may change</li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default FilingCalendar;
