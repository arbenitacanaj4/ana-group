import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const publicOrigin = 'https://ana-group.ksweb.workers.dev';
const site = URL.parse(process.env.SITE_URL?.trim() || publicOrigin);

if (
  !site ||
  site.protocol !== 'https:' ||
  site.href !== site.origin + '/' ||
  /(^|\.)example\.com\.?$/i.test(site.hostname)
) {
  throw new Error(
    'SITE_URL must be a public HTTPS origin without a path, query, or fragment. Use the deployed domain instead of a placeholder.'
  );
}

export default defineConfig({
  site: site.origin,
  prefetch: true,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
