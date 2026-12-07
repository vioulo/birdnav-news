# BirdNav News

[birdnav.com/news](https://birdnav.com/news/) 的静态新闻站，使用 Astro 构建，支持每日摘要、长文、RSS 和 JSON Feed。

静态资源部署到 Cloudflare Workers，通过 BirdNav 的 nginx 提供访问。

## 本地开发

需要 Node.js 22.12 或更新版本、pnpm 10.34.5（版本由 `package.json` 固定）。

```sh
corepack enable
pnpm install
pnpm dev
```

打开 <http://localhost:4321/news/>。

### 构建与预览

```sh
pnpm build
pnpm preview
```

构建产物位于 `dist/news/`，部署目录为 `dist/`。构建还会生成根路径跳转，以及用于缓存和 Feed 类型的 `dist/_headers`。本地预览同样访问 `/news/`；`pnpm preview` 不读取 `_headers`。

### 检查

```sh
pnpm check           # Astro 类型检查
pnpm lint            # 代码规范
pnpm test            # 页边注、字数、日期与文件名规则
pnpm check:contrast  # 颜色对比度
```

## 文档

- [文章写作](docs/writing.md)：文件命名、字段、摘要示例。
- [Feed](docs/feed.md)：RSS、JSON Feed 地址与格式。
- [部署](docs/deploy.md)：Cloudflare Workers、nginx 代理和页面缓存。
- [排版说明](docs/content.md)：页边注、标记、公式和图片。
- [主题定制](docs/customization.md)：站点配置与样式。

## 许可

基于 [Gloss](https://astro.build/themes/details/gloss/)（[源码](https://github.com/ondelva/astro-theme-gloss)），采用 [MIT 许可证](LICENSE)，保留页脚署名。第三方内容见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。
