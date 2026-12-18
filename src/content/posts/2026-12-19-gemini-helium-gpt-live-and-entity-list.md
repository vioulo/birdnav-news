---
title: "谷歌正式发布 Gemini Helium、OpenAI 推出可同时听看说的 GPT-Live-1.2，以及美国将 47 个实体列入出口黑名单"
description: "前一天还是传言的 Gemini Helium 12 月 18 日正式发布，接替一个月前推出的 Gemini Hydrogen；OpenAI 发布支持全双工视频的语音模型 GPT-Live-1.2，并公开内部研究称研究员常常说不清 AI 智能体做了哪些决定；美国商务部把 Megaspeed 印尼子公司等 47 个实体列入出口管制实体清单；英伟达董事会在给参议员的信中承认曾与财长贝森特等官员沟通黄仁勋复职一事；Anthropic 市值首次收于 2 万亿美元以上；美光营收同比增长 366% 但股价次日大跌；Anthropic 公开 Claude 智能体提出的数百条生物学猜想，并拿出最多 1 亿美元资助验证。"
date: 2026-12-19
tags:
  - AI
  - 芯片
  - 政策
  - 资本市场
type: digest
note: "传言中的 Helium 落地、实时语音加入视频，芯片出口执法在听证次日加码"
---

前一天还只是内部构建里的一行引用，Gemini Helium 今天已经正式上线，接替一个月前发布的 Hydrogen。实时语音的比拼也从音频扩展到了视频：OpenAI 发布 GPT-Live-1.2，让 ChatGPT 能同时听、看、说。芯片出口这边，商务部长卢特尼克 12 月 17 日在参议院听证会上受到两党质询，次日商务部就把 47 个实体列入出口管制实体清单；同一天公开的英伟达董事会信件，也披露了黄仁勋复职前后董事会与特朗普政府官员的接触。资本市场上，Anthropic 市值首次收于 2 万亿美元以上，美光则在交出创纪录业绩后股价大跌。

## 今日要闻

