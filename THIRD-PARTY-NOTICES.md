# Third-Party Notices

This theme bundles the following third-party assets. Each is used under its own license.
Update this file whenever an asset is added or removed.

| Asset   | Type                  | Source                                    | License | Notice / attribution                                        |
| ------- | --------------------- | ----------------------------------------- | ------- | ----------------------------------------------------------- |
| Gelasio | Font                  | https://fonts.google.com/specimen/Gelasio | OFL 1.1 | Copyright The Gelasio Project Authors                       |
| Geist   | Font                  | https://fonts.google.com/specimen/Geist   | OFL 1.1 | Copyright The Geist Project Authors                         |
| KaTeX   | Math rendering, fonts | https://katex.org                         | MIT     | Copyright (c) 2013-2020 Khan Academy and other contributors |
| Caveat  | Font                  | https://fonts.google.com/specimen/Caveat  | OFL 1.1 | Copyright The Caveat Project Authors                        |

The faces are served by the Astro fontsource provider at build time (`fonts` in
`astro.config.mjs`), latin subset.

The pencil underline is drawn for this theme. The favicon (`public/favicon.ico`,
`public/favicon.png`) is the icon linked from https://birdnav.com/.
`public/apple-touch-icon.png` is the same mark, resized from that site's logo.

Chinese text is not a bundled webfont. Pages use the system CJK faces named in
`astro.config.mjs` (Songti SC, PingFang SC, Microsoft YaHei, Noto, Source Han, and
similar). Those fonts are not copied into this repository.

The default social card (`public/og-default.png`) was replaced for BirdNav. It is
generated for this site and is not the theme's original card.

Sample posts shipped with the theme were removed. The one post in
`src/content/posts/` is a labeled placeholder, not news.
