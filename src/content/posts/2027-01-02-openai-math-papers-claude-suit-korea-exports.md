---
title: "OpenAI 一次公开 55 篇 AI 数学论文、Claude 用户就 Umber Finch 起诉 Anthropic，以及韩国年出口首破万亿美元"
description: "OpenAI 在 GitHub 数学仓库公开由未发布内部模型撰写的 55 篇论文，涉及 Navier–Stokes 方程、宇宙监督和广义黎曼猜想，尚无同行评审；Claude 用户就 Umber Finch 设备检测对 Anthropic 提起集体诉讼；Claude 自 1 月 1 日起在加州、科罗拉多州和纽约州对部分新用户做年龄核验；Arcee 开源 Neo-Flash 和 Neo-Lite 两款基础模型；韩国 2026 年出口达 11931 亿美元，半导体增长 208%；DDR5 合约价一年多来首次下跌；英伟达股价 2026 年下跌约 28%。"
date: 2027-01-02
tags:
  - AI
  - 芯片
  - 隐私
  - 开源
type: digest
---

跨年这一天，OpenAI 把一批由内部模型写成的数学论文推上 GitHub，声称回答了流体、黑洞和素数方面的几个著名难题，但目前还没有任何一篇经过同行评审。Anthropic 则在隐私风波之外又迎来集体诉讼。市场方面，韩国交出创纪录的全年出口成绩单，内存价格却开始松动，英伟达以多年来最差的年度表现收官。

## 今日要闻

