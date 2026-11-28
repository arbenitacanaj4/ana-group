import type { ImageMetadata } from 'astro';
import { COMPANY, SITE } from '@data/constants';
import { copy } from '@/copy';
import logo from '@images/ana-group-logo.webp';

export interface ProductMetadata {
  image: ImageMetadata;
  alt: string;
  category: string;
}

interface PageMetadataInput {
  url: URL;
  title?: string;
  description?: string;
  product?: ProductMetadata;
  noIndex?: boolean;
}

export type PageMetadata = ReturnType<typeof buildPageMetadata>;

export function buildPageMetadata({
  url,
  title,
  description = copy.site.description,
  product,
  noIndex = false,
}: PageMetadataInput) {
  const pageTitle = title ? title + ' | ' + SITE.title : copy.site.homeTitle;
  const canonical = new URL(url.pathname, url.origin).href;

  return {
    title: pageTitle,
    description,
    canonical,
    noIndex,
    product,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': product ? 'Product' : 'WebPage',
      '@id': canonical,
      url: canonical,
      name: title ?? SITE.title,
      description,
      inLanguage: SITE.lang,
      ...(product
        ? { category: product.category }
        : {
            isPartOf: {
              '@type': 'WebSite',
              name: SITE.title,
              url: url.origin + '/',
            },
          }),
      ...(url.pathname === '/' && {
        about: {
          '@type': 'Organization',
          name: SITE.title,
          url: canonical,
          logo: new URL(logo.src, canonical).href,
          email: COMPANY.email,
          telephone: COMPANY.phones.map(phone => phone.number),
          areaServed: COMPANY.markets.map(({ name }) => ({
            '@type': 'Country',
            name,
          })),
          sameAs: COMPANY.socials.map(profile => profile.url),
          address: {
            '@type': 'PostalAddress',
            addressLocality: COMPANY.address.city,
            postalCode: COMPANY.address.postalCode,
            addressCountry: COMPANY.address.countryCode,
          },
        },
      }),
    },
  };
}
