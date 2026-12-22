import React, { useState, useEffect } from 'react';
import { DollarSign, FileText, TrendingDown, TrendingUp } from 'lucide-react';
import { DeductionRow } from '@/components/ui';
import { calculateTax } from '@/utils/taxCalculator';
import { TaxCalculation } from '@/types/tax';

const CompensationTaxCalculator: React.FC = () => {
  const [salary, setSalary] = useState<string>('');
  const [calculation, setCalculation] = useState<TaxCalculation | null>(null);

  useEffect(() => {
    const numericSalary = parseFloat(salary);
    if (numericSalary > 0) {
      const result = calculateTax(numericSalary);
      setCalculation(result);
    } else {
      setCalculation(null);
    }
  }, [salary]);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9.]/g, '');
    setSalary(value);
  };

  return (
    <>
      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        {/* Input Section */}
        <section className="ds-card p-4 sm:p-6" aria-labelledby="salary-heading">
          <div className="mb-4 flex items-center gap-3 sm:mb-6">
            <DollarSign className="size-5 text-ed-navy sm:size-6" aria-hidden />
            <h2 id="salary-heading">Monthly gross salary</h2>
          </div>

          <div className="space-y-4">
            <div className="ds-field">
              <label htmlFor="salary">Enter your monthly gross salary</label>
              <div className="ds-input-affix">
                <span aria-hidden="true">₱</span>
                <input
                  type="text"
                  inputMode="decimal"
                  id="salary"
                  value={salary}
                  onChange={handleSalaryChange}
                  placeholder="50,000"
                  aria-describedby="salary-hint"
                  className="ds-input"
                />
              </div>
              <p id="salary-hint">Enter your monthly gross salary before deductions</p>
            </div>

            {calculation && (
              <div className="ds-result">
                <p className="ds-label">Tax bracket</p>
                <p className="mt-1 font-semibold text-ed-ink">{calculation.taxBracket}</p>
                <p className="mt-1 text-sm text-ed-ink-2">
                  Annual taxable income: <span className="ds-figure font-semibold text-ed-ink">{formatCurrency(calculation.annualTaxableIncome)}</span>
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Results Section */}
        {calculation && (
          <section className="ds-card p-4 sm:p-6" aria-labelledby="results-heading" aria-live="polite">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <FileText className="size-5 text-ed-navy sm:size-6" aria-hidden />
              <h2 id="results-heading">Calculation results</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-2 py-2">
                <span className="text-ed-ink-2">Gross monthly salary</span>
                <span className="ds-figure font-semibold">{formatCurrency(calculation.grossSalary)}</span>
              </div>

              <div className="border-t border-ed-rule pt-3">
                <h3 className="mb-2 flex items-center gap-2 text-base">
                  <TrendingDown className="size-4 text-ed-ink-2" aria-hidden />
                  Monthly deductions
                </h3>

                <dl className="ml-4 space-y-2 sm:ml-6">
                  <DeductionRow label="SSS contribution (5.0%)" value={formatCurrency(calculation.sssContribution)} />
                  <DeductionRow label="PhilHealth (2.5%)" value={formatCurrency(calculation.philHealthContribution)} />
                  <DeductionRow label="Pag-IBIG" value={formatCurrency(calculation.pagibigContribution)} />
                  <DeductionRow label="Income tax" value={formatCurrency(calculation.monthlyTax)} />
                </dl>

                <div className="mt-3 flex items-baseline justify-between gap-2 border-t border-ed-rule py-2">
                  <span className="text-ed-ink-2">Total deductions</span>
                  <span className="ds-figure font-semibold">−{formatCurrency(calculation.totalContributions + calculation.monthlyTax)}</span>
                </div>
              </div>

              <div className="ds-result ds-result-total flex items-baseline justify-between gap-2">
                <span className="flex items-center gap-2 font-serif-ed text-lg font-semibold">
                  <TrendingUp className="size-5 text-ed-navy" aria-hidden />
                  Net monthly salary
                </span>
                <span className="ds-figure text-xl font-bold text-ed-navy-ink sm:text-2xl">{formatCurrency(calculation.netSalary)}</span>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Additional Information */}
      {calculation && (
        <section className="ds-card p-4 sm:p-6" aria-labelledby="annual-heading">
          <h3 id="annual-heading" className="mb-3 sm:mb-4">Annual summary</h3>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            <div className="ds-result">
              <dt className="ds-label">Gross annual salary</dt>
              <dd className="ds-figure mt-1 text-xl font-bold">{formatCurrency(calculation.annualSalary)}</dd>
            </div>
            <div className="ds-result">
              <dt className="ds-label">Annual tax</dt>
              <dd className="ds-figure mt-1 text-xl font-bold">{formatCurrency(calculation.annualTax)}</dd>
            </div>
            <div className="ds-result ds-result-total">
              <dt className="ds-label">Net annual salary</dt>
              <dd className="ds-figure mt-1 text-xl font-bold text-ed-navy-ink">{formatCurrency(calculation.netSalary * 12)}</dd>
            </div>
          </dl>
        </section>
      )}
    </>
  );
};

export default CompensationTaxCalculator;
