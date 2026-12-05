# BirdNav News

birdnav.com 的新闻页。静态站点，基于 [Gloss](https://astro.build/themes/details/gloss/)（源码 [ondelva/astro-theme-gloss](https://github.com/ondelva/astro-theme-gloss)，MIT，见 `LICENSE`）。页脚保留主题署名。站点语言是简体中文。

构建结果放到 Cloudflare Workers（只发静态资源，没有适配器，也没有 SSR），再由 BirdNav 自己的 nginx 反代到 `https://birdnav.com/news/`。主站仓库 `vioulo/birdnav` 不用改。

## 本地开发

需要 Node.js 22.12 或更新（`.nvmrc` 写的是 `22`，`package.json` 的 `engines` 要求 `>=22.12.0`），以及 pnpm 10.34.5。仓库用 `packageManager` 钉死了版本，Corepack 会自己切换。

```sh
corepack enable
pnpm install
pnpm dev
```

开发服务器在 <http://localhost:4321/news/>。注意带 `/news`，打开根路径看不到站点。

```sh
pnpm build    # 等价于 npm run build，输出在 dist/news/，并写 dist/index.html 跳转到 /news/
pnpm preview  # http://localhost:4321/news/
pnpm check    # 类型
pnpm test     # 页边注、字数、文件名规则
```

## 文章怎么写

自动写稿只往 `src/content/posts/` 里加文件。一篇文章一个 Markdown 文件，文件名必须是：

```text
src/content/posts/YYYY-MM-DD-slug.md
```

- `YYYY-MM-DD` 必须和 frontmatter 里的 `date` 同一天。
- `slug` 只用小写英文字母、数字和连字符，例如 `2026-12-04-sample-digest.md`。不要用中文、空格或下划线。
- 这个目录里不要放别的 `.md`（包括 README）。图片可以放在旁边，但不要放会被当成文章的 Markdown。
- `draft: true` 的稿子仍要过校验，只是不会出现在页面和 feed 里。

构建会校验全部 frontmatter。缺字段、类型不对、多出来的键、文件名不合规则，**构建直接失败**。不要靠默认值把写错的稿子放出去。

### Frontmatter

必须是 YAML，键只允许下面这些。`type` 用英文枚举，页面上会显示成中文。

| 字段 | 必须 | 规则 |
| --- | --- | --- |
| `title` | 是 | 非空字符串。页面标题、列表、feed 都用它。 |
| `description` | 是 | 非空字符串。标题下的斜体摘要，也是 RSS 的 description 和 JSON 的 summary。 |
| `date` | 是 | 只写日期：`2026-12-04`。不要写时分和时区。按 UTC 的这一天排序，并要和文件名一致。 |
| `tags` | 是 | 字符串数组。可以是 `[]`。数组里不能有空字符串。页面上原样显示，没有标签归档页（Gloss 免费版不做 topics）。 |
| `type` | 是 | 只能是 `digest`（每日摘要）或 `article`（单独长文）。 |
| `updated` | 否 | 同样只写 `YYYY-MM-DD`。有的话，标题下会多一个「更新于」。 |
| `note` | 否 | 1 到 60 个字符。列表里标题下的一行手写体旁注。 |
| `ogImage` | 否 | 文章用的社交图，相对这篇文章的路径。不写就用站点默认图。 |
| `draft` | 否 | 布尔值，默认 `false`。`true` 时整站和两个 feed 都省略它。 |

每日摘要：

```md
---
title: "2026-12-05 摘要"
description: "一句话说明今天这几条在说什么。"
date: 2026-12-05
tags:
  - AI
type: digest
note: "每天一篇"
---

开场一段。需要旁注时用 Markdown 脚注。[^src]

## 新闻

- 一条动态，并写上来源。（来源：[出处名称](https://example.com/news)）

## 传闻

- 【传言】一条尚未证实的消息，并写上来源。（来源：[出处名称](https://example.com/rumor)）

[^src]: 脚注会出现在页边。短注用手写体，很长的注会改成小号印刷体。
```

传闻写在条目前，用 `【传言】` 起头。这是正文里的文字，不是 frontmatter 字段；没有样式时也照常显示。

长文把 `type` 写成 `article`，正文自定结构。正文里的站内链接要自己带 `/news`，例如 `/news/posts/2026-12-04-sample-digest/`。以 `/` 开头但没有 `/news` 的地址不会自动补前缀。

仓库里的 `2026-12-04-sample-digest.md` 标题带「示例」，内容全是占位，链接指向 example.com。正式摘要开始之后，把它改成 `draft: true` 或删掉。

`==高亮==` 和 `++下划线++` 是主题的记号，可以用。数学公式用 `$...$`。

## Feed

已发布、且不是 draft 的文章，新的在前：

- RSS：`https://birdnav.com/news/rss.xml`
- JSON Feed 1.1：`https://birdnav.com/news/feed.json`

JSON 里每条除了标准字段，还有扩展字段 `type`（`digest` 或 `article`）。`content_text` 是 Markdown 原文。不认识 `type` 的阅读器会忽略它。

```json
{
  "version": "https://jsonfeed.org/version/1.1",
  "title": "BirdNav News",
  "home_page_url": "https://birdnav.com/news/",
  "feed_url": "https://birdnav.com/news/feed.json",
  "language": "zh-CN",
  "items": [
    {
      "id": "https://birdnav.com/news/posts/2026-12-04-sample-digest/",
      "url": "https://birdnav.com/news/posts/2026-12-04-sample-digest/",
      "title": "【示例】每日摘要版式预览",
      "summary": "用来预览版式的占位摘要，不是真实新闻。",
      "content_text": "……Markdown 原文……",
      "date_published": "2026-12-04T00:00:00.000Z",
      "tags": ["示例", "占位"],
      "type": "digest"
    }
  ]
}
```

RSS 是 RSS 2.0。`category` 是标签。每条还有 `<birdnav:type>digest</birdnav:type>`（命名空间 `https://birdnav.com/ns/news`）。

## 构建

```sh
pnpm build
```

`astro build` 是静态输出（`output: 'static'`），没有服务端运行时。产物在 `dist/news/`（首页是 `dist/news/index.html`，样式在 `dist/news/_astro/`）。构建结束时会额外写：

- `dist/_redirects`：把站点根路径 `/` 转到 `/news/`（301）。Workers 静态资源会读这个文件
- `dist/_headers`：给 RSS 和 JSON 标上正确的 Content-Type
- `dist/index.html`：同样的跳转，给不读 `_redirects` 的预览用

检查产物时，HTML 里的样式、脚本、首页和 feed 链接都应该以 `/news/` 开头。

## Cloudflare Workers

用 Workers Builds 把仓库 `vioulo/birdnav-news` 连到一个 Worker。仓库根目录的 `wrangler.jsonc` 声明这是只含静态资源的 Worker：名字 `birdnav-news`，`assets.directory` 是 `./dist`，没有 `main`。有这份配置时，构建不会自动安装 `@astrojs/cloudflare`，也不会用适配器做 prerender。不要加任何适配器。`astro.config.mjs` 保持 `output: 'static'`。

`main` 以外的分支会跑预览命令 `npx wrangler preview`。Wrangler 要求配置里有 `previews` 块，所以 `wrangler.jsonc` 里放了一个空的 `previews`。资源目录和兼容日期仍写在顶层。生产部署命令不变。

在控制台 **Settings → Build** 填：

| 设置 | 值 |
| --- | --- |
| 生产分支 | `main` |
| 构建命令 | `pnpm build` |
| 部署命令 | `npx wrangler deploy` |
| 根目录 | `/` |
| 构建变量 | `NODE_VERSION` = `22` |

Workers 没有 Pages 那种「构建输出目录」。资源从哪来只看 `wrangler.jsonc` 的 `assets.directory`（`./dist`）。不要改成 `dist/news`：`dist/news/index.html` 才会出现在 `https://birdnav-news.<account-subdomain>.workers.dev/news/`。改成 `dist/news` 的话，文件会跑到网站根上，而 HTML 里的链接仍指向 `/news/`，样式会全部 404。

`/news/`、`/news/rss.xml`、`/news/feed.json` 分别对应 `dist/news/index.html`、`dist/news/rss.xml`、`dist/news/feed.json`。找不到的路径用最近的 `404.html`（构建产物是 `dist/news/404.html`）。

不要设置 `SITE_URL`。不设的时候，规范链接、sitemap 和 feed 都用 `https://birdnav.com`。如果一定要设，只写源站 `https://birdnav.com`，不要带 `/news`。

pnpm 版本写在 `package.json` 的 `packageManager` 里（10.34.5），旁边有 `pnpm-lock.yaml`。构建命令本身不要再跑一遍 install。`wrangler` 是 devDependency，`npx wrangler deploy` 用的是锁文件里的版本。如果安装步骤找不到 pnpm，加环境变量 `PNPM_VERSION=10.34.5`。

部署完成后先打开 `https://birdnav-news.<account-subdomain>.workers.dev/news/`，确认示例文章、`/news/rss.xml` 和 `/news/feed.json`。`<account-subdomain>` 是这个 Cloudflare 账号的 workers.dev 子域。

不要把 `birdnav.com` 绑成这个 Worker 的自定义域。主域名已经指到现有源站，绑上去会和主站抢整个主机名。新闻页只通过下面的 nginx 反代进来。

## `/news` 怎么对应

Astro 的 `base: '/news'` 会把页面、样式、脚本、RSS、JSON、sitemap 的 URL 都写成 `/news/...`。这些 URL 在 birdnav.com 和 `*.workers.dev` 上必须指向同一条路径，所以构建时把文件放进 `dist/news/`，而不是放进 `dist/` 再在 nginx 里剥掉前缀。

因此 nginx **原样转发** `/news/...`，不要在 `proxy_pass` 末尾加斜杠。末尾斜杠会把 `/news` 从路径里拿掉，Worker 上就找不到文件了。

`Host` 和 TLS 的 SNI 都必须是 `birdnav-news.<account-subdomain>.workers.dev`。证书签的是这个名字，Worker 也靠它认站点。如果 `Host` 仍是 `birdnav.com`，Worker 会找不到站点。

把下面这段放进 birdnav.com 现有的 `server { }`，和原来的 `location /` 并列。把 `<account-subdomain>` 换成账号的 workers.dev 子域。

```nginx
# 无尾斜杠时先补上，否则进不了下面的 location。
location = /news {
    return 301 /news/;
}

# 路径原样转到 Worker。proxy_pass 不要写路径、不要加尾斜杠。
location /news/ {
    proxy_pass https://birdnav-news.<account-subdomain>.workers.dev;
    proxy_http_version 1.1;
    proxy_ssl_server_name on;
    proxy_ssl_name birdnav-news.<account-subdomain>.workers.dev;
    proxy_set_header Host birdnav-news.<account-subdomain>.workers.dev;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-Host $host;
}
```

不要写成这样：

```nginx
proxy_pass https://birdnav-news.<account-subdomain>.workers.dev/;  # 尾斜杠会剥掉 /news
proxy_set_header Host $host;                                       # Host 会变成 birdnav.com
```

改完后 `nginx -t`，再 reload。然后看这四个地址：

- `https://birdnav.com/news/`
- `https://birdnav.com/news/posts/2026-12-04-sample-digest/`
- `https://birdnav.com/news/rss.xml`
- `https://birdnav.com/news/feed.json`

## 上线时要自己做的事

1. 合并这个改动。
2. 在 Cloudflare Workers Builds 建项目并连上本仓库，按上面的表填构建命令、部署命令和 `NODE_VERSION=22`。
3. 打开 `https://birdnav-news.<account-subdomain>.workers.dev/news/`，确认示例页和两个 feed。
4. 把 nginx 片段里的 `<account-subdomain>` 换成上一步的子域，放进 birdnav.com 的 server，reload。
5. 不要给这个 Worker 绑定 `birdnav.com`。
6. 每天的摘要：新增 `src/content/posts/YYYY-MM-DD-slug.md`，推到 `main`。Workers Builds 会自己重建。
7. 正式稿开始之后，把示例文设成 `draft: true` 或删除。

## 主题

界面字体是 Gloss 自带的 Gelasio、Geist、Caveat（仅拉丁字母）。中文按字符回退到系统字体：正文宋体（Songti SC、SimSun、Noto Serif SC、思源宋体），界面黑体（苹方、微软雅黑、Noto Sans SC），旁注楷体（楷体、Kaiti SC）。这些中文字体不打进仓库。日期用 `zh-CN`，例如 2026年12月4日。

许可证是 MIT，版权在 ondelva。`THIRD-PARTY-NOTICES.md` 记录字体和其它第三方内容。
