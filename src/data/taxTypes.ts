import type { TaxType } from '@/types/tax';
import { TAX_TYPE_IDS } from '@/data/routes';

/** Reads the :taxType URL segment. Missing or unknown values show the compensation calculator. */
export function taxTypeFromParam(param?: string): TaxType {
  return TAX_TYPE_IDS.includes(param as TaxType) ? (param as TaxType) : 'compensation';
}
