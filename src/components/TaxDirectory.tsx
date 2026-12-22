import React, { Suspense, lazy } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { Info } from 'lucide-react';
import { TaxType, TAX_TYPES } from '@/types/tax';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageMasthead } from '@/components/layout/PageMasthead';
import { getSection, sectionFromPath } from '@/data/sections';
import { enterDelay } from '@/utils/enter';
import { useReveal } from '@/hooks/useReveal';
import TaxTypeSelector from '@/components/TaxTypeSelector';

// Each section loads on demand, so a visitor only downloads the page they open.
const CompensationTaxCalculator = lazy(() => import('@/components/CompensationTaxCalculator'));
const VATCalculator = lazy(() => import('@/components/VATCalculator'));
const CustomsDutyCalculator = lazy(() => import('@/components/CustomsDutyCalculator'));
const FreelancerTaxCalculator = lazy(() => import('@/components/FreelancerTaxCalculator'));
const TaxpayerCategories = lazy(() => import('@/components/TaxpayerCategories'));
const FormsLibrary = lazy(() => import('@/components/FormsLibrary'));
const FilingCalendar = lazy(() => import('@/components/FilingCalendar'));
const TaxRates = lazy(() => import('@/components/TaxRates'));
const FAQs = lazy(() => import('@/components/FAQs'));

/** Placeholder while a section's code loads. */
const SectionLoading = () => (
  <div className="ds-card space-y-3 p-4 sm:p-6" role="status">
    <span className="sr-only">Loading…</span>
    <span className="skeleton h-6 w-1/3" />
    <span className="skeleton h-11 w-full" />
    <span className="skeleton h-4 w-2/3" />
  </div>
);

const TaxDirectory: React.FC = () => {
  const location = useLocation();
  const { taxType } = useParams<{ taxType?: string }>();
  const navigate = useNavigate();

  // Determine current tax type from URL parameter or default
  const getCurrentTaxType = (): TaxType => {
    if (taxType && ['compensation', 'vat', 'customs', 'freelancer'].includes(taxType as TaxType)) {
      return taxType as TaxType;
    }
    return 'compensation';
  };

  const activeSection = sectionFromPath(location.pathname);
  const section = getSection(activeSection);
  useReveal(activeSection);
  const selectedTaxType = getCurrentTaxType();

  // Handle tax type change within calculators
  const handleTaxTypeChange = (newTaxType: TaxType) => {
    navigate(`/tax-calculators/${newTaxType}`);
  };

  const renderCalculator = () => {
    switch (selectedTaxType) {
      case 'compensation':
        return <CompensationTaxCalculator />;
      case 'vat':
        return <VATCalculator />;
      case 'customs':
        return <CustomsDutyCalculator />;
      case 'freelancer':
        return <FreelancerTaxCalculator />;
      default:
        return <CompensationTaxCalculator />;
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'tax-calculators':
        return (
          <>
            <TaxTypeSelector selectedType={selectedTaxType} onTypeChange={handleTaxTypeChange} />
            {renderCalculator()}
          </>
        );
      case 'taxpayer-categories':
        return <TaxpayerCategories />;
      case 'forms-library':
        return <FormsLibrary />;
      case 'filing-calendar':
        return <FilingCalendar />;
      case 'tax-rates':
        return <TaxRates />;
      case 'faqs':
        return <FAQs />;
      default:
        return (
          <>
            <TaxTypeSelector selectedType={selectedTaxType} onTypeChange={handleTaxTypeChange} />
            {renderCalculator()}
          </>
        );
    }
  };

  const taxTypeName = TAX_TYPES.find((t) => t.id === selectedTaxType)?.name;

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
            <Suspense fallback={<SectionLoading />}>
              {renderContent()}
            </Suspense>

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
};

export default TaxDirectory;
