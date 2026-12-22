import type { Config } from 'tailwindcss';
import { colors, fonts } from './src/design/tokens';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: { ed: colors },
      fontFamily: fonts,
      maxWidth: { page: '90rem' },
    },
  },
  plugins: [],
} satisfies Config;
