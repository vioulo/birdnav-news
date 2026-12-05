// After `astro build`, the site lives in dist/news because `base` is /news and
// `outDir` is dist/news. Cloudflare Pages publishes `dist`, so the project root
// would otherwise be empty. Send that root to /news/.
import { existsSync, writeFileSync } from 'node:fs';

const nested = new URL('../dist/news/index.html', import.meta.url);
if (!existsSync(nested)) {
  console.error('Expected dist/news/index.html. Keep outDir at dist/news so Pages serves /news/.');
  process.exit(1);
}

writeFileSync(new URL('../dist/_redirects', import.meta.url), '/ /news/ 301\n');
// Pages serves unknown extensions as octet-stream or a generic type. Pin the feeds.
writeFileSync(
  new URL('../dist/_headers', import.meta.url),
  `/news/rss.xml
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
