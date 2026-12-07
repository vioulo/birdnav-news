# 部署

## Cloudflare Workers

在 Workers Builds 中连接 `vioulo/birdnav-news`，设置：

| 设置     | 值                    |
| -------- | --------------------- |
| 生产分支 | `main`                |
| 构建命令 | `pnpm build`          |
| 部署命令 | `npx wrangler deploy` |
| 根目录   | `/`                   |
| 构建变量 | `NODE_VERSION=22`     |

使用仓库的 `wrangler.jsonc`，发布目录保持 `./dist`，不添加框架适配器。保留 `previews` 配置供非生产分支预览使用。`SITE_URL` 留空；如果安装时找不到 pnpm，增加 `PNPM_VERSION=10.34.5`。

部署后访问 `https://birdnav-news.<account-subdomain>.workers.dev/news/` 确认页面。后续推送到 `main` 自动部署。`birdnav.com` 保持现有主站配置，通过下面的 nginx 代理接入。

## nginx 代理

将所有 `<account-subdomain>` 替换为实际 Workers 子域。在 `http { }` 内、`server { }` 外添加连接池：

```nginx
upstream birdnav_news {
    server birdnav-news.<account-subdomain>.workers.dev:443;
    keepalive 16;
}
```

在 birdnav.com 的 `server { }` 中添加或替换新闻路径配置：

```nginx
location = /news {
    return 301 /news/;
}

location /news/ {
    proxy_pass https://birdnav_news;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_ssl_server_name on;
    proxy_ssl_name birdnav-news.<account-subdomain>.workers.dev;
    proxy_set_header Host birdnav-news.<account-subdomain>.workers.dev;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-Host $host;
}
```

`proxy_pass` 不加尾斜杠，保留 `/news/` 路径；`Host` 和 SNI 使用 Workers 主机名。保留源站 `Cache-Control`，移除新闻路径上对它的额外覆盖。

```sh
sudo nginx -t && sudo systemctl reload nginx
```

## 页面缓存

可见的站内导航和帖子链接自动预取 HTML。Workers 读取构建生成的 `dist/_headers`：

| 内容                                        | 缓存策略                              |
| ------------------------------------------- | ------------------------------------- |
| HTML 页面                                   | `public, max-age=60`                  |
| `/news/_astro/*` 中带哈希的 CSS、JS、字体等 | `public, max-age=31536000, immutable` |
| Feed、404                                   | 保持平台默认策略                      |

在 Cloudflare 的 **birdnav.com → Caching → Cache Rules** 新建规则，点击 **编辑表达式**，粘贴：

```text
(http.host eq "birdnav.com" and http.request.method in {"GET" "HEAD"} and http.request.uri.query eq "" and (http.request.uri.path eq "/news/" or starts_with(http.request.uri.path, "/news/posts/") or http.request.uri.path eq "/news/about/"))
```

设置并保存：

- Cache eligibility：**Eligible for cache**。
- Edge TTL：**Use cache-control header if present, bypass cache if not**。
- Browser TTL：**Respect origin**。
- 若其他规则会绕过该路径缓存，调整顺序，确保本规则生效。

连续请求几次验证：

```sh
curl -sS -D - -o /dev/null https://birdnav.com/news/
curl -sS -D - -o /dev/null https://birdnav.com/news/posts/
curl -sS -D - -o /dev/null https://birdnav.com/news/rss.xml
curl -sS -D - -o /dev/null https://birdnav.com/news/feed.json
```

HTML 应返回 `Cache-Control: public, max-age=60`，预热后预期出现 `CF-Cache-Status: HIT`。RSS 和 JSON Feed 应分别返回 `application/rss+xml`、`application/feed+json`。

内容更新可能延迟约一分钟。需要立即更新时，在 **Caching → Configuration → Purge Cache → Custom Purge** 清除受影响的首页、归档和文章 URL；浏览器已缓存的页面需强制刷新。

## Main-site search discovery

Serve a valid `/robots.txt` from the main-site repository or nginx. `/news/robots.txt` does not control the host. Preserve the main site's existing crawl rules and add:

```text
Sitemap: https://birdnav.com/news/sitemap-index.xml
```

Keep the main site's sitemap declaration too, if one exists. Submit the News sitemap to the domain's search-console property. News links back to the main site and uses `https://birdnav.com/#organization` for its publisher; use the same identifier in main-site structured data when updating that repository.
