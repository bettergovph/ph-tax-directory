import React, { useState } from 'react';
import { HelpCircle, Search, ChevronDown, Globe, FileText } from 'lucide-react';
import { FAQS } from '@/data/faqs';
import { Button, Badge } from '@/components/ui';

const FAQs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [language, setLanguage] = useState<'en' | 'fil'>('en');

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'general', name: 'General' },
    { id: 'individual', name: 'Individual Tax' },
    { id: 'business', name: 'Business Tax' },
    { id: 'withholding', name: 'Withholding Tax' },
    { id: 'contributions', name: 'Contributions' },
    { id: 'property', name: 'Property Tax' }
  ];

  const filteredFAQs = FAQS.filter(faq => {
    const matchesSearch = (
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (faq.questionFil && faq.questionFil.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (faq.answerFil && faq.answerFil.toLowerCase().includes(searchTerm.toLowerCase())) ||
      faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFAQ = (faqId: string) => {
    setExpandedFAQ(expandedFAQ === faqId ? null : faqId);
  };

  return (
    <div className="space-y-6">
      {/* Language, search and filter */}
      <div className="space-y-4 border border-ed-rule bg-ed-paper-2 p-3 md:p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <p id="faq-language-label" className="flex items-center gap-2 text-sm font-semibold text-ed-ink">
            <Globe className="size-4 text-ed-ink-2" aria-hidden />
            Language
          </p>
          <div className="flex gap-2" role="group" aria-labelledby="faq-language-label">
            <Button variant="toggle" size="sm" active={language === 'en'} onClick={() => setLanguage('en')}>
              English
            </Button>
            <Button variant="toggle" size="sm" active={language === 'fil'} onClick={() => setLanguage('fil')}>
              Filipino
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
          <div className="ds-field flex-1">
            <label htmlFor="faq-search">Search questions</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ed-ink-2" aria-hidden />
              <input
                id="faq-search"
                type="search"
                placeholder="Questions, answers, or tags"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="ds-input pl-10"
              />
            </div>
          </div>
          <div className="ds-field">
            <label htmlFor="faq-category">Category</label>
            <select
              id="faq-category"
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
        <p className="text-xs text-ed-ink-2 md:text-sm" aria-live="polite">
          Showing {filteredFAQs.length} of {FAQS.length} questions
        </p>
      </div>

      {/* FAQs */}
      <div className="border-t border-ed-ink">
        {filteredFAQs.map((faq) => {
          const isExpanded = expandedFAQ === faq.id;
          const question = language === 'fil' && faq.questionFil ? faq.questionFil : faq.question;
          const answer = language === 'fil' && faq.answerFil ? faq.answerFil : faq.answer;

          return (
            <div key={faq.id} className="reveal border-b border-ed-rule">
              <h2 className="text-base md:text-lg">
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`faq-${faq.id}`}
                  className="w-full py-4 text-left transition-colors hover:text-ed-navy sm:py-5"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="flex-1">
                      <span className="block leading-snug">{question}</span>
                      <span className="mt-2 flex flex-wrap gap-1.5 sm:mt-3">
                        {faq.tags.map((tag, index) => (
                          <Badge key={index} variant="gray" size="sm">{tag}</Badge>
                        ))}
                      </span>
                    </span>
                    <ChevronDown className={`mt-1 size-5 shrink-0 text-ed-navy transition-transform ${isExpanded ? 'rotate-180' : ''}`} aria-hidden />
                  </span>
                </button>
              </h2>

              {isExpanded && (
                <div id={`faq-${faq.id}`} className="pb-5">
                  <p className="mb-4 max-w-3xl text-ed-ink-2">{answer}</p>

                  {faq.relatedForms && faq.relatedForms.length > 0 && (
                    <div className="border-t border-ed-rule pt-3">
                      <h3 className="mb-2 flex items-center gap-2 text-sm">
                        <FileText className="size-4 text-ed-navy" aria-hidden />
                        Related forms
                      </h3>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {faq.relatedForms.map((form, index) => (
                          <Badge key={index} variant="blue" size="sm">BIR Form {form}</Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {((language === 'en' && faq.answerFil) || (language === 'fil' && faq.answer !== answer)) && (
                    <div className="mt-4 border-l-2 border-ed-rule-strong bg-ed-paper-2 p-3">
                      <p className="ds-label mb-1 flex items-center gap-2">
                        <Globe className="size-3.5" aria-hidden />
                        {language === 'en' ? 'Filipino translation' : 'English translation'}
                      </p>
                      <p className="text-sm text-ed-ink-2" lang={language === 'en' ? 'fil' : 'en'}>
                        {language === 'en' ? faq.answerFil : faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredFAQs.length === 0 && (
        <div className="ds-empty text-center">
          <HelpCircle className="mx-auto mb-4 size-12 text-ed-rule-strong" aria-hidden />
          <h2 className="mb-2 text-lg md:text-xl">No questions found</h2>
          <p className="text-ed-ink-2">Try adjusting your search or filter criteria.</p>
        </div>
      )}

      {/* Additional Help */}
      <aside className="ds-notice ds-notice-navy reveal">
        <h2 className="mb-2 text-lg md:text-xl">Still have questions?</h2>
        <p className="mb-3 text-sm text-ed-ink-2">
          Can't find the answer you're looking for? Visit the official BIR website or contact your local Revenue District Office for assistance.
        </p>
        <a href="https://www.bir.gov.ph" target="_blank" rel="noopener noreferrer" className="arrow-link">
          Visit BIR website <span aria-hidden="true">↗</span>
        </a>
      </aside>
    </div>
  );
};

export default FAQs;
