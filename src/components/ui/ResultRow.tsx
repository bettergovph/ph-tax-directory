import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

/** A label/amount pair inside a `<dl>`. Amounts use Figtree tabular figures. */
export function ResultRow({ label, value, className, strong = false }: {
  label: ReactNode;
  value: ReactNode;
  className?: string;
  strong?: boolean;
}) {
  return (
    <div className={cn('flex items-baseline justify-between gap-2 text-sm', className)}>
      <dt className={strong ? 'font-semibold text-ed-ink' : 'text-ed-ink-2'}>{label}</dt>
      <dd className={cn('ds-figure text-right text-ed-ink', strong ? 'font-bold' : 'font-semibold')}>{value}</dd>
    </div>
  );
}

/** A deduction: shown with a minus sign in ink, never red (DESIGN.md › Color). */
export function DeductionRow({ label, value }: { label: ReactNode; value: ReactNode }) {
  return <ResultRow label={label} value={<>−{value}</>} />;
}
