import { type ReactNode } from 'react';
import { enterDelay } from '@/utils/enter';

/** The band that opens a page and holds its only h1. `hero` is for front doors; `light` is for everything else. */
export function PageMasthead({ title, lede, context, variant = 'light', aside, children }: {
  title: ReactNode;
  lede?: ReactNode;
  context?: { left: ReactNode; right?: ReactNode };
  variant?: 'light' | 'hero';
  aside?: ReactNode;
  children?: ReactNode;
}) {
  const content = <>
    {context && <div className="page-masthead-context enter">
      <p>{context.left}</p>
      {context.right != null && <p>{context.right}</p>}
    </div>}
    <h1 className="enter" style={enterDelay(0.08)}>{title}</h1>
    {lede && <p className="page-masthead-lede enter" style={enterDelay(0.2)}>{lede}</p>}
    {children && <div className="mt-4 enter md:mt-6" style={enterDelay(0.3)}>{children}</div>}
  </>;

  return (
    <header className={`page-masthead ${variant === 'hero' ? 'page-masthead-hero on-navy' : ''}`}>
      <div className={aside ? 'ds-container page-masthead-with-aside' : 'ds-container'}>
        {aside ? <><div className="min-w-0">{content}</div><div className="enter" style={enterDelay(0.36)}>{aside}</div></> : content}
      </div>
    </header>
  );
}
