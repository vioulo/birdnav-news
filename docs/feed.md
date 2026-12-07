# Feed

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
