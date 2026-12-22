# Philippines Tax Directory

A comprehensive tax directory and calculator for the Philippines, featuring modern UI, multiple tax types, forms library, filing calendar, and more.

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ph-tax-calculator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Features

### 🧮 Tax Calculators
- **Compensation Income Tax Calculator**: Calculate monthly and annual income tax with SSS, PhilHealth, and Pag-IBIG contributions
- **VAT Calculator**: Calculate 12% VAT for both inclusive and exclusive amounts

### 📋 Tax Directory Sections
- **Taxpayer Categories**: Understanding different taxpayer types and their obligations
- **Forms Library**: Access to BIR forms and filing guides
- **Filing Calendar**: Tax deadlines and important reminders
- **Tax Rates & Tables**: Current tax rates and brackets
- **FAQs**: Frequently asked questions about Philippine taxation

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production (pre-renders every page to `build/client`)
- `npm run typecheck` - Generate route types and run TypeScript
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview production build locally

## Routing

The app uses [React Router](https://reactrouter.com/) in framework mode.

- **Routes** are declared in `src/routes.ts`. Each page is a module in `src/routes/` that exports its `meta()` (title, description, canonical URL and social tags, built with `src/page-meta.ts`) and its component.
- **Shared layout:** `src/routes/_section.tsx` wraps every section with the header, masthead, disclaimer and footer. `src/root.tsx` renders the HTML shell, PostHog and the error page.
- **Clean URLs** such as `/faqs` and `/tax-calculators/vat`. Old `/#/…` links redirect to them.
- **Pre-rendered:** the site is hosted as static files on Azure Static Web Apps, so `npm run build` renders every route to its own HTML page (`react-router.config.ts`). Any other URL is served `__spa-fallback.html` (see `public/staticwebapp.config.json`), which shows the 404 page.
- **Adding a page:** add a module in `src/routes/`, register it in `src/routes.ts`, and add its path to `SECTION_PATHS` in `src/data/routes.ts` so it's pre-rendered.

## Design System

The look follows the [BetterGov.ph design system](https://bettergov.ph/design). See [DESIGN.md](DESIGN.md) for tokens, type, layout, components and rules.

- **Tokens** are in `src/design/tokens.ts` and exposed as Tailwind `ed-*` colors. Use them instead of Tailwind's default palette.
- **Component styles** are in `src/index.css`. Layout components are in `src/components/layout/`, primitives in `src/components/ui/`.
- **Red is for form errors only.** Success and warning colors are for status only.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Disclaimer

This platform is intended for general informational and educational purposes only. It does not provide official tax, legal, or financial advice and should not be relied upon as a substitute for guidance from the Bureau of Internal Revenue (BIR) or a licensed professional. For advice specific to your situation, please consult the appropriate government agency or a qualified tax advisor.

## License

This project is part of [BetterGov.ph](https://www.bettergov.ph/) and is licensed under the [MIT License](LICENSE).

## Related Links

- [Bureau of Internal Revenue (BIR)](https://www.bir.gov.ph/)
- [BetterGov.ph](https://www.bettergov.ph/)
- [SSS Official Website](https://www.sss.gov.ph/)
- [PhilHealth Official Website](https://www.philhealth.gov.ph/)
- [Pag-IBIG Fund Official Website](https://www.pagibigfund.gov.ph/)
