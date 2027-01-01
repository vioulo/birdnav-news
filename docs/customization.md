# Customization

Use `src/config.ts` for site settings. For post fields and body syntax, see [文章写作](writing.md) and [Content formatting](content.md). Hosting and caching are covered in [部署](deploy.md).

## Configuration reference

| Setting in `src/config.ts` | Purpose                                                                                |
| -------------------------- | -------------------------------------------------------------------------------------- |
| `site`                     | Name, description, origin URL, locale, author, default social image                    |
| `nav.header`               | Header links as `{ label, href }`; `/posts/` becomes `/news/posts/`                    |
| `seo`                      | Title template, social handle, structured-data owner                                   |
| `gloss.intro`              | Home opening line; supports `==highlight==` and `++underline++`                        |
| `gloss.introNote`          | Short handwritten line; empty string hides it                                          |
| `gloss.homePosts`          | Number of recent posts on the home page; currently 7                                   |
| `gloss.marginNotes`        | Margin notes when `true`, ordinary footnotes when `false`                              |
| `features.darkMode`        | Show the system/light/dark toggle; system preference still applies when hidden         |
| `features.newYearDecor`    | Seasonal greeting and ornaments. `false` turns them off. See below.                    |
| `newYear`                  | Greeting and handwritten lines for the seasonal banner                                 |
| `ui`                       | Interface labels, dates, reading time, navigation, and error-page copy                 |
| `analytics`                | Optional provider, ID, and self-hosted origin; `provider: null` disables the component |

Keep `site.url` as `https://birdnav.com`, without `/news`, and `site.locale` as `zh-CN`. Reader-facing copy is Simplified Chinese, except the site name, header navigation, intro note, 404 handwritten line, and margin-note labels, which stay English.

`ui.archive.title` is `News Archive`; `ui.archive.count` supplies the short English pencil-blue count line. Home and archive lists display full UTC dates as `YYYY-MM-DD`.

Analytics providers are `plausible` (ID: domain), `umami` (ID: website ID), or `ga4` (ID: `G-…`). `host` is an optional self-hosted origin for Plausible or Umami. Hosting providers may inject analytics independently.

## Styles

| File                                 | Edit here for                                              |
| ------------------------------------ | ---------------------------------------------------------- |
| `src/styles/theme.css`               | Colour and width overrides, Chinese typography adjustments |
| `src/styles/gloss.css`               | Article body, marks, notes, captions, quote attributions   |
| `astro.config.mjs`                   | Self-hosted webfonts and system fallback lists             |
| `src/components/common/Footer.astro` | Footer layout; keep the MIT license and Gloss credit       |

Override tokens in `theme.css`; leave `tokens.css` unchanged. Main tokens are `--primary`, `--primary-hover`, `--mark`, `--background`, `--foreground`, `--muted`, `--content-width`, `--margin-width`, and `--margin-gap`. Use `light-dark(<light>, <dark>)` for both colour modes. Keep `--radius: 0`.

The pencil underline is an SVG in `--hand-line` in `gloss.css`. When changing `--primary`, update both SVG stroke colours as well; the SVG cannot read the colour variable.

The three Latin webfonts are Gelasio (`--font-body`), Geist (`--font-heading`), and Caveat (`--font-hand`). Chinese text uses installed serif, sans-serif, and kai/serif fallback faces. Keep the `font-size-adjust: none` override in `theme.css` to avoid enlarging Chinese glyphs.

## Icons and social image

Replace `public/favicon.ico`, `public/favicon.png`, `public/apple-touch-icon.png`, or `public/og-default.png` as needed. The default social image is 1200×630. Links in the page head already include `/news`.

## Verification

Run `pnpm check && pnpm build`. After colour changes, also run `pnpm check:contrast`; after changes in `src/lib/`, run `pnpm test`. Inspect layout and colour changes on a long post at 360px and at least 1280px, including margin notes and both colour modes. The development styleguide is at `/news/styleguide`.

## New Year decorations

When `features.newYearDecor` is `true`, a short greeting sits above the header from 31 December through 20 February, Beijing time. The dates are read in the browser, so a cached build still turns the ornaments on and off on the right day. 31 December through 20 January: `{year} 新年快乐`. 21 January through 5 February: `新春快乐`. 6–19 February: `春节快乐`. 20 February: `元宵快乐`. In 2027 the Spring Festival lines also say `丁未羊年`. Light hanging lanterns appear in the page corners from 80rem up. Set `features.newYearDecor` to `false` to hide all of it. The markup lives in `src/components/common/NewYearDecor.astro`, the styles in `src/styles/new-year.css`, and the date window in `src/lib/new-year.ts`.

## Archive month filter

The archive heading includes an expandable filter with the latest six calendar months (including the current month, in Asia/Shanghai) and a native month picker. Month pages use `/news/posts/YYYY/MM/`, reuse the post list, and exclude drafts. Empty months show a message. The picker covers the oldest published month or the last six months, whichever starts earlier, through the current or latest published month. Recent links and pages work without JavaScript; the picker uses a small navigation script. Month routes and recent shortcuts update at build time.

`site.mainSiteName` labels the main-site links. `seo.jsonLd` identifies the publisher at `site.url`; News has its own WebSite identity and article breadcrumbs. Keep the publisher identifier aligned with the main-site structured data.

`site.brand` labels the header wordmark: BirdNav links to `site.url` with a pencil-blue background and a separate green upward triangle below its lower left; News links to the News home page in the UI face. Hovering or focusing BirdNav moves the steady green triangle along a curve to the left edge, pointing left. After 700ms, the blue background alternates between the primary and hover shades every 700ms (a 1.4-second cycle); the text stays unchanged. Reduced-motion mode keeps the triangle and background still. `--brand-green` in `theme.css` controls this cue. `nav.header` contains Archive and About. The footer keeps the theme credit aligned to the right, wrapping onto its own line on narrow screens.
