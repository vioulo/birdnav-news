// After `astro build`, the site lives in dist/news because `base` is /news and
// `outDir` is dist/news. The Worker publishes `dist` (wrangler.jsonc), so the
// project root would otherwise be empty. Send that root to /news/.
import { existsSync, readdirSync, writeFileSync } from 'node:fs';

const nested = new URL('../dist/news/index.html', import.meta.url);
if (!existsSync(nested)) {
  console.error('Expected dist/news/index.html. Keep outDir at dist/news so /news/ resolves.');
  process.exit(1);
}

writeFileSync(new URL('../dist/_redirects', import.meta.url), '/ /news/ 301\n');
// Keep HTML fresh for one minute so prefetched pages can be reused on navigation.
// Generate exact paths: a broad /news/* rule would overlap the immutable asset rule.
const pageHeaders = readdirSync(new URL('../dist/news/', import.meta.url), { recursive: true })
  .filter((file) => file.endsWith('.html') && file !== '404.html')
  .sort()
  .map((file) => {
    const route =
      file === 'index.html' ? '' : file.replace(/index\.html$/, '').replace(/\.html$/, '');
    return `/news/${route}\n  Cache-Control: public, max-age=60\n`;
  })
  .join('\n');

// Workers static assets read this _headers file. Only content-hashed assets are immutable.
writeFileSync(
  new URL('../dist/_headers', import.meta.url),
  `${pageHeaders}
/news/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/news/rss.xml
  Content-Type: application/rss+xml; charset=utf-8

/news/feed.json
  Content-Type: application/feed+json; charset=utf-8
`,
);
writeFileSync(
  new URL('../dist/index.html', import.meta.url),
  `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<title>BirdNav News</title>
<meta http-equiv="refresh" content="0; url=/news/">
<link rel="canonical" href="/news/">
<link rel="icon" href="/news/favicon.ico" sizes="32x32">
<p><a href="/news/">BirdNav News</a></p>
`,
);
