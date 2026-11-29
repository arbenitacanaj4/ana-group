# Ana Group project glossary

- **Route** is an Astro file under `src/pages/`. The product detail route derives its static paths from the products collection.
- **View** composes the shared layout and a page’s sections. The About page is small enough to compose directly in its route.
- **Copy** is the single Albanian string table under `src/copy/`. Navigation paths and labels share one list in `src/data_files/navigation.ts`.
- **Product** is a Markdown entry under `src/content/products/`. Its file name supplies the detail URL slug and the listing is sorted by Albanian product name and homepage selections use the `featured` field.
- **Page metadata** is built from the route URL plus optional title and description. Production builds use the public Workers URL from `astro.config.mjs` unless the build environment supplies a valid `SITE_URL` override.
- **Company contact** details live in the site configuration and supply the contact page, footer and enquiry links.
