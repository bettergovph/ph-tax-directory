import React, { useState, useEffect } from 'react';
import { Calculator, DollarSign, Receipt, Percent, TrendingUp, Award, AlertCircle, Calendar } from 'lucide-react';
import { calculateFreelancerTax } from '@/utils/freelancerTaxCalculator';
import { FreelancerCalculation, FilingPeriod } from '@/types/tax';
import { Badge, ResultRow } from '@/components/ui';

const FreelancerTaxCalculator: React.FC = () => {
  const [grossSales, setGrossSales] = useState<string>('');
  const [deductions, setDeductions] = useState<string>('');
  const [filingPeriod, setFilingPeriod] = useState<FilingPeriod>('quarterly');
  const [calculation, setCalculation] = useState<FreelancerCalculation | null>(null);

  // Calculate taxes when inputs change
  useEffect(() => {
    const sales = parseFloat(grossSales) || 0;
    const deductionsAmount = parseFloat(deductions) || 0;

    if (sales > 0) {
      const result = calculateFreelancerTax({
        grossSales: sales,
        deductions: deductionsAmount,
        filingPeriod
      });
      setCalculation(result);
    } else {
      setCalculation(null);
    }
  }, [grossSales, deductions, filingPeriod]);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const formatPercentage = (rate: number): string => {
    return `${(rate * 100).toFixed(1)}%`;
  };


  const periodLabel = filingPeriod === 'quarterly' ? 'Quarterly' : 'Annual';
  const recommendedBadge = (
    <Badge variant="green" size="sm"><Award className="size-3" aria-hidden />Recommended</Badge>
  );

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Beta Notice */}
      <aside className="ds-notice ds-notice-warning">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-1 size-5 shrink-0 text-ed-warning" aria-hidden />
          <div>
            <h3 className="mb-1 flex items-center gap-2">
              Beta testing
              <Badge variant="yellow" size="sm">Beta</Badge>
            </h3>
            <p className="text-sm text-ed-ink-2">
              This freelancer tax calculator is currently in beta testing. Features and calculations may be refined based on user feedback.
              Please verify all calculations with official BIR sources.
            </p>
          </div>
        </div>
      </aside>

      {/* Input Section */}
      <section className="ds-card p-4 sm:p-6" aria-labelledby="freelancer-heading">
        <div className="mb-4 flex items-center gap-3 sm:mb-6">
          <Calculator className="size-5 text-ed-navy sm:size-6" aria-hidden />
          <h2 id="freelancer-heading">Freelancer tax calculator</h2>
        </div>

        <div className="grid items-start gap-4 sm:gap-6 lg:grid-cols-3">
          <div className="ds-field">
            <label htmlFor="filing-period">Filing period</label>
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-ed-ink-2" aria-hidden />
              <select
                id="filing-period"
                value={filingPeriod}
                onChange={(e) => setFilingPeriod(e.target.value as FilingPeriod)}
                className="ds-input pl-10"
              >
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Annual</option>
              </select>
            </div>
          </div>

          <div className="ds-field">
            <label htmlFor="gross-sales">{periodLabel} gross sales/receipts</label>
            <div className="ds-input-affix">
              <span aria-hidden="true">₱</span>
              <input
                id="gross-sales"
                type="text"
                inputMode="decimal"
                value={grossSales}
                onChange={(e) => setGrossSales(e.target.value.replace(/[^0-9.]/g, ''))}
                placeholder={filingPeriod === 'quarterly' ? '250,000.00' : '1,000,000.00'}
                className="ds-input"
              />
            </div>
          </div>

          <div className="ds-field">
            <label htmlFor="deductions">{periodLabel} business deductions</label>
            <div className="ds-input-affix">
              <span aria-hidden="true">₱</span>
              <input
                id="deductions"
                type="text"
                inputMode="decimal"
                value={deductions}
                onChange={(e) => setDeductions(e.target.value.replace(/[^0-9.]/g, ''))}
                placeholder={filingPeriod === 'quarterly' ? '100,000.00' : '400,000.00'}
                aria-describedby="deductions-hint"
                className="ds-input"
              />
            </div>
            <p id="deductions-hint" className="text-xs">Business expenses with proper receipts/documentation</p>
          </div>
        </div>
      </section>

      {calculation && (
        <>
          {/* Tax Eligibility Status */}
          <section className="ds-card p-4 sm:p-6" aria-labelledby="status-heading">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <AlertCircle className="size-5 text-ed-navy sm:size-6" aria-hidden />
              <h2 id="status-heading">Tax registration status</h2>
            </div>

            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="ds-result">
                <dt className="ds-label">Annual equivalent</dt>
                <dd className="ds-figure mt-1 text-xl font-bold">
                  {formatCurrency(calculation.grossSales * (calculation.filingPeriod === 'quarterly' ? 4 : 1))}
                </dd>
              </div>

              <div className={`ds-result ${calculation.isEligibleFor8Percent ? 'border-ed-success bg-ed-success-tint' : ''}`}>
                <dt className="ds-label">8% flat tax eligibility</dt>
                <dd className={`mt-1 font-semibold ${calculation.isEligibleFor8Percent ? 'text-ed-success' : 'text-ed-ink'}`}>
                  {calculation.isEligibleFor8Percent ? 'Eligible (< ₱3M)' : 'Not eligible (≥ ₱3M)'}
                </dd>
              </div>

              <div className={`ds-result ${calculation.isVATRequired ? 'border-ed-warning-rule bg-ed-warning-tint' : ''}`}>
                <dt className="ds-label">VAT registration</dt>
                <dd className={`mt-1 font-semibold ${calculation.isVATRequired ? 'text-ed-warning' : 'text-ed-ink'}`}>
                  {calculation.isVATRequired ? 'Required (≥ ₱3M)' : 'Optional (< ₱3M)'}
                </dd>
              </div>
            </dl>
          </section>

          {/* Income Tax Options Comparison */}
          <section className="ds-card p-4 sm:p-6" aria-labelledby="options-heading">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <TrendingUp className="size-5 text-ed-navy sm:size-6" aria-hidden />
              <h2 id="options-heading">Income tax options</h2>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {/* Graduated Tax */}
              <div className={`ds-result ${calculation.recommended === 'graduatedTax' ? 'ds-result-total' : ''}`}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base">Graduated tax (0%–35%)</h3>
                  {calculation.recommended === 'graduatedTax' && recommendedBadge}
                </div>
                <dl className="space-y-2">
                  <ResultRow label="Gross sales" value={formatCurrency(calculation.incomeTaxOptions.graduatedTax.grossSales)} />
                  <ResultRow label="Less: deductions" value={formatCurrency(calculation.incomeTaxOptions.graduatedTax.deductions)} />
                  <ResultRow label="Less: exemption" value={formatCurrency(calculation.filingPeriod === 'quarterly' ? 62500 : 250000)} />
                  <ResultRow label="Taxable income" value={formatCurrency(calculation.incomeTaxOptions.graduatedTax.taxableIncome)} />
                  <ResultRow label="Income tax" value={formatCurrency(calculation.incomeTaxOptions.graduatedTax.incomeTax)} />
                  <ResultRow strong className="border-t border-ed-rule-strong pt-2" label="Net income (after income tax)" value={formatCurrency(calculation.incomeTaxOptions.graduatedTax.netIncome)} />
                </dl>
              </div>

              {/* 8% Flat Tax */}
              {calculation.incomeTaxOptions.flatTax8Percent ? (
                <div className={`ds-result ${calculation.recommended === 'flatTax8Percent' ? 'ds-result-total' : ''}`}>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base">8% flat tax</h3>
                    {calculation.recommended === 'flatTax8Percent' && recommendedBadge}
                  </div>
                  <dl className="space-y-2">
                    <ResultRow label="Gross sales" value={formatCurrency(calculation.incomeTaxOptions.flatTax8Percent.grossSales)} />
                    <ResultRow label="Less: exemption" value={formatCurrency(calculation.incomeTaxOptions.flatTax8Percent.exemption)} />
                    <ResultRow label="Taxable amount" value={formatCurrency(calculation.incomeTaxOptions.flatTax8Percent.taxableAmount)} />
                    <ResultRow label="Income tax (8%)" value={formatCurrency(calculation.incomeTaxOptions.flatTax8Percent.incomeTax)} />
                    <ResultRow strong className="border-t border-ed-rule-strong pt-2" label="Net income (after income tax)" value={formatCurrency(calculation.incomeTaxOptions.flatTax8Percent.netIncome)} />
                  </dl>
                </div>
              ) : (
                <div className="ds-result flex items-center justify-center text-center">
                  <div>
                    <p className="text-sm font-semibold text-ed-ink">8% flat tax not available</p>
                    <p className="mt-1 text-xs text-ed-ink-2">Only for annual gross sales below ₱3M</p>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Other Taxes */}
          <section className="ds-card p-4 sm:p-6" aria-labelledby="other-taxes-heading">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <Percent className="size-5 text-ed-navy sm:size-6" aria-hidden />
              <h2 id="other-taxes-heading">Other taxes</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="ds-result">
                <h3 className={`mb-2 text-base ${calculation.otherTaxes.percentageTax.applicable ? '' : 'text-ed-ink-2'}`}>
                  Percentage tax (3%)
                </h3>
                {calculation.otherTaxes.percentageTax.applicable ? (
                  <dl className="space-y-1">
                    <ResultRow label="Rate" value={formatPercentage(calculation.otherTaxes.percentageTax.rate)} />
                    <ResultRow label="Amount" value={formatCurrency(calculation.otherTaxes.percentageTax.amount)} />
                  </dl>
                ) : (
                  <p className="text-sm text-ed-ink-2">Not applicable (VAT registered)</p>
                )}
              </div>

              <div className="ds-result">
                <h3 className={`mb-2 text-base ${calculation.otherTaxes.vat.applicable ? '' : 'text-ed-ink-2'}`}>
                  VAT (12%)
                </h3>
                {calculation.otherTaxes.vat.applicable ? (
                  <dl className="space-y-1">
                    <ResultRow label="Rate" value={formatPercentage(calculation.otherTaxes.vat.rate)} />
                    <ResultRow label="Amount" value={formatCurrency(calculation.otherTaxes.vat.amount)} />
                  </dl>
                ) : (
                  <p className="text-sm text-ed-ink-2">{`Not required (< ₱3M annually)`}</p>
                )}
              </div>
            </div>
          </section>

          {/* Summary */}
          <section className="ds-card p-4 sm:p-6" aria-labelledby="tax-summary-heading" aria-live="polite">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <DollarSign className="size-5 text-ed-navy sm:size-6" aria-hidden />
              <h2 id="tax-summary-heading">Tax summary</h2>
            </div>

            <dl className="ds-result ds-result-total space-y-2">
              <ResultRow label="Recommended method" value={<span className="font-sans-ed">{calculation.summary.method}</span>} />
              <ResultRow label="Income tax" value={formatCurrency(calculation.summary.totalIncomeTax)} />
              <ResultRow label="Other taxes (percentage/VAT)" value={formatCurrency(calculation.summary.totalOtherTax)} />
              <ResultRow strong className="border-t border-ed-rule-strong pt-2 text-base" label="Total tax amount" value={formatCurrency(calculation.summary.totalAllTaxes)} />
              <div className="flex items-baseline justify-between gap-2 border-t border-ed-navy pt-2">
                <dt className="font-serif-ed text-lg font-semibold">Net income after all taxes</dt>
                <dd className="ds-figure text-right text-xl font-bold text-ed-navy-ink sm:text-2xl">{formatCurrency(calculation.summary.netIncome)}</dd>
              </div>
            </dl>
          </section>
        </>
      )}

      {/* Important Information */}
      <aside className="ds-notice ds-notice-navy reveal">
        <div className="flex items-start gap-3">
          <Receipt className="mt-1 size-5 shrink-0 text-ed-navy" aria-hidden />
          <div>
            <h3 className="mb-2">
              BIR filing requirements: {calculation?.filingPeriod === 'quarterly' ? 'quarterly' : 'annual'} filing
            </h3>
            <ul className="space-y-2 text-sm text-ed-ink-2">
              {calculation?.filingPeriod === 'quarterly' && (
                <>
                  <li><strong className="text-ed-ink">Quarterly income tax:</strong> BIR Form 1701Q (May 15, Aug 15, Nov 15)</li>
                  <li><strong className="text-ed-ink">Quarterly percentage tax/VAT:</strong> BIR Form 2551Q/2550Q (25th of month following quarter)</li>
                  <li><strong className="text-ed-ink">Annual income tax return:</strong> BIR Form 1701 (April 15 of following year)</li>
                </>
              )}
              {calculation?.filingPeriod === 'yearly' && (
                <>
                  <li><strong className="text-ed-ink">Annual income tax return:</strong> BIR Form 1701 (April 15 of following year)</li>
                  <li><strong className="text-ed-ink">Quarterly percentage tax/VAT:</strong> BIR Form 2551Q/2550Q (25th of month following quarter)</li>
                  <li><strong className="text-ed-ink">Note:</strong> If selecting annual filing, ensure you meet BIR requirements for this option</li>
                </>
              )}
              <li><strong className="text-ed-ink">Registration:</strong> Must register as self-employed with BIR and obtain TIN/COR</li>
              <li><strong className="text-ed-ink">Tax method:</strong> Choose between Graduated Tax (0%–35%) or 8% Flat Tax; must be consistently applied</li>
            </ul>
          </div>
        </div>
      </aside>

      {/* Disclaimer */}
      <aside className="ds-notice ds-notice-warning reveal">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-1 size-5 shrink-0 text-ed-warning" aria-hidden />
          <div>
            <h3 className="mb-1">Important disclaimer</h3>
            <ul className="list-disc space-y-1 pl-5 text-sm text-ed-ink-2">
              <li>This is an <strong className="text-ed-ink">educational and reference tool</strong> only for freelancers and self-employed individuals.</li>
              <li>Tax calculations are based on current BIR regulations (2025) including the ₱3M thresholds for 8% flat tax and VAT registration.</li>
              <li><strong className="text-ed-ink">Filing period calculations</strong> are estimates; actual tax obligations depend on your chosen filing method and business structure.</li>
              <li><strong className="text-ed-ink">Percentage tax (3%) and VAT (12%)</strong> calculations assume standard rates; special cases may apply differently.</li>
              <li>Actual tax computation should be verified with the <strong className="text-ed-ink">Bureau of Internal Revenue (BIR)</strong> or a licensed tax professional.</li>
              <li><strong className="text-ed-ink">Important:</strong> Register with BIR as self-employed and obtain proper TIN/COR before conducting business.</li>
              <li>Consider consulting a tax professional for complex situations, multiple income sources, or business registration requirements.</li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default FreelancerTaxCalculator;
