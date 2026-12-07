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

- **代码与技术文档**：采用 [MIT 许可证](LICENSE)，基于 [Gloss](https://astro.build/themes/details/gloss/)（[源码](https://github.com/ondelva/astro-theme-gloss)），保留原作者声明和页脚署名。
- **原创文章**：采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，允许署名转载、改编和商业使用；转载时注明作者、原文链接、许可证及修改情况。
- **BirdNav 名称、Logo 和品牌资源**：保留权利，不随代码和文章授权；部署自己的站点时请替换。
- **第三方引用与资源**：遵循各自授权，见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。

具体范围与例外见 [CONTENT-LICENSE.md](CONTENT-LICENSE.md)，CC BY 4.0 全文见 [licenses/CC-BY-4.0.txt](licenses/CC-BY-4.0.txt)。以上声明不撤销此前已有效授予的权利。
