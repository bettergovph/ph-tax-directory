import React, { useState, useEffect } from 'react';
import { FileText, Calculator } from 'lucide-react';
import { calculateVAT } from '@/utils/taxCalculator';

interface VATCalculation {
  vatAmount: number;
  netAmount: number;
  grossAmount: number;
}

const VATCalculator: React.FC = () => {
  const [amount, setAmount] = useState<string>('');
  const [isVATInclusive, setIsVATInclusive] = useState<boolean>(false);
  const [calculation, setCalculation] = useState<VATCalculation | null>(null);

  useEffect(() => {
    const numericAmount = parseFloat(amount) || 0;

    if (numericAmount > 0) {
      const result = calculateVAT(numericAmount, isVATInclusive);
      setCalculation(result);
    } else {
      setCalculation(null);
    }
  }, [amount, isVATInclusive]);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <section className="ds-card p-4 sm:p-6" aria-labelledby="vat-heading">
        <div className="mb-4 flex items-center gap-3 sm:mb-6">
          <FileText className="size-5 text-ed-navy sm:size-6" aria-hidden />
          <h2 id="vat-heading">VAT Calculator</h2>
        </div>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <fieldset className="ds-field">
              <legend className="ds-field-label mb-1">Amount type</legend>
              <label className="ds-check">
                <input
                  type="radio"
                  name="vatType"
                  checked={!isVATInclusive}
                  onChange={() => setIsVATInclusive(false)}
                />
                <span>VAT exclusive (add 12% VAT)</span>
              </label>
              <label className="ds-check">
                <input
                  type="radio"
                  name="vatType"
                  checked={isVATInclusive}
                  onChange={() => setIsVATInclusive(true)}
                />
                <span>VAT inclusive (extract 12% VAT)</span>
              </label>
            </fieldset>

            <div className="ds-field">
              <label htmlFor="vat-amount">
                {isVATInclusive ? 'VAT inclusive amount' : 'VAT exclusive amount'}
              </label>
              <div className="ds-input-affix">
                <span aria-hidden="true">₱</span>
                <input
                  id="vat-amount"
                  type="text"
                  inputMode="decimal"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ''))}
                  placeholder="10,000"
                  className="ds-input"
                />
              </div>
            </div>
          </div>

          {calculation && (
            <div className="ds-result ds-result-total" aria-live="polite">
              <h3 className="mb-3 flex items-center gap-2">
                <Calculator className="size-4 text-ed-navy" aria-hidden />
                <span className="text-base">VAT calculation (12%)</span>
              </h3>
              <dl className="space-y-2 text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="flex-1 text-ed-ink-2">Net amount (VAT exclusive)</dt>
                  <dd className="ds-figure text-right font-semibold">{formatCurrency(calculation.netAmount)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="flex-1 text-ed-ink-2">VAT amount (12%)</dt>
                  <dd className="ds-figure text-right font-semibold">{formatCurrency(calculation.vatAmount)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-t border-ed-navy pt-2">
                  <dt className="flex-1 font-semibold">Gross amount (VAT inclusive)</dt>
                  <dd className="ds-figure text-right text-xl font-bold text-ed-navy-ink">{formatCurrency(calculation.grossAmount)}</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </section>

      <aside className="ds-notice ds-notice-navy reveal">
        <div className="flex items-start gap-3">
          <FileText className="mt-1 size-5 shrink-0 text-ed-navy" aria-hidden />
          <div>
            <h3 className="mb-1">VAT information</h3>
            <p className="text-sm text-ed-ink-2">
              Value Added Tax (VAT) is currently set at 12% in the Philippines. VAT-registered businesses must charge VAT on their sales
              and can claim input VAT on their purchases. Some goods and services may be VAT-exempt or zero-rated.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default VATCalculator;