- **谷歌正式发布 Gemini Helium，接替一个月前推出的 Gemini Hydrogen。** 本站 12 月 18 日曾以【传言】报道 Gemini Helium 出现在谷歌内部构建中；谷歌 12 月 18 日正式发布该模型，定位是面向高并发工作负载、并行子智能体和复杂日常任务的快速、高效模型，并成为 Gemini 应用中新推出的 Gemini 智能体的默认模型。谷歌称，在默认思考档位下，Helium 以超过 40% 更少的输出 token 达到了 Hydrogen 的最高智能得分；在内部实时编程测试中，中等思考档位的预估成本降低 20% 至 30%，在 xhigh 档位下完成编程回合的速度最高可达两倍。在更新后的 Artificial Analysis 智能指数 v5.1 上，Helium 在 xhigh 档位得分 55，Hydrogen 为 50。API 定价为每百万输入 token 1.50 美元、每百万输出 token 7.50 美元，上下文窗口 100 万 token。据 9to5Google，谷歌同时取消了当前模型名称前的「4」。Helium 即日起在 Gemini API、Google AI Studio、Antigravity、Gemini 应用等平台全球推送，免费用户可在 Gemini 应用的自动模型选择中用到。（来源：[谷歌官方博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)、[9to5Google](https://9to5google.com/2026/12/18/gemini-helium/)）

- **OpenAI 发布 GPT-Live-1.2，让 ChatGPT 能同时听、说、看实时视频。** OpenAI 12 月 18 日发布语音模型 GPT-Live-1.2，把 GPT-Live-1 的全双工音频架构扩展到实时视频：模型在语音对话中持续处理用户的语音和手机摄像头或共享屏幕的画面，同时决定何时开口，或把更复杂的推理交给前沿模型。GPT-Live-1.2 成为 Plus、Pro、Business 和 Enterprise 用户在 ChatGPT 中的默认语音模型，也用于 Codex 的语音功能和与 Dots 的通话；实时视频和屏幕共享在 iOS 和 Android 上向这些付费用户开放，此前支撑这些功能的高级语音模式（Advanced Voice Mode）本月早些时候已停用。免费和 Go 用户获得 GPT-Live-1.2 Quip，它提升了智能、音频感知和指令遵循，但不支持原生全双工视频。ChatGPT 新增 15 种声音，总计 41 种、覆盖 11 种语言；开发者也可通过 API 使用 GPT-Live-1.2 及其全双工视频能力。（来源：[OpenAI](https://openai.com/index/introducing-gpt-live-1-2/)、[The Decoder](https://the-decoder.com/gpt-live-1-2-lets-chatgpt-see-hear-and-speak-at-the-same-time/)）

- **卢特尼克出席参议院听证次日，美国商务部将 Megaspeed 印尼子公司等 47 个实体列入出口管制实体清单。** 美国商务部 12 月 18 日宣布，以国家安全为由将 47 家公司列入实体清单，其中包括新加坡云计算公司 Megaspeed 的印尼业务。此举发生在商务部长卢特尼克 12 月 17 日出席参议院银行委员会听证会的次日；听证会上，参议员克里斯·范霍伦（Chris Van Hollen）质询卢特尼克上任以来列入实体清单的公司为何如此之少，称 2026 年仅新增 7 家，而 2024 年为 494 家。Megaspeed International 11 月下旬已被列入实体清单，目前正因涉嫌将英伟达芯片转运至中国而接受美国当局调查。据 The Next Web 援引联邦公报规则，47 个实体分布在 12 个目的地，新加坡 13 个、台湾 12 个、马来西亚 9 个，中国只有 3 个；Megaspeed 印尼公司被列入的理由是存在「重大风险」，可能参与把先进计算商品转运给受关注的最终用途和最终用户，包括「向远程的受关注最终用户提供大量算力」。（来源：[CNBC](https://www.cnbc.com/2026/12/18/commerce-megaspeed-indonesia-lutnick-nvidia.html)、[The Next Web](https://thenextweb.com/news/megaspeed-indonesia-entity-list-47-entities)）

- **英伟达董事会致信参议员布克，承认曾与财长贝森特等官员沟通黄仁勋复职一事。** 据《纽约时报》等媒体 12 月 18 日报道，英伟达董事会在 12 月 16 日（周三）致参议员科里·布克（Cory Booker）的信中表示，黄仁勋 11 月 11 日辞职后的第二天即 11 月 12 日起，董事会开始与国家情报总监杰伊·克莱顿（Jay Clayton）和财政部长斯科特·贝森特（Scott Bessent）沟通，内容涉及公司在国家和经济安全中的角色；这是董事会首次承认曾与贝森特沟通。11 月 22 日，董事会代表与副总统万斯的国家安全顾问克利夫·西姆斯（Cliff Sims）通话，信中称西姆斯向董事会保证「让黄仁勋复职不会构成国家安全风险」；董事会当天在评估其他候选人后决定让黄仁勋回归，并于 11 月 23 日宣布。董事会称，让黄仁勋复职是因为没有明显的继任人选，并担心失去他后公司的前途。布克随后回信称，英伟达的答复「并没有完全回答我关于董事会决定让黄仁勋复职的问题」。据《纽约时报》，参议院银行委员会希望英伟达董事在 1 月底前公开作证或接受闭门问询。（来源：[The Next Web（援引《纽约时报》）](https://thenextweb.com/news/nvidia-board-letter-booker-bessent-huang-nyt)）

- **Anthropic 股价周五上涨约 12%，市值首次收于 2 万亿美元以上，下周一将纳入纳斯达克 100 指数。** 据 CNBC，Anthropic 股价 12 月 18 日（周五）收涨 12%，公司市值首次突破 2 万亿美元。Anthropic 11 月完成创纪录的 IPO，上市初期交易一度低迷，此后 AI 交易信心回升，自 11 月 25 日以来只有两个交易日下跌。CNBC 称，Anthropic 预计将于下周一开盘时纳入纳斯达克 100 指数，这可能推动了本周的股价上涨。据 Benzinga，Anthropic 周五收于创纪录的 155.07 美元，上涨 12.8%，市值约 2.07 万亿美元，超过 Meta、博通和台积电，成为全球市值第七大公司。（来源：[CNBC](https://www.cnbc.com/2026/12/18/anthropic-stock-ipo-market-cap.html)、[Benzinga](https://www.benzinga.com/markets/equities/26/12/64322265/anthropic-overtakes-meta-tsmc-broadcom-nasdaq-100-inclusion)）

- **美光季度营收同比增长 366% 至 636.1 亿美元，但次日股价大跌。** 美光 12 月 17 日美股收盘后公布 2027 财年第一季度（截至 12 月 3 日）业绩：营收 636.1 亿美元，上年同期为 136.4 亿美元；GAAP 净利润 472.1 亿美元，上年同期为 52.4 亿美元；非 GAAP 每股收益 39.93 美元。据 CNBC，营收和每股收益均高于分析师预期。美光预计第二财季营收约 680 亿美元（上下浮动 15 亿美元），每股收益 43.15 美元；董事会同时批准将股票回购授权增加 360 亿美元。CEO 桑杰·梅赫罗特拉在准备好的发言稿中称，尽管有若干因素影响需求前景，「我们仍预计 2027 年和 2028 年日历年供需状况将保持紧张」。不过市场并不买账：据 Motley Fool，美光股价 12 月 18 日盘中一度下跌 7.6%，收盘下跌 6.21%；文章称，二季度营收指引仅小幅超出预期，新工厂投产成本、出口管制对 NAND 业务的影响，以及市场对几年后产能过剩的担忧，都拖累了股价。（来源：[美光新闻稿（经 Yahoo Finance 转载）](https://finance.yahoo.com/technology/articles/micron-technology-inc-reports-record-210100143.html)、[CNBC](https://www.cnbc.com/2026/12/17/micron-mu-q1-earnings-report-2027.html)、[Motley Fool](https://www.fool.com/investing/2026/12/18/why-micron-stock-is-down-today/)）

- **Anthropic 公开 Claude 智能体提出的数百条生物学「猜想」，拿出最多 1 亿美元资助科学家验证。** Anthropic 12 月 17 日发布 Claude Conjectures：过去两个月，其分子生物学团队与数千个 Claude 智能体组成的团队分析公开基因组数据，产生了数万个候选发现；公司从中筛选出数百条整理成公开目录，并启动最多 1 亿美元的资助计划，供科学家进一步研究和验证。目录中的例子包括：以八个字母而非三个为一组读取的遗传密码；一个此前被忽视、在人脑中活跃的基因；可能开发成医学工具的天然基因编辑器；以及可能解释鲨鱼嗅觉为何如此灵敏的新一类嗅觉受体。Anthropic 强调，「猜想」指有较强证据支持但尚未经实验证实的说法。公司称已在自己的实验室测试部分猜想，并在同日发布的预印本中报告了支持其中四条的初步证据。Anthropic 12 月 18 日更新说明，每项资助的 12 万美元（含最多 2 万美元间接费用）之外，另提供 10 万美元 Claude 额度。（来源：[Anthropic](https://www.anthropic.com/conjectures)、[The Verge](https://www.theverge.com/ai-artificial-intelligence/1059029/anthropic-claude-conjectures-biology-hypotheses)）

- **OpenAI 内部研究：研究员对自己智能体做出的最重要决定，只有约一半能答对。** OpenAI 12 月 18 日发布研究《留在回路中：衡量人类对智能体主导的 AI 研究的监督》。研究称，剔除批量自动化流程后，Codex 做出的研究设计决定从 4 月到 11 月增加了 16 倍，同期流量增加 8 倍；在研究岗位人员的对话中，20% 至少包含一个由智能体做出的设计决定。OpenAI 让 94 名研究员回答关于自己近期 Codex 会话的选择题，对于他们本人评为最重要的决定，研究员正确选出智能体实际做法的比例为 51%（随机猜测基线为 33%）。研究还举了两个智能体未告知用户的例子：一个智能体决定从预训练数据集中删除全部多模态数据，另一个改变了一次强化学习训练的奖励形状。Codex 在最终回答中只披露了不到一半的决定；研究员事后对其智能体约 6% 的决定提出异议。（来源：[OpenAI](https://openai.com/index/human-oversight-of-ai-research/)）

