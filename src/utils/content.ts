import { getCollection, type CollectionEntry } from 'astro:content';

export function productPath(product: CollectionEntry<'products'>): string {
  return `/products/${product.id}/`;
}

export async function getProducts() {
  const products = await getCollection('products');
  return products.sort((a, b) =>
    a.data.title.localeCompare(b.data.title, 'sq')
  );
}
