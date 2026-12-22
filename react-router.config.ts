import type { Config } from '@react-router/dev/config';
import { SECTION_PATHS } from './src/data/routes';

/**
 * React Router framework mode, pre-rendered instead of SSR:
 * the site is hosted as static files (Azure Static Web Apps), so every route
 * is rendered to its own HTML page at build time. Anything not listed falls
 * back to the client-side app (build/client/__spa-fallback.html), which shows the 404 route.
 */
export default {
  appDirectory: 'src',
  ssr: false,
  prerender: ['/', ...SECTION_PATHS],
  // Opt in to React Router v8 behavior now. None of these change this app (no middleware,
  // server loaders or data requests); they silence the upgrade warnings in CI.
  // v8_viteEnvironmentApi is left off: it needs Vite 6+, and this project is on Vite 5.
  future: {
    v8_middleware: true,
    v8_passThroughRequests: true,
    v8_splitRouteModules: true,
    v8_trailingSlashAwareDataRequests: true,
  },
} satisfies Config;
