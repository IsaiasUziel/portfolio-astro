import { defineConfig, fontProviders } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://icordero.dev',
  compressHTML: true,
  adapter: vercel(),
  fonts: [
    {
      provider: fontProviders.npm({ remote: false }),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['300 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
      options: { package: '@fontsource-variable/inter', file: 'wght.css' },
    },
  ],
  vite: {
    build: {
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
