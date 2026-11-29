# Ana Group

A static corporate website built with Astro, TypeScript, Tailwind CSS v4, and pnpm. Based on the ScrewFast template by Emil Gulamov.

## Development

Use Node.js 24 and the pnpm version pinned in package.json.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm exec astro check
pnpm build
pnpm test:smoke
```

## Project structure

| Path                                 | Purpose                                                   |
| ------------------------------------ | --------------------------------------------------------- |
| `src/pages/`                         | Public routes and static endpoints                        |
| `src/views/`                         | Page composition                                          |
| `src/layouts/` and `src/components/` | Shared document shell, sections, and UI                   |
| `src/content/products/`              | Product Markdown validated by the Astro collection schema |
| `src/copy/` and `src/data_files/`    | Albanian copy, navigation, and site metadata defaults     |
| `src/images/` and `src/assets/`      | Source images, styles, and browser scripts                |
| `src/utils/`                         | Product routes and metadata generation                    |
| `scripts/smoke.mjs`                  | Checks rendered pages, links, and sitemap after a build   |

## Content and deployment

The catalogue uses one Markdown entry per product under `src/content/products/`. Category labels and slugs live in `src/data_files/productCategories.ts`. Product and homepage visuals are supplied marketing imagery. Contact details live in `src/data_files/constants.ts` and are shared by the contact page, footer, and product enquiry links.

### Cloudflare Workers

In the Cloudflare dashboard, open **Workers & Pages → ana-group → Settings → Build**. Use the repository root for the build directory and enter these commands.

| Setting        | Value                 |
| -------------- | --------------------- |
| Build command  | `pnpm run build`      |
| Deploy command | `npx wrangler deploy` |

`wrangler.jsonc` supplies the Worker name, compatibility date, and static asset directory. Astro generates the website in `dist/`, including `404.html` for unknown routes. The deployment uses static asset serving without a Worker script or Astro adapter.

Once the public `workers.dev` URL or custom domain is confirmed, add its HTTPS origin as `SITE_URL` under **Settings → Build → Build variables and secrets**. This is a build variable. Rebuild after setting it so the generated URLs use the confirmed origin.

Astro copies `public/_headers` to `dist/_headers`. Cloudflare uses it to apply the existing CSP, referrer, MIME-sniffing, and frame protections. Cloudflare's default asset caching already uses revalidation and ETags. Review HSTS separately for the final hostname before enabling any subdomain or preload policy. `vercel.json` remains available for Vercel deployments.

To validate the Cloudflare configuration locally, run `pnpm run build` followed by `npx wrangler deploy --dry-run`.

### Public URL and release checks

Before running `pnpm build` on the host, set `SITE_URL` to the final public HTTPS origin, including the scheme and hostname. Use the origin without a path, query, or fragment. Set it in the hosting project's production build environment and rebuild whenever the public domain changes. Local builds default to `https://example.com`.

Publish the contents of `dist/`, including the copy of the original [MIT license](LICENSE). On the hosted preview, verify that canonical URLs, Open Graph images, the organization logo, `robots.txt`, and the sitemap use the configured origin. Also check HTTPS redirects, response headers and the browser console using the host's security policy.
