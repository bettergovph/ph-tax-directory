import React, { useState } from 'react';
import { User, Building, Store, Heart, ChevronRight, Calendar, FileText, Clock, CheckCircle, Users } from 'lucide-react';
import { TaxpayerSubcategory } from '@/types/directory';
import { TAXPAYER_CATEGORIES } from '@/data/taxpayerCategories';
import { Badge } from '@/components/ui';

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'User': return User;
    case 'Building': return Building;
    case 'Store': return Store;
    case 'Heart': return Heart;
    default: return Users;
  }
};

const TaxpayerCategories: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);

  const handleCategoryClick = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
      setSelectedSubcategory(null);
    } else {
      setSelectedCategory(categoryId);
      setSelectedSubcategory(null);
    }
  };

  const renderSubcategoryDetails = (subcategory: TaxpayerSubcategory) => (
    <div className="border-t border-ed-rule bg-ed-paper-2 p-4 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Tax Obligations */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-base">
            <FileText className="size-4 text-ed-navy" aria-hidden />
            Tax obligations
          </h4>
          <ul className="space-y-3">
            {subcategory.obligations.map((obligation, index) => (
              <li key={index} className="ds-card p-4">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <p className="font-semibold text-ed-ink">{obligation.type}</p>
                  {obligation.rate && <Badge variant="blue" size="sm">{obligation.rate}</Badge>}
                </div>
                <p className="mb-2 text-sm text-ed-ink-2">{obligation.description}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-ed text-xs text-ed-ink-2">
                  <span className="flex items-center gap-1">
                    <Clock className="size-3" aria-hidden />
                    {obligation.frequency}
                  </span>
                  {obligation.dueDate && (
                    <span className="flex items-center gap-1">
                      <Calendar className="size-3" aria-hidden />
                      Due: {obligation.dueDate}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Forms and Requirements */}
        <div className="space-y-6">
          <div>
            <h4 className="mb-3 flex items-center gap-2 text-base">
              <FileText className="size-4 text-ed-navy" aria-hidden />
              Required forms
            </h4>
            <ul className="flex flex-wrap gap-2">
              {subcategory.forms.map((form, index) => (
                <li key={index} className="border border-ed-rule-strong bg-ed-paper px-3 py-1.5 font-mono-ed text-sm font-semibold text-ed-navy-ink">
                  {form}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 flex items-center gap-2 text-base">
              <CheckCircle className="size-4 text-ed-navy" aria-hidden />
              Requirements
            </h4>
            <ul className="list-disc space-y-2 pl-5 text-sm text-ed-ink-2 marker:text-ed-navy">
              {subcategory.requirements.map((requirement, index) => (
                <li key={index}>{requirement}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 flex items-center gap-2 text-base">
              <Users className="size-4 text-ed-navy" aria-hidden />
              Examples
            </h4>
            <ul className="flex flex-wrap gap-2">
              {subcategory.examples.map((example, index) => (
                <li key={index} className="ds-flag">{example}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {TAXPAYER_CATEGORIES.map((category) => {
        const IconComponent = getIconComponent(category.icon);
        const isExpanded = selectedCategory === category.id;

        return (
          <section key={category.id} className={`ds-card reveal ${isExpanded ? 'border-ed-navy' : ''}`}>
            <h2 className="text-[1.1875rem] md:text-xl">
              <button
                type="button"
                onClick={() => handleCategoryClick(category.id)}
                aria-expanded={isExpanded}
                className="w-full p-4 text-left transition-colors hover:bg-ed-navy-tint sm:p-6"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center bg-ed-navy-tint">
                      <IconComponent className="size-6 text-ed-navy" aria-hidden />
                    </span>
                    <span>
                      <span className="block">{category.name}</span>
                      <span className="mt-1 block font-sans-ed text-sm font-normal text-ed-ink-2 sm:text-base">{category.description}</span>
                    </span>
                  </span>
                  <ChevronRight className={`size-5 shrink-0 text-ed-navy transition-transform ${isExpanded ? 'rotate-90' : ''}`} aria-hidden />
                </span>
              </button>
            </h2>

            {isExpanded && (
              <div className="space-y-3 border-t border-ed-rule p-4 sm:p-6">
                {category.subcategories.map((subcategory) => {
                  const open = selectedSubcategory === subcategory.id;
                  return (
                    <div key={subcategory.id} className={`border ${open ? 'border-ed-navy' : 'border-ed-rule'}`}>
                      <h3 className="text-base">
                        <button
                          type="button"
                          onClick={() => setSelectedSubcategory(open ? null : subcategory.id)}
                          aria-expanded={open}
                          className="w-full p-4 text-left transition-colors hover:bg-ed-navy-tint"
                        >
                          <span className="flex items-center justify-between gap-3">
                            <span>
                              <span className="block">{subcategory.name}</span>
                              <span className="mt-0.5 block font-sans-ed text-sm font-normal text-ed-ink-2">{subcategory.description}</span>
                            </span>
                            <ChevronRight className={`size-4 shrink-0 text-ed-navy transition-transform ${open ? 'rotate-90' : ''}`} aria-hidden />
                          </span>
                        </button>
                      </h3>

                      {open && renderSubcategoryDetails(subcategory)}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
};

export default TaxpayerCategories;
