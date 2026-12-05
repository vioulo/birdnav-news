import type { APIRoute } from 'astro';
import { site } from '../config';
import { absoluteUrl } from '../lib/paths';
import { getPosts } from '../lib/posts';

// JSON Feed 1.1 plus a `type` field (`digest` | `article`) for the owner's content system.
// Readers that don't know `type` ignore it. `content_text` is the Markdown source.
export const GET: APIRoute = async (context) => {
  const origin = context.site ?? site.url;
  const posts = await getPosts();
  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: site.name,
    description: site.description,
    home_page_url: absoluteUrl('/', origin),
    feed_url: absoluteUrl('/feed.json', origin),
    language: site.locale,
    authors: [{ name: site.author }],
    items: posts.map((post) => ({
      id: absoluteUrl(`/posts/${post.id}/`, origin),
      url: absoluteUrl(`/posts/${post.id}/`, origin),
      title: post.data.title,
      summary: post.data.description,
      content_text: post.body ?? '',
      date_published: post.data.date.toISOString(),
      ...(post.data.updated ? { date_modified: post.data.updated.toISOString() } : {}),
      tags: post.data.tags,
      type: post.data.type,
    })),
  };
  return new Response(`${JSON.stringify(feed, null, 2)}\n`, {
    headers: { 'Content-Type': 'application/feed+json; charset=utf-8' },
  });
};
