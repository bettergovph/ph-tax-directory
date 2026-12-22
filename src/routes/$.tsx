import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageMasthead } from '@/components/layout/PageMasthead';
import { SITE_NAME } from '@/page-meta';

export function meta() {
  return [{ title: `Page not found | ${SITE_NAME}` }, { name: 'robots', content: 'noindex' }];
}

/** Catch-all 404. Static hosting can't send a 404 status from a loader, so this renders the page itself. */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-grow">
        <PageMasthead title="Page not found" lede="The requested page could not be found." />
        <div className="ds-container py-8 md:py-10">
          <a className="arrow-link" href="/">Go to the tax calculators <span aria-hidden="true">→</span></a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
