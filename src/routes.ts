import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
  // Every section shares the header, masthead, disclaimer and footer.
  layout('routes/_section.tsx', [
    index('routes/home.tsx'),
    route('tax-calculators/:taxType?', 'routes/tax-calculators.tsx'),
    route('taxpayer-categories', 'routes/taxpayer-categories.tsx'),
    route('forms-library', 'routes/forms-library.tsx'),
    route('filing-calendar', 'routes/filing-calendar.tsx'),
    route('tax-rates', 'routes/tax-rates.tsx'),
    route('faqs', 'routes/faqs.tsx'),
  ]),
  route('*', 'routes/$.tsx'), // Catch-all route for 404
] satisfies RouteConfig;
