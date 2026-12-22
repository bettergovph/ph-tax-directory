import { useEffect } from 'react';
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useNavigate } from 'react-router';
import { PostHogProvider } from 'posthog-js/react';

import type { Route } from './+types/root';
import stylesheet from './index.css?url';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageMasthead } from '@/components/layout/PageMasthead';

export const links: Route.LinksFunction = () => [
  { rel: 'stylesheet', href: stylesheet },
  { rel: 'icon', type: 'image/svg+xml', href: 'https://bettergov.ph/logos/svg/BetterGov_Emblem-Outline-Inversed.svg' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b4fd9" />
        <meta name="author" content="BetterGov.ph" />
        <meta
          name="keywords"
          content="Philippines Tax Directory, Philippines Tax Calculator, VAT Calculator, Compensation Tax Calculator, Philippines Tax Rates, Philippines Tax Obligations"
        />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

/** Links from the old HashRouter (/#/faqs) keep working: move the hash path into the real path. */
function useLegacyHashRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    const { hash } = window.location;
    if (hash.startsWith('#/')) navigate(hash.slice(1), { replace: true });
  }, [navigate]);
}

export default function App() {
  useLegacyHashRedirect();
  const apiKey = import.meta.env.VITE_PUBLIC_POSTHOG_KEY;
  if (!apiKey) return <Outlet />;
  return (
    <PostHogProvider
      apiKey={apiKey}
      options={{
        api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
        capture_exceptions: true,
        capture_pageview: true,
        capture_pageleave: true,
        debug: import.meta.env.MODE === 'development',
      }}
    >
      <Outlet />
    </PostHogProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let title = 'The page could not load';
  let details = 'An unexpected error occurred.';
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? 'Page not found' : title;
    details = error.status === 404 ? 'The requested page could not be found.' : error.statusText || details;
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-grow">
        <PageMasthead title={title} lede={details} />
        <div className="ds-container py-8 md:py-10">
          <a className="arrow-link" href="/">Go to the tax calculators <span aria-hidden="true">→</span></a>
          {stack && <pre className="mt-6 w-full overflow-x-auto bg-ed-paper-2 p-4 text-xs"><code>{stack}</code></pre>}
        </div>
      </main>
      <Footer />
    </div>
  );
}
