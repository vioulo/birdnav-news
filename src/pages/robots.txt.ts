import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/paths';

// A route, not a static file: the Sitemap line has to be an absolute URL built from
// `site` plus the /news base. A relative one is what Lighthouse calls an invalid sitemap.
export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('site is not set; cannot write robots.txt');
  const sitemap = new URL(absoluteUrl('/sitemap-index.xml', site));
  return new Response(
    `User-agent: *
Allow: /

Sitemap: ${sitemap.href}
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
