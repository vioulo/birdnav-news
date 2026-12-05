import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../config';
import { absoluteUrl } from '../lib/paths';
import { getPosts } from '../lib/posts';

// Titles and descriptions only. Full text would need the margin notes rendered back
// into footnotes for feed readers, which do not get the theme's CSS.
// Item links are absolute so they keep /news when `site` is the origin.
export const GET: APIRoute = async (context) => {
  const origin = context.site ?? site.url;
  const posts = await getPosts();
  return rss({
    title: site.name,
    description: site.description,
    site: absoluteUrl('/', origin),
    xmlns: { birdnav: 'https://birdnav.com/ns/news' },
    customData: `<language>${site.locale}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: absoluteUrl(`/posts/${post.id}/`, origin),
      categories: post.data.tags,
      customData: `<birdnav:type>${post.data.type}</birdnav:type>`,
    })),
  });
};
