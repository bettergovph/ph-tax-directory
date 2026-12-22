import React from 'react';
import { cn } from '@/utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** `primary` is the one solid action per view. `secondary` sits beside it. `toggle` is a pressed/unpressed choice. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'toggle';
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  children: React.ReactNode;
}

// Full class names: Tailwind drops component CSS whose class name it cannot find in the source.
const variants = {
  primary: 'ds-button-solid',
  secondary: 'ds-button-ghost',
  ghost: 'ds-button-quiet',
  toggle: 'ds-button-toggle',
};
const sizes = { sm: 'ds-button-sm', md: '', lg: 'ds-button-lg' };

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', active = false, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn('ds-button', variants[variant], sizes[size], className)}
      aria-pressed={variant === 'toggle' ? active : undefined}
      {...props}
    >
      {children}
    </button>
  )
);

Button.displayName = 'Button';

export { Button };
