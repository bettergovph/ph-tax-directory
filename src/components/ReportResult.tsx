import { Flag } from 'lucide-react';

const newIssue = 'https://github.com/bettergovph/ph-tax-directory/issues/new';

/** Opens the calculator report form on GitHub with the calculator's name filled in. */
export default function ReportResult({ calculator }: { calculator: string }) {
  // `calculator` is a field id in .github/ISSUE_TEMPLATE/calculator-report.yml.
  const query = new URLSearchParams({
    template: 'calculator-report.yml',
    title: `Calculator report: ${calculator}`,
    calculator,
  });

  return (
    <aside className="ds-notice reveal" aria-labelledby="report-heading">
      <div className="flex items-start gap-3">
        <Flag className="mt-1 size-5 shrink-0 text-ed-navy" aria-hidden />
        <div>
          <h2 id="report-heading" className="mb-2 text-lg md:text-lg">Does this result look wrong?</h2>
          <p className="mb-4 text-sm text-ed-ink-2">
            Tell us what you entered, what you got and what you expected. Reports are public and need a free GitHub account,
            so use a sample amount and leave out personal details. No account?{' '}
            <a href="https://discord.gg/bettergovph" target="_blank" rel="noopener noreferrer">Tell us on Discord</a>.
          </p>
          <a
            href={`${newIssue}?${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ds-button ds-button-ghost !font-medium !no-underline"
          >
            Report a wrong result
          </a>
        </div>
      </div>
    </aside>
  );
}
