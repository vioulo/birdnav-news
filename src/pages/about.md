---
layout: ../layouts/Page.astro
title: 关于
description: BirdNav 新闻是 birdnav.com/news 上的静态新闻页，刊登每日摘要和偶尔的长文。
---

这里是 BirdNav 新闻。每天一篇摘要，偶尔一篇单独的长文。[^where]

摘要通常分三块：人工智能与新技术、科技传闻与预测、值得一看的 Polymarket 市场。传闻会写成传闻。标题里带「示例」的文章是占位，用来看版式，不是新闻。

可以用 [RSS](/news/rss.xml) 或 [JSON](/news/feed.json) 订阅。JSON 里每条都有 `type`：`digest` 是每日摘要，`article` 是长文。

[^where]: 页面在 Cloudflare Workers 上以静态文件发布，再由 BirdNav 自己的服务器转到 /news/。
