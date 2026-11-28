# Ana Group maintenance guide

- Keep routes in `src/pages/` and reuse `MainLayout.astro` for the shared navigation and metadata. Use the same paths in the header and footer by editing `src/data_files/navigation.ts`.
- Keep Albanian UI copy in `src/copy/index.ts`. Add product data under `src/content/products/` and use Astro’s image fields and `Image` component for optimized assets.
- Use the Tailwind v4 brand tokens in `src/assets/styles/brand.css`. Light is the default and a stored visitor preference can select dark mode.
- Run `pnpm exec astro check`, `pnpm build`, and `pnpm test:smoke` after route or component changes.
