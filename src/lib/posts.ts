import { getCollection, type CollectionEntry } from 'astro:content';
import { u } from './url';

type Post = CollectionEntry<'aktualnosci'>;

// Adresy jak w WordPressie: /RRRR/MM/DD/slug/ — bez przekierowań, zachowane SEO.
export const postParts = (p: Post) => {
  const d = p.data.date;
  return { yyyy: String(d.getUTCFullYear()), mm: String(d.getUTCMonth() + 1).padStart(2, '0'), dd: String(d.getUTCDate()).padStart(2, '0'), slug: p.id };
};
export const postUrl = (p: Post) => {
  const { yyyy, mm, dd, slug } = postParts(p);
  return u(`/${yyyy}/${mm}/${dd}/${slug}/`);
};
export const formatDate = (d: Date) => d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export async function getPosts() {
  const posts = await getCollection('aktualnosci', (p) => import.meta.env.DEV || !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.id.localeCompare(a.id));
}
