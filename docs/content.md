# Content formatting

For filenames, frontmatter, and a digest example, see [文章写作](writing.md). This guide covers the Markdown and MDX body syntax supported by BirdNav News.

## Margin notes

Use ordinary Markdown footnotes:

```md
The result needs independent verification.[^source]

[^source]: Link to the source and explain any limitations here.
```

Notes appear beside the first referencing paragraph on wide screens and below it on mobile. Repeated references reuse the same number without duplicating the note. Notes longer than 200 characters use small print; links, emphasis, and inline code are supported.

Set `gloss.marginNotes: false` in `src/config.ts` to use ordinary footnotes instead.

## Marks and rumors

```md
This is ==highlighted==, and this is ++underlined in pencil++.

- 【传言】An unverified claim, followed by its source.
```

Marks work within plain text and do not cross links, emphasis, code, or formulas. `【传言】` is ordinary text at the start of a title or paragraph, including list items; it remains visible in feeds.

## Math

Use `$…$` for inline math and `$$…$$` on separate lines for display math. Chemical equations use mhchem, for example `$\ce{2H2 + O2 -> 2H2O}$`.

KaTeX renders at build time; only posts containing math load its stylesheet. Math also works in notes. Escape literal dollar signs as `\$` so prices are not interpreted as formulas.

## Images and captions

Store images in `src/content/posts/images/` and use relative Markdown links. Images are optimized at build time. An italic paragraph immediately after an image becomes its caption.

```md
![Describe the image for readers who cannot see it](./images/example.jpg)

_Image caption and source._
```

Replace the example path with an actual image. Always provide meaningful alt text.

## Quotes and lists

Start the last paragraph of a blockquote with an em dash to render it as an attribution:

```md
> Quoted passage.
>
> — Source or author
```

Ordinary lists, tables, fenced code blocks, and task lists (`- [ ]`, `- [x]`) are supported.

## Standalone pages

Use `src/pages/about.md` as a template, with `layout: ../layouts/Page.astro` in frontmatter. Margin notes work there too. Add navigation links in `nav.header` in `src/config.ts`; see [Customization](customization.md).

## Article reading layout

Long article titles use a relaxed line height. Articles with multiple second- or third-level headings include a collapsible table of contents; headings link to their existing anchors. Long news list items have extra separation, and a trailing `（来源：[Source](https://example.com)）` is rendered as a smaller source line with its link intact. Inline citations followed by more prose are unchanged. The article footer links back to the archive.
