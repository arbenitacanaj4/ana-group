import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { productCategoryIds } from '@data/productCategories';

const productsCollection = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      category: z.enum(productCategoryIds),
      image: image(),
      imageAlt: z.string().min(1),
      featured: z.boolean().default(false),
    }),
});

export const collections = { products: productsCollection };
