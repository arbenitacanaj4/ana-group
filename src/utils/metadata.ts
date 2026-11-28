import { SITE } from '@data/constants';
import { copy } from '@/copy';

interface PageMetadataInput {
  url: URL;
  title?: string;
  description?: string;
  product?: boolean;
  noIndex?: boolean;
}

export type PageMetadata = ReturnType<typeof buildPageMetadata>;

export function buildPageMetadata({
  url,
  title,
  description = copy.site.description,
  product = false,
  noIndex = false,
}: PageMetadataInput) {
  const pageTitle = title ? `${title} | ${SITE.title}` : SITE.title;
  const canonical = new URL(url.pathname, url.origin).href;

  return {
    title: pageTitle,
    description,
    canonical,
    noIndex,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': product ? 'Product' : 'WebPage',
      '@id': canonical,
      url: canonical,
      name: title ?? SITE.title,
      description,
      inLanguage: product ? 'en' : SITE.lang,
      ...(!product && {
        isPartOf: {
          '@type': 'WebSite',
          name: SITE.title,
          url: url.origin + '/',
        },
      }),
    },
  };
}
