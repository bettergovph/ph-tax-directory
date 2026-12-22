import { Outlet, useLocation, useParams } from 'react-router';
import { Info } from 'lucide-react';
import { TAX_TYPES } from '@/types/tax';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageMasthead } from '@/components/layout/PageMasthead';
import { getSection, sectionFromPath } from '@/data/sections';
import { taxTypeFromParam } from '@/data/taxTypes';
import { enterDelay } from '@/utils/enter';
import { useReveal } from '@/hooks/useReveal';

/** Layout for every section: header, masthead, the page, the disclaimer and the footer. */
export default function SectionLayout() {
  const { pathname } = useLocation();
  const { taxType } = useParams();
  const activeSection = sectionFromPath(pathname);
  const section = getSection(activeSection);
  useReveal(activeSection);

  const taxTypeName = TAX_TYPES.find((t) => t.id === taxTypeFromParam(taxType))?.name;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Keyed by section so the page-load build replays on every section change. */}
      <main key={activeSection} id="main-content" tabIndex={-1} className="flex-grow">
        <PageMasthead
          title={section.name}
          lede={section.description}
          context={{
            left: activeSection === 'tax-calculators' && taxTypeName ? `Tax calculators · ${taxTypeName}` : 'PH Tax Directory',
            right: 'For general information',
          }}
        />

        <div className="ds-container py-6 md:py-10">
          <div className="enter mx-auto max-w-5xl space-y-6" style={enterDelay(0.3)}>
            <Outlet />

            <aside className="ds-notice ds-notice-warning reveal" aria-labelledby="disclaimer-heading">
              <div className="flex items-start gap-3">
                <Info className="mt-1 size-5 shrink-0 text-ed-warning" aria-hidden />
                <div>
                  <h2 id="disclaimer-heading" className="mb-2 text-lg md:text-lg">Important disclaimer</h2>
                  <p className="text-sm text-ed-ink-2">
                    This platform is intended for general informational and educational purposes only.
                    It does not provide official tax, legal, or financial advice and should not be relied upon as a substitute for
                    guidance from the <a href="https://www.bir.gov.ph/" target="_blank" rel="noopener noreferrer" className="text-ed-ink">Bureau of Internal Revenue (BIR)</a> or a licensed professional.
                    For advice specific to your situation, please consult the appropriate government agency or a qualified tax advisor.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
