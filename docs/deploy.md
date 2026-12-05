# Deploy

This copy is BirdNav News. It builds a static site with `base: '/news'` and writes files to `dist/news/`, so a host that publishes `dist` serves the blog at `/news/`. Cloudflare Workers settings, the nginx reverse proxy, and the post frontmatter contract are in the root `README.md` (Simplified Chinese). The Worker publishes `./dist` (`wrangler.jsonc`); do not point assets at `dist/news`.

Gloss builds to static HTML. There is no server runtime, no database and no environment variable you have to set at runtime.

## Before you deploy

- Set `site.url` in `src/config.ts` to your production URL. Canonical links, the feed, the sitemap, `robots.txt` and the social cards print absolute URLs from it, and the default is `https://example.com`.
- Replace the demo posts in `src/content/posts/` with yours, or set them to `draft: true`. Replace `src/pages/about.md`.

## Requirements

- Node.js 22.12 or newer (`.nvmrc` says `22`).
- pnpm. `package.json` pins the exact version in `packageManager`; pnpm 10+ and Corepack switch to it on their own. To install that version yourself:

```sh
npm i -g "$(node -p "require('./package.json').packageManager.split('+')[0]")"
```

## Build

```sh
pnpm install
pnpm build
```

`pnpm build` writes `dist/`.

`pnpm preview` serves `dist/` locally, the way a host will.

`SITE_URL` overrides `site.url` at build time, which is what a staging deploy wants:

```sh
SITE_URL=https://staging.example.com pnpm build
```

## Your own repository

Hosts build from a Git repository you own. The Deploy buttons in the README make one for you; otherwise push your own copy first.

If you cloned the theme, keep it as `upstream` so you can pull later releases:

```sh
git remote rename origin upstream
git remote add origin https://github.com/<you>/<your-site>.git
git push -u origin main
```

If you started from a zip:

```sh
git init -b main
git add -A
git commit -m "Start from Gloss"
git remote add origin https://github.com/<you>/<your-site>.git
git push -u origin main
```

Drafts (`draft: true`) are left out of the built site but stay in the repository. Keep the repository private if a draft must not be seen.

## Cloudflare Workers

Connect the repository with Workers Builds. There is no output-directory setting and no framework adapter.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `pnpm build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Build variable | `NODE_VERSION` = `22` |

`wrangler.jsonc` is an assets-only Worker: `name` is `birdnav-news`, `assets.directory` is `./dist`, and there is no `main`. That file is what stops Workers Builds from injecting `@astrojs/cloudflare` and prerendering. Do not add the adapter. `output` stays `static`. Leave `SITE_URL` unset so canonical URLs stay on `https://birdnav.com`.

Preview builds (every branch other than `main`) run `npx wrangler preview`. That command requires a `previews` block in `wrangler.jsonc`. The block is empty: assets and compatibility stay at the top level, and `npx wrangler deploy` on `main` is unchanged.

The deployed site is `https://birdnav-news.<account-subdomain>.workers.dev/news/`. `/news/`, `/news/rss.xml` and `/news/feed.json` are files under `dist/news/`. `dist/news/404.html` is the nearest 404 page. See `README.md` for the nginx `proxy_pass`, `Host` and SNI: all three must be that workers.dev host, and `proxy_pass` must not strip `/news`.

## Vercel

Import the repository. Astro is detected: build `pnpm build`, output `dist`. A new project is private by default and answers with an SSO redirect until you attach a domain or make it public in the project settings.

## Netlify

Import the repository. Build `pnpm build`, publish `dist`. Netlify reads `pnpm-workspace.yaml` and offers a monorepo build command; the default works as it stands.

## GitHub Pages

A project site is served from `/<repo>/`, so set `base: '/<repo>/'` in `astro.config.mjs` as well as `site.url`; a custom domain needs neither. Build with the same commands in an action and publish `dist`.

## CI

`.github/workflows/ci.yml` runs on every push to `main` and every pull request: `pnpm check`, `pnpm lint`, `pnpm check:contrast`, `pnpm test`, `pnpm build`, then Lighthouse and a link check over the built site.

The Lighthouse thresholds and pages are in `lighthouserc.cjs`: mobile, 95 or better on all four categories. The page list filters itself against `dist/`, so deleting a demo post drops it from the run instead of failing it; add your own pages as you write them. The link check walks internal links only.

`pnpm test` checks the margin-note and mark plugins and the word counts. If you edit `src/lib/gloss-plugin.ts`, it is the quickest way to know the notes still land in the right place.
