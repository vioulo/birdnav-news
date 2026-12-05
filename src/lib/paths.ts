/**
 * Prefix a site path with Astro's base.
 * Astro 7 sets `BASE_URL` to `/news` (no trailing slash). Join with a slash either way.
 */
const basePrefix = (): string => (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');

export const withBase = (path: string): string => {
  const base = basePrefix();
  if (path === '/' || path === '') return `${base}/`;
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${base}${suffix}`;
};

export const postPath = (post: { id: string }): string => withBase(`/posts/${post.id}/`);

/** Absolute URL on the configured origin, including the base path. */
export const absoluteUrl = (path: string, site: URL | string): string =>
  new URL(withBase(path), site).href;
