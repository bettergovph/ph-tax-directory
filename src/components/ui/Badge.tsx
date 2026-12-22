import React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Status colors carry meaning only (DESIGN.md › Color). `green` = success, `yellow` = warning.
   * `red` maps to warning because red is reserved for form errors. `purple` and `gray` are neutral.
   */
  variant?: 'default' | 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'gray';
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

const variants: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: '',
  gray: '',
  purple: '',
  blue: 'ds-flag-navy',
  green: 'ds-flag-success',
  yellow: 'ds-flag-warning',
  red: 'ds-flag-warning',
};

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn('ds-flag whitespace-nowrap', variants[variant], size === 'md' && 'text-[0.6875rem]', className)}
      {...props}
    >
      {children}
    </span>
  )
);

Badge.displayName = 'Badge';

export { Badge };
