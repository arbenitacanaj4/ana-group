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

The production build writes to `dist/`. Set `SITE_URL` in the build environment to the public site origin so canonicals, social metadata, robots.txt, and the sitemap point to the same domain. Local builds use `https://example.com`.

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

The catalogue contains four sample products. The contact form is a local demonstration and has no delivery endpoint. The current logos, icons, and product photography are template assets.

See [LICENSE](LICENSE) for the original license.
