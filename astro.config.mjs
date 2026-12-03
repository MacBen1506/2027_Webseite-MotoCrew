// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Statischer Build (kein SSR) – lauffähig auf klassischem Webhosting (Plesk).
export default defineConfig({
  site: 'https://crew.wadewitz.eu',
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/vormerkung/danke') })],
  vite: { plugins: [tailwindcss()] },
});
