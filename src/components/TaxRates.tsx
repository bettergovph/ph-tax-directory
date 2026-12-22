import React, { useState } from 'react';
import { Table2, Info, Calendar } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import { TAX_RATES } from '@/data/taxRates';

const TaxRates: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    'all',
    'Income Tax',
    'Business Tax',
    'Withholding Tax',
    'Other Taxes',
    'Contributions'
  ];

  const filteredRates = TAX_RATES.filter(rate =>
    selectedCategory === 'all' || rate.category === selectedCategory
  );

  const formatRate = (rate: number) => {
    if (rate === 0) return '0%';
    if (rate < 1) return `${(rate * 100).toFixed(1)}%`;
    return `${rate.toFixed(1)}%`;
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="border border-ed-rule bg-ed-paper-2 p-3 md:p-5">
        <p id="rate-filter-label" className="ds-label mb-2">Filter by category</p>
        <div className="flex flex-wrap gap-2" role="group" aria-labelledby="rate-filter-label">
          {categories.map(category => (
            <Button
              key={category}
              variant="toggle"
              size="sm"
              active={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' ? 'All categories' : category}
            </Button>
          ))}
        </div>
      </div>

      {/* Tax Rates */}
      {filteredRates.map((taxRate, index) => (
        <section key={index} className="ds-card reveal p-4 sm:p-6" aria-labelledby={`rate-${index}`}>
          <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
            <Badge variant="blue" size="sm">{taxRate.category}</Badge>
            <span className="flex items-center gap-1 font-mono-ed text-xs uppercase tracking-[0.08em] text-ed-ink-2">
              <Calendar className="size-3.5" aria-hidden />
              Effective {taxRate.effectiveDate}
            </span>
          </div>
          <h2 id={`rate-${index}`} className="mb-2">{taxRate.type}</h2>
          <p className="mb-4 text-ed-ink-2">{taxRate.description}</p>

          {/* Rate Table */}
          <div className="ds-table-scroll" role="region" aria-labelledby={`rate-${index}`} tabIndex={0}>
            <table className="ds-table">
              <thead>
                <tr>
                  <th scope="col">Income range</th>
                  <th scope="col">Tax rate</th>
                  <th scope="col">Description</th>
                </tr>
              </thead>
              <tbody>
                {taxRate.rates.map((rate, rateIndex) => (
                  <tr key={rateIndex} className="hover:bg-ed-paper-2">
                    <td className="ds-figure whitespace-nowrap">
                      {rate.max
                        ? <>{formatAmount(rate.min)} – {formatAmount(rate.max)}</>
                        : rate.min > 0
                          ? <>{formatAmount(rate.min)} and above</>
                          : 'All amounts'}
                    </td>
                    <td className="ds-figure whitespace-nowrap text-base font-bold text-ed-navy-ink">
                      {formatRate(rate.rate)}
                    </td>
                    <td className="text-ed-ink-2">{rate.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Additional Information for Progressive Rates */}
          {taxRate.type.includes('Individual Income Tax') && (
            <div className="ds-notice ds-notice-navy mt-4 p-4 md:p-4">
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 size-5 shrink-0 text-ed-navy" aria-hidden />
                <div>
                  <h3 className="mb-1 text-base">Progressive tax calculation</h3>
                  <p className="text-sm text-ed-ink-2">
                    Tax is computed progressively. For example, if your annual taxable income is ₱500,000:
                    First ₱250,000 = ₱0, Next ₱150,000 = ₱30,000 (20%), Next ₱100,000 = ₱25,000 (25%),
                    Total tax = ₱55,000.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Additional Information for Contributions */}
          {taxRate.category === 'Contributions' && (
            <div className="ds-notice ds-notice-navy mt-4 p-4 md:p-4">
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 size-5 shrink-0 text-ed-navy" aria-hidden />
                <div>
                  <h3 className="mb-1 text-base">Contribution details</h3>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-ed-ink-2">
                    {taxRate.type.includes('SSS') && (
                      <li>SSS contributions are based on salary brackets with minimum of ₱4,000 and maximum of ₱35,000</li>
                    )}
                    {taxRate.type.includes('PhilHealth') && (
                      <li>PhilHealth has minimum premium of ₱550/month and maximum of ₱5,500/month</li>
                    )}
                    {taxRate.type.includes('Pag-IBIG') && (
                      <li>Pag-IBIG contributions are capped at ₱300/month for both employee and employer</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </section>
      ))}

      {filteredRates.length === 0 && (
        <div className="ds-empty text-center">
          <Table2 className="mx-auto mb-4 size-12 text-ed-rule-strong" aria-hidden />
          <h2 className="mb-2 text-lg md:text-xl">No rates found</h2>
          <p className="text-ed-ink-2">Try selecting a different category.</p>
        </div>
      )}

      {/* Important Notes */}
      <aside className="ds-notice ds-notice-warning reveal">
        <div className="flex items-start gap-3">
          <Info className="mt-1 size-5 shrink-0 text-ed-warning" aria-hidden />
          <div>
            <h2 className="mb-2 text-lg md:text-xl">Important notes</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-ed-ink-2">
              <li>Tax rates are subject to change based on new laws and regulations</li>
              <li>Some rates may have specific conditions or exemptions</li>
              <li>Always verify current rates with the BIR for official transactions</li>
              <li>Professional consultation is recommended for complex tax situations</li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default TaxRates;
