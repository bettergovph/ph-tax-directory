import { useNavigate, useParams } from 'react-router';
import type { Route } from './+types/tax-calculators';
import { TAX_TYPES, type TaxType } from '@/types/tax';
import { taxTypeFromParam } from '@/data/taxTypes';
import { getSection } from '@/data/sections';
import { pageMeta } from '@/page-meta';
import TaxTypeSelector from '@/components/TaxTypeSelector';
import CompensationTaxCalculator from '@/components/CompensationTaxCalculator';
import VATCalculator from '@/components/VATCalculator';
import CustomsDutyCalculator from '@/components/CustomsDutyCalculator';
import FreelancerTaxCalculator from '@/components/FreelancerTaxCalculator';
import ReportResult from '@/components/ReportResult';

const calculators: Record<TaxType, React.ComponentType> = {
  compensation: CompensationTaxCalculator,
  vat: VATCalculator,
  customs: CustomsDutyCalculator,
  freelancer: FreelancerTaxCalculator,
};

export function meta({ params }: Route.MetaArgs) {
  const type = TAX_TYPES.find((t) => t.id === taxTypeFromParam(params.taxType))!;
  return pageMeta(type.name, `${type.description}. ${getSection('tax-calculators').description}`, `/tax-calculators/${type.id}`);
}

export default function TaxCalculators() {
  const navigate = useNavigate();
  const selected = taxTypeFromParam(useParams().taxType);
  const Calculator = calculators[selected];

  return (
    <>
      <TaxTypeSelector selectedType={selected} onTypeChange={(t) => navigate(`/tax-calculators/${t}`)} />
      <Calculator />
      <ReportResult calculator={TAX_TYPES.find((t) => t.id === selected)!.name} />
    </>
  );
}
