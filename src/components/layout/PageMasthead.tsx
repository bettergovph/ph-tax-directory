import { type ReactNode } from 'react';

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
    {context && <div className="page-masthead-context">
      <p>{context.left}</p>
      {context.right != null && <p>{context.right}</p>}
    </div>}
    <h1>{title}</h1>
    {lede && <p className="page-masthead-lede">{lede}</p>}
    {children && <div className="mt-4 md:mt-6">{children}</div>}
  </>;

  return (
    <header className={`page-masthead ${variant === 'hero' ? 'page-masthead-hero on-navy' : ''}`}>
      <div className={aside ? 'ds-container page-masthead-with-aside' : 'ds-container'}>
        {aside ? <><div className="min-w-0">{content}</div>{aside}</> : content}
      </div>
    </header>
  );
}