- **OpenAI 公开 55 篇由未发布内部模型撰写的数学论文，涉及 Navier–Stokes、宇宙监督和广义黎曼猜想，尚无同行评审。** 据 The File 报道，OpenAI 在其 GitHub 公开数学仓库中合并了一次更新（美国东部时间 12 月 31 日 17:34，即北京时间 1 月 1 日 6:34），改动超过 9.4 万个文件。Kingy AI 统计，新增论文共 55 篇，分四组：牛顿引力 5 篇，称六体及以上系统在一组正测度的初始条件下可在有限时间内逃逸到无穷远；宇宙监督 6 篇，称弱、强宇宙监督假设在真空中都可能失效；无外力 Navier–Stokes 5 篇，称光滑的三维流动在没有外部推动的情况下也会出现爆破；「算术张量曲线」39 篇，声称证明了数域上一般线性群的广义黎曼猜想、广义 Ramanujan 猜想和主要 Langlands 对应。OpenAI 称这些论文由「一个未具名的 OpenAI 内部模型」生成，应被视为「原始研究数据，而非打磨好的学术论文」，部分未形式化的结果「可能有问题」；其 Lean 形式化证明目录中相关条目的审阅状态标为「unchecked」，Kingy AI 统计 55 篇中有 27 篇在该目录中有条目。Kingy AI 称，MIT 数学家 Andrew Sutherland 1 月 1 日报告，OpenAI 给出的 11 个数论形式化挑战的 88 项检查全部通过，但他没有判断这些形式化陈述是否覆盖论文的全部主张。截至发稿，两家媒体均未找到外部数学家对这些证明的正式审阅意见。
  （来源：[OpenAI 数学仓库 PR #12](https://github.com/openai/math/pull/12)、[The File](https://thefile.news/story/openai-navier-stokes-cosmic-censorship-riemann-claims-dec31)、[Kingy AI](https://kingy.ai/blog/openai-new-years-eve-math-papers/)）

- **Claude 用户就 Umber Finch 设备检测对 Anthropic 提起集体诉讼。** Tom's Hardware 12 月 31 日报道，来自得克萨斯州的 Ryan Boswell 和密歇根州的 James Downey 由 Hall Attorneys 和 Cutter Law 代理，12 月 30 日在加州北区联邦法院对 Anthropic 提起拟议集体诉讼，起诉书长 56 页，依据加州、密歇根州和得州法律提出 11 项诉由，主要涉及侵犯隐私、隐瞒和违反诚信义务，并援引加州《综合计算机数据访问与欺诈法》。起诉书提出两个拟议类别，覆盖 12 月 15 日至 27 日期间受影响的 Claude Desktop 用户，包括免费用户。报道称，Anthropic 表示 Umber Finch 是一次「反欺诈测试」，涉及「不到 10%」的 Claude 账户，并承认相关代码「超出了测试所需范围」。CourtListener 显示，另一起针对同一事件的集体诉讼（Munaim v. Anthropic）于 12 月 31 日在同一法院立案。
  （来源：[Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/claude-users-sue-anthropic-over-hidden-umber-finch-scanning-software-that-functioned-as-spyware-proposed-classes-cover-free-pro-max-and-ultra-accounts-checked-between-december-15-and-27)、[CourtListener：Munaim v. Anthropic 起诉书](https://www.courtlistener.com/docket/75596242/1/munaim-v-anthropic-pbc/)）

- **Claude 自 1 月 1 日起在加州、科罗拉多州和纽约州对部分新用户做年龄核验。** Anthropic 在 Claude 帮助中心更新说明称，为应对加州、科罗拉多州和纽约州的新法规，自 2027 年 1 月 1 日起，在这三个州通过网页或桌面端新注册的部分用户，发送第一条消息前可能需要通过年龄检查。检查先由第三方年龄验证服务商 Persona 根据邮箱地址评估用户是否年满 18 岁；不够时会要求自拍，必要时再要求上传护照、驾照等政府证件照片。未通过检查的账户会被暂停使用，用户 24 小时内最多可重试三次，也可申请人工复核。
  （来源：[Claude 帮助中心](https://support.claude.com/en/articles/15171100-age-assurance-on-claude)）

- **Arcee 开源 Neo-Flash-Base 和 Neo-Lite-Base 两款超稀疏 MoE 基础模型。** Arcee AI 1 月 1 日发布第二代预训练模型的首批两款。Neo-Lite-Base 总参数 2060 亿，每个词元激活 40.7 亿参数，训练数据达 65 万亿词元，Arcee 称这是已公开的开放权重语言模型中最大的训练词元量。Neo-Flash-Base 是循环 Transformer，总参数 4260 亿，单次前向激活 70.4 亿参数，计入层循环后每词元激活 131.9 亿参数，用约 19 天在 18 万亿词元上完成训练；它对中间 24 层做三次循环，把等效深度从 48 层提高到 96 层。Neo-Flash 预训练数据中 40% 是代码，以 64K 上下文预训练，再用 3 万亿词元在 512K 上下文下做中期训练。Arcee 称，按其拟合的缩放曲线，新训练方案达到上一代 Trinity Large 的代码损失所需算力少 156 倍。
  （来源：[Arcee AI 博客](https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base)）

- **韩国 2026 年出口达 11931 亿美元，半导体出口增长 208%。** 据首尔经济日报报道，韩国产业通商部 1 月 1 日发布数据，2026 年出口同比增长 68.2%，达 11931 亿美元，创历史新高，比 2025 年创下的前纪录 7093 亿美元多出 4838 亿美元；贸易顺差达创纪录的 4048 亿美元。半导体全年出口 5342 亿美元，比上年的 1734 亿美元增长 208%，贡献了出口增量的约四分之三。12 月单月出口同比增长 103.3%，达 1413 亿美元，首次单月突破 1400 亿美元，其中半导体出口 744.5 亿美元，增长 258.5%。产业通商部估计，韩国出口规模将首次跃居全球第四，仅次于中国、美国和德国。
  （来源：[首尔经济日报](https://en.sedaily.com/economy/2027/01/01/koreas-2026-exports-hit-record-119-trillion-on-chip-boom)）

- **DDR5 合约价一年多来首次下跌，NAND 两个月跌超两成。** 首尔经济日报援引 DRAMeXchange 数据报道，12 月 DDR5 16Gb 芯片平均合约价为 46 美元，比 11 月的 51 美元下跌 9.8%；这一价格此前从 2025 年 4 月的 4.6 美元一路上涨到 51 美元，涨了约 11 倍。PC 用 DDR4 8Gb 的合约价 12 月持平于 28 美元，结束了此前连续 8 个月的上涨；NAND 闪存 11 月出现 23 个月来首次下跌后，两个月累计跌幅超过 20%。TrendForce 数据显示，PC 厂商的 DRAM 库存已从四季度初的 7 到 10 周增加到本月的 12 到 15 周，大小 PC 厂商都在与供应商谈判削减明年的采购量。
  （来源：[首尔经济日报](https://en.sedaily.com/business/2027/01/01/even-ddr5-prices-fall-10-percent-nand-drops-21-percent-in)）

- **英伟达股价 2026 年下跌约 28%，为 2022 年以来最差年度表现。** Investing.com 报道，英伟达 12 月 31 日收盘后全年跌幅约 28%，市值蒸发约 1.3 万亿美元，降至约 3.2 万亿美元；年初市值约 4.5 万亿美元，10 月一度创下 5.8 万亿美元的纪录。四季度股价跌幅超过 41%，背景包括涉及 CEO 黄仁勋的公司治理风波、监管审查加强，以及市场对 AI 支出可持续性的担忧。同期费城半导体指数上涨约 31%。与股价形成反差的是，英伟达最近一个季度营收同比翻倍多，达 1158 亿美元，净利润增长 105%，至 653 亿美元。MarketWatch 援引道琼斯市场数据称，英伟达全年跌幅超过 27%，并指出谷歌 TPU 等定制芯片带来的竞争是投资者的主要担忧之一。
  （来源：[Investing.com](https://www.investing.com/news/stock-market-news/nvidia-closes-2026-down-28-erases-13-trillion-in-value-5109100)、[MarketWatch（Morningstar 转载）](https://www.morningstar.com/news/marketwatch/20261231196/nvidias-stock-just-had-its-worst-year-since-2022-why-analysts-are-betting-on-a-big-2027-comeback)）
