import { getCollection, type CollectionEntry } from 'astro:content';
import { assertPostId } from './post-id';
import { countWords, readingMinutes } from './text';

export { formatDate, formatYearMonth } from './text';
export { postPath } from './paths';

export type Post = CollectionEntry<'posts'> & { words: number; minutes: number };

/** Every published post, newest first. The only place drafts are filtered out. */
export const getPosts = async (): Promise<Post[]> => {
  const entries = await getCollection('posts');
  for (const entry of entries) assertPostId(entry.id, entry.data.date);
  return entries
    .filter((entry) => !entry.data.draft)
    .map((entry) => {
      const words = countWords(entry.body ?? '');
      return { ...entry, words, minutes: readingMinutes(words) };
    })
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
};

/** Posts grouped by UTC year, newest year first. */
export const byYear = (posts: Post[]): [number, Post[]][] => {
  const years = new Map<number, Post[]>();
  for (const post of posts) {
    const year = post.data.date.getUTCFullYear();
    years.set(year, [...(years.get(year) ?? []), post]);
  }
  return [...years];
};
