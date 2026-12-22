import React from 'react';
import { TaxType, TAX_TYPES } from '@/types/tax';
import { Calculator, User, FileText } from 'lucide-react';
import { Card, Badge } from '@/components/ui';

interface TaxTypeSelectorProps {
  selectedType: TaxType;
  onTypeChange: (type: TaxType) => void;
}

const getIcon = (type: TaxType) => {
  switch (type) {
    case 'compensation':
      return <User className="size-5" aria-hidden />;
    case 'vat':
      return <FileText className="size-5" aria-hidden />;
    default:
      return <Calculator className="size-5" aria-hidden />;
  }
};

const TaxTypeSelector: React.FC<TaxTypeSelectorProps> = ({ selectedType, onTypeChange }) => {
  return (
    <Card>
      <h2 className="mb-3 sm:mb-4">Select tax type</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {TAX_TYPES.map((taxType) => {
          const selected = selectedType === taxType.id;
          return (
            <button
              key={taxType.id}
              type="button"
              onClick={() => onTypeChange(taxType.id)}
              aria-pressed={selected}
              className="ds-choice"
            >
              <div className="flex items-start gap-2 sm:gap-3">
                <div className={selected ? 'shrink-0 text-ed-navy' : 'shrink-0 text-ed-ink-2'}>
                  {getIcon(taxType.id)}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className={`mb-1 text-sm sm:text-base ${selected ? 'text-ed-navy-ink' : 'text-ed-ink'}`}>
                    {taxType.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-ed-ink-2 sm:text-sm">
                    {taxType.description}
                  </p>
                  {taxType.rate && (
                    <div className="mt-2">
                      <Badge variant={selected ? 'blue' : 'gray'} size="sm">
                        {taxType.rate}
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </Card>
  );
};

export default TaxTypeSelector;
