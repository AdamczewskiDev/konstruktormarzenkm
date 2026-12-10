import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Panel CMS może zapisać "zdjecie.jpg" zamiast "./zdjecie.jpg" — normalizujemy, żeby build nie padł.
// Puste pole zdjęcia (image: '') traktujemy jak brak zdjęcia.
const rel = (v: unknown) => {
  if (typeof v !== 'string') return v;
  if (!v.trim()) return undefined;
  return !/^(\.{1,2}\/|\/|https?:)/.test(v) ? `./${v}` : v;
};
const img = ({ image }: SchemaContext) => z.preprocess(rel, image());
const optImg = ({ image }: SchemaContext) => z.preprocess(rel, image().optional());

const aktualnosci = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/aktualnosci', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: (ctx) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      image: optImg(ctx),
      image_alt: z.string().optional(),
      gallery: z.array(img(ctx)).default([]),
      wp_url: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const galeria = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/galeria', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: (ctx) =>
    z.object({
      title: z.string(),
      order: z.number().default(99),
      photos: z.array(img(ctx)),
    }),
});

export const collections = { aktualnosci, galeria };
