import React, { useState } from 'react';
import { FileText, Download, Search, Filter, Calendar, Users, Building, Receipt, Clock, ArrowLeft } from 'lucide-react';
import { BIRForm } from '@/types/directory';
import { BIR_FORMS } from '@/data/birForms';
import { Badge } from '@/components/ui';

const FormsLibrary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedForm, setSelectedForm] = useState<BIRForm | null>(null);

  const categories = [
    { id: 'all', name: 'All Forms', icon: FileText },
    { id: 'individual', name: 'Individual', icon: Users },
    { id: 'business', name: 'Business', icon: Building },
    { id: 'withholding', name: 'Withholding Tax', icon: Receipt },
    { id: 'registration', name: 'Registration', icon: Clock },
    { id: 'other', name: 'Other', icon: FileText }
  ];

  const filteredForms = BIR_FORMS.filter(form => {
    const matchesSearch = form.formNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         form.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         form.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || form.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formMeta = (form: BIRForm) => (
    <div className="mb-2 flex flex-wrap items-center gap-2">
      <span className="whitespace-nowrap bg-ed-navy-ink px-2.5 py-1 font-mono-ed text-xs font-bold text-white">
        BIR Form {form.formNumber}
      </span>
      <Badge size="sm">{form.category}</Badge>
      {form.frequency && (
        <span className="flex items-center gap-1 whitespace-nowrap font-mono-ed text-xs uppercase tracking-[0.08em] text-ed-ink-2">
          <Clock className="size-3" aria-hidden /> {form.frequency}
        </span>
      )}
    </div>
  );

  const dueDate = (date: string) => (
    <p className="flex items-center gap-2 text-sm font-medium text-ed-warning">
      <Calendar className="size-4 shrink-0" aria-hidden />
      <span className="break-words">Due: {date}</span>
    </p>
  );

  const downloadLink = (
    <a
      href="https://www.bir.gov.ph"
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="ds-button ds-button-solid w-full sm:w-auto"
    >
      <Download className="size-4" aria-hidden />
      Download
    </a>
  );

  const renderFormDetails = (form: BIRForm) => (
    <article className="ds-card p-4 sm:p-6">
      <button type="button" onClick={() => setSelectedForm(null)} className="arrow-link mb-4">
        <ArrowLeft className="size-4" aria-hidden />
        Back to forms library
      </button>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          {formMeta(form)}
          <h2 className="mb-2">{form.title}</h2>
          <p className="mb-4 text-ed-ink-2">{form.description}</p>
          {form.dueDate && dueDate(form.dueDate)}
        </div>
        <div className="sm:ml-4">{downloadLink}</div>
      </div>

      <div className="grid gap-6 border-t border-ed-rule pt-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-base">
            <Users className="size-4 text-ed-navy" aria-hidden />
            Applicable to
          </h3>
          <ul className="space-y-2">
            {form.applicableTo.map((item, index) => (
              <li key={index} className="border-l-2 border-ed-navy bg-ed-paper-2 px-3 py-2 text-sm text-ed-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 flex items-center gap-2 text-base">
            <FileText className="size-4 text-ed-navy" aria-hidden />
            Filing instructions
          </h3>
          <ol className="space-y-2">
            {form.instructions.map((instruction, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-ed-ink-2">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center bg-ed-navy font-mono-ed text-xs font-semibold text-white">
                  {index + 1}
                </span>
                {instruction}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {form.relatedForms && form.relatedForms.length > 0 && (
        <div className="mt-6 border-t border-ed-rule pt-4">
          <h3 className="mb-3 text-base">Related forms</h3>
          <div className="flex flex-wrap gap-2">
            {form.relatedForms.map((relatedForm, index) => (
              <button
                key={index}
                type="button"
                onClick={() => {
                  const form = BIR_FORMS.find(f => f.formNumber === relatedForm);
                  if (form) setSelectedForm(form);
                }}
                className="ds-button ds-button-toggle ds-button-sm font-mono-ed"
              >
                BIR Form {relatedForm}
              </button>
            ))}
          </div>
        </div>
      )}
    </article>
  );

  if (selectedForm) {
    return renderFormDetails(selectedForm);
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="border border-ed-rule bg-ed-paper-2 p-3 md:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
          <div className="ds-field flex-1">
            <label htmlFor="form-search">Search forms</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ed-ink-2" aria-hidden />
              <input
                id="form-search"
                type="search"
                placeholder="Form number, title, or description"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="ds-input pl-10"
              />
            </div>
          </div>
          <div className="ds-field">
            <label htmlFor="form-category" className="flex items-center gap-1.5">
              <Filter className="size-4 text-ed-ink-2" aria-hidden /> Category
            </label>
            <select
              id="form-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="ds-input"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="mt-3 text-xs text-ed-ink-2 md:text-sm" aria-live="polite">
          Showing {filteredForms.length} of {BIR_FORMS.length} forms
        </p>
      </div>

      {/* Forms list */}
      <ul className="grid gap-4">
        {filteredForms.map((form) => (
          <li
            key={form.formNumber}
            className="ds-card cursor-pointer p-4 transition-colors hover:border-ed-navy sm:p-6"
            onClick={() => setSelectedForm(form)}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                {formMeta(form)}
                <h2 className="mb-2 break-words text-lg md:text-xl">{form.title}</h2>
                <p className="mb-3 break-words text-sm text-ed-ink-2 sm:text-base">{form.description}</p>

                <div className="mb-3 flex flex-wrap gap-1.5 sm:gap-2">
                  {form.applicableTo.slice(0, 3).map((item, index) => (
                    <span key={index} className="break-words border border-ed-rule bg-ed-paper-2 px-2 py-1 text-xs text-ed-ink-2">
                      {item}
                    </span>
                  ))}
                  {form.applicableTo.length > 3 && (
                    <span className="self-center whitespace-nowrap text-xs text-ed-ink-2">+{form.applicableTo.length - 3} more</span>
                  )}
                </div>

                {form.dueDate && dueDate(form.dueDate)}
              </div>

              <div className="flex w-full flex-col gap-2 sm:ml-4 sm:w-auto sm:flex-row">
                {downloadLink}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedForm(form);
                  }}
                  className="ds-button ds-button-ghost w-full sm:w-auto"
                >
                  <FileText className="size-4" aria-hidden />
                  Details<span className="sr-only"> for BIR Form {form.formNumber}</span>
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {filteredForms.length === 0 && (
        <div className="ds-empty text-center">
          <FileText className="mx-auto mb-4 size-12 text-ed-rule-strong" aria-hidden />
          <h2 className="mb-2 text-lg md:text-xl">No forms found</h2>
          <p className="text-ed-ink-2">Try adjusting your search or filter criteria.</p>
        </div>
      )}

      {/* Additional Information */}
      <aside className="ds-notice ds-notice-navy">
        <h2 className="mb-2 text-lg md:text-xl">Need help?</h2>
        <p className="mb-3 text-sm text-ed-ink-2">
          For the most up-to-date forms and detailed instructions, visit the official BIR website.
          All forms include step-by-step filing guidance and requirements.
        </p>
        <a
          href="https://www.bir.gov.ph"
          target="_blank"
          rel="noopener noreferrer"
          className="arrow-link"
        >
          Visit BIR official website <span aria-hidden="true">↗</span>
        </a>
      </aside>
    </div>
  );
};

export default FormsLibrary;
