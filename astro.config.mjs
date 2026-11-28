import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set SITE_URL to the public origin at build time.
  site: process.env.SITE_URL || 'https://example.com',
  prefetch: true,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
