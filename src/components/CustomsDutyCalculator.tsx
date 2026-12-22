import React, { useState, useEffect } from 'react';
import { Ship, Calculator, Search, AlertCircle, Package } from 'lucide-react';
import { calculateCustomsDuty } from '@/utils/taxCalculator';
import { TariffItem, CustomsCalculation } from '@/types/tax';
import { STATIC_TARIFF_DATA } from '@/data/tariffData';
import { Badge, ResultRow } from '@/components/ui';

const CustomsDutyCalculator: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filteredItems, setFilteredItems] = useState<TariffItem[]>([]);
  const [selectedTariff, setSelectedTariff] = useState<TariffItem | null>(null);

  // Form fields
  const [fobFcaValue, setFobFcaValue] = useState<string>('');
  const [freight, setFreight] = useState<string>('');
  const [exchangeRate, setExchangeRate] = useState<string>('');
  const [isDangerousCargo, setIsDangerousCargo] = useState<boolean>(false);
  const [brokerageFee, setBrokerageFee] = useState<string>('700');
  const [exciseTaxRate, setExciseTaxRate] = useState<string>('0');

  const [calculation, setCalculation] = useState<CustomsCalculation | null>(null);

  // Filter tariff items based on search query
  useEffect(() => {
    if (searchQuery.trim() && !selectedTariff) {
      const filtered = STATIC_TARIFF_DATA.filter(item =>
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 10); // Limit to first 10 results
      setFilteredItems(filtered);
    } else {
      setFilteredItems([]);
    }
  }, [searchQuery, selectedTariff]);

  // Select tariff item
  const handleSelectTariff = (item: TariffItem) => {
    setSelectedTariff(item);
    setFilteredItems([]);
    setSearchQuery(item.description);
  };

  // Calculate customs duty
  useEffect(() => {
    const fobValue = parseFloat(fobFcaValue) || 0;
    const freightValue = parseFloat(freight) || 0;
    const rate = parseFloat(exchangeRate) || 0;
    const dutyRate = selectedTariff?.rate || 0;
    const exciseRate = parseFloat(exciseTaxRate) || 0;
    const brokerageFeeValue = parseFloat(brokerageFee) || 0;

    if (fobValue > 0 && rate > 0) {
      const result = calculateCustomsDuty({
        fobFcaValue: fobValue,
        freight: freightValue,
        exchangeRate: rate,
        rateOfDuty: dutyRate,
        isDangerousCargo,
        brokerageFee: brokerageFeeValue,
        exciseTaxRate: exciseRate
      });

      // Update goods info
      result.goods.ahtnCode = selectedTariff?.ahtn || '';
      result.goods.description = selectedTariff?.description || '';

      setCalculation(result);
    } else {
      setCalculation(null);
    }
  }, [fobFcaValue, freight, exchangeRate, selectedTariff, isDangerousCargo, brokerageFee, exciseTaxRate]);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const formatForeignCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const numericField = (id: string, label: string, value: string, set: (v: string) => void, placeholder: string, prefix?: string) => (
    <div className="ds-field">
      <label htmlFor={id}>{label}</label>
      {prefix ? (
        <div className="ds-input-affix">
          <span aria-hidden="true">{prefix}</span>
          <input id={id} type="text" inputMode="decimal" value={value} onChange={(e) => set(e.target.value.replace(/[^0-9.]/g, ''))} placeholder={placeholder} className="ds-input" />
        </div>
      ) : (
        <input id={id} type="text" inputMode="decimal" value={value} onChange={(e) => set(e.target.value.replace(/[^0-9.]/g, ''))} placeholder={placeholder} className="ds-input" />
      )}
    </div>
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
              This customs duty calculator is currently in beta testing. Features and calculations may be refined based on user feedback.
              Please verify all calculations with official BOC sources.
            </p>
          </div>
        </div>
      </aside>

      {/* Goods Description Section */}
      <section className="ds-card p-4 sm:p-6" aria-labelledby="goods-heading">
        <div className="mb-4 flex items-center gap-3 sm:mb-6">
          <Package className="size-5 text-ed-navy sm:size-6" aria-hidden />
          <h2 id="goods-heading">Goods description</h2>
        </div>

        <div className="space-y-4">
          <div className="ds-field">
            <label htmlFor="tariff-search">Search product description</label>
            <div className="relative">
              <input
                id="tariff-search"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (selectedTariff) {
                    setSelectedTariff(null);
                  }
                }}
                placeholder="Type to search product description..."
                className="ds-input pr-10"
              />
              <Search className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-ed-ink-2" aria-hidden />
            </div>
          </div>

          {filteredItems.length > 0 && (
            <div className="max-h-60 overflow-y-auto border border-ed-rule-strong">
              {filteredItems.map((item, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleSelectTariff(item)}
                  className="w-full border-b border-ed-rule p-3 text-left last:border-b-0 hover:bg-ed-navy-tint"
                >
                  <div className="text-sm font-medium text-ed-ink">{item.description}</div>
                  <div className="font-mono-ed text-xs text-ed-ink-2">AHTN {item.ahtn} · Rate {item.rate}%</div>
                </button>
              ))}
            </div>
          )}

          {selectedTariff && (
            <div className="ds-result border-ed-navy">
              <h3 className="mb-2 text-base">Selected product</h3>
              <dl className="space-y-1 text-sm">
                <div><dt className="inline font-semibold">Description: </dt><dd className="inline">{selectedTariff.description}</dd></div>
                <div><dt className="inline font-semibold">AHTN code: </dt><dd className="inline font-mono-ed">{selectedTariff.ahtn}</dd></div>
                <div><dt className="inline font-semibold">Rate of duty: </dt><dd className="inline">{selectedTariff.rate}%</dd></div>
              </dl>
            </div>
          )}
        </div>
      </section>

      {/* Dutiable Value Section */}
      <section className="ds-card reveal p-4 sm:p-6" aria-labelledby="dutiable-heading">
        <div className="mb-4 flex items-center gap-3 sm:mb-6">
          <Calculator className="size-5 text-ed-navy sm:size-6" aria-hidden />
          <h2 id="dutiable-heading">Dutiable value</h2>
        </div>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            {numericField('fob-value', 'FOB/FCA value (foreign currency)', fobFcaValue, setFobFcaValue, '100.00', '$')}
            {numericField('freight', 'Freight (shipping cost)', freight, setFreight, '0.00', '$')}
            {numericField('exchange-rate', 'Exchange rate (USD to PHP)', exchangeRate, setExchangeRate, '58.50', '₱')}

            <fieldset className="ds-field">
              <legend className="ds-field-label mb-1">Cargo type</legend>
              <label className="ds-check">
                <input type="radio" name="cargoType" checked={!isDangerousCargo} onChange={() => setIsDangerousCargo(false)} />
                <span>General cargo (2% insurance)</span>
              </label>
              <label className="ds-check">
                <input type="radio" name="cargoType" checked={isDangerousCargo} onChange={() => setIsDangerousCargo(true)} />
                <span>Dangerous cargo (4% insurance)</span>
              </label>
            </fieldset>

            {numericField('brokerage-fee', 'Brokerage fee', brokerageFee, setBrokerageFee, '700.00', '₱')}
            {numericField('excise-rate', 'Excise tax rate (%), if applicable', exciseTaxRate, setExciseTaxRate, '0')}
          </div>

          {calculation && (
            <div className="ds-result self-start">
              <h3 className="mb-3 text-base">Dutiable value calculation</h3>
              <dl className="space-y-2">
                <ResultRow label="FOB/FCA value" value={formatForeignCurrency(calculation.dutiableValue.fobFcaValue)} />
                <ResultRow label="Freight" value={formatForeignCurrency(calculation.dutiableValue.freight)} />
                <ResultRow label={`Insurance (${isDangerousCargo ? '4%' : '2%'})`} value={formatForeignCurrency(calculation.dutiableValue.insurance)} />
                <ResultRow strong className="border-t border-ed-rule-strong pt-2" label="Total (foreign currency)" value={formatForeignCurrency(calculation.dutiableValue.totalDutiableValueForeign)} />
                <ResultRow strong className="border-t border-ed-rule-strong pt-2" label="Total (PHP)" value={formatCurrency(calculation.dutiableValue.totalDutiableValuePHP)} />
              </dl>
            </div>
          )}
        </div>
      </section>

      {/* Other Charges/Costs and Summary */}
      {calculation && (
        <>
          <section className="ds-card p-4 sm:p-6" aria-labelledby="charges-heading">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <Ship className="size-5 text-ed-navy sm:size-6" aria-hidden />
              <h2 id="charges-heading">Other charges and costs</h2>
            </div>

            <dl className="ds-result space-y-2">
              <ResultRow label={`Customs duty (${calculation.goods.rateOfDuty}%)`} value={formatCurrency(calculation.charges.customsDuty)} />
              {calculation.charges.exciseTax > 0 && (
                <ResultRow label="Excise tax" value={formatCurrency(calculation.charges.exciseTax)} />
              )}
              <ResultRow label="Brokerage fee" value={formatCurrency(calculation.charges.brokerageFee)} />
              <ResultRow label="Import processing charge" value={formatCurrency(calculation.charges.importProcessingCharge)} />
              <ResultRow label="BIR documentary stamp tax" value={formatCurrency(calculation.charges.birDocumentaryStampTax)} />
              <ResultRow label="Customs documentary stamp" value={formatCurrency(calculation.charges.customsDocumentaryStamp)} />
              <ResultRow strong className="border-t border-ed-rule-strong pt-2" label="Total landed cost" value={formatCurrency(calculation.charges.totalLandedCost)} />
            </dl>
          </section>

          <section className="ds-card p-4 sm:p-6" aria-labelledby="summary-heading" aria-live="polite">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <Calculator className="size-5 text-ed-navy sm:size-6" aria-hidden />
              <h2 id="summary-heading">Summary</h2>
            </div>

            <dl className="ds-result ds-result-total space-y-2">
              <ResultRow label="Customs duty" value={formatCurrency(calculation.summary.customsDuty)} />
              <ResultRow label="VAT (12%)" value={formatCurrency(calculation.summary.vat)} />
              {calculation.summary.exciseTax > 0 && (
                <ResultRow label="Excise tax" value={formatCurrency(calculation.summary.exciseTax)} />
              )}
              <ResultRow label="Import processing charge" value={formatCurrency(calculation.summary.importProcessingCharge)} />
              <ResultRow label="BIR documentary stamp tax" value={formatCurrency(calculation.summary.birDocumentaryStampTax)} />
              <ResultRow label="Customs documentary stamp" value={formatCurrency(calculation.summary.customsDocumentaryStamp)} />
              <div className="flex items-baseline justify-between gap-2 border-t border-ed-navy pt-2">
                <dt className="font-serif-ed text-lg font-semibold">Total tax amount</dt>
                <dd className="ds-figure text-right text-xl font-bold text-ed-navy-ink sm:text-2xl">{formatCurrency(calculation.summary.totalTaxAmount)}</dd>
              </div>
            </dl>
          </section>
        </>
      )}

      {/* Calculation Formulas */}
      <aside className="ds-notice ds-notice-navy reveal">
        <div className="flex items-start gap-3">
          <Calculator className="mt-1 size-5 shrink-0 text-ed-navy" aria-hidden />
          <div>
            <h3 className="mb-2">Calculation formulas</h3>
            <div className="space-y-2 text-sm text-ed-ink-2">
              <p><strong className="text-ed-ink">Customs duty</strong> = Total dutiable value in PHP × Rate of duty</p>
              <p><strong className="text-ed-ink">Total landed cost</strong> = Total dutiable value in PHP + Customs duty + Excise tax (if applicable) + Brokerage fee + Import processing charge + Customs documentary stamp + BIR documentary stamp tax</p>
              <p><strong className="text-ed-ink">VAT</strong> = 12% of Total landed cost</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Disclaimer */}
      <aside className="ds-notice ds-notice-warning reveal">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-1 size-5 shrink-0 text-ed-warning" aria-hidden />
          <div>
            <h3 className="mb-1">Important notes</h3>
            <ul className="list-disc space-y-1 pl-5 text-sm text-ed-ink-2">
              <li>Figures are <strong className="text-ed-ink">estimates only</strong>. Actual duties and taxes may vary.</li>
              <li>This calculator is based on express courier shipments (DHL, FedEx, UPS, etc.).</li>
              <li>Shipping/courier charges are not included in the total tax amount.</li>
              <li>For exchange rates, visit: <a href="https://customs.gov.ph/customs-memorandum-circular-cmc-2025" className="text-ed-ink" target="_blank" rel="noopener noreferrer">Customs Memorandum Circulars</a></li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default CustomsDutyCalculator;
