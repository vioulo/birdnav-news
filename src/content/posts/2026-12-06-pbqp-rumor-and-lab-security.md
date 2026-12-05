---
title: "每日汇总：P=BQP 传言、AI 实验室安保，以及台积电亚利桑那"
description: "一条未经证实的「OpenAI 证明 P=BQP」传言叠加加密担忧，比特币一度跌破 4.2 万美元，OpenAI 随即否认；《金融时报》称 Anthropic 与 OpenAI 的安保不足以抵御国家级黑客；Anthropic 公开预训练损失曲线；阿里开源 Qwen4-35B-A3B；台积电亚利桑那第五期动工。"
date: 2026-12-06
tags:
  - AI
  - 加密
  - 芯片
type: digest
note: "加密余震、实验室安保与芯片投资"
---

本周的加密警报还在发酵。北京时间 12 月 5 日凌晨，一条「OpenAI 已向美国情报界披露 P=BQP 证明」的传言在 X 上疯传，比特币随后在半小时内急跌，一度跌破 4.2 万美元；OpenAI 首席研究官很快出面否认。[^bqp]同一天，《金融时报》报道 Anthropic 和 OpenAI 的安保水平不足以抵御国家级黑客，Anthropic 则公开了自家的预训练损失曲线，回应 OpenAI 上月提出的「为前沿进展定速」的倡议。芯片方面，台积电在凤凰城为亚利桑那园区第五期动工，SK 海力士旗下 Solidigm 则放弃了纽约州的 450 亿美元工厂计划。

## 今日要闻

- **「OpenAI 证明 P=BQP」传言引发比特币闪崩，OpenAI 否认。** 美东时间 12 月 4 日下午（北京时间 5 日 03:54），投资人 Martin Shkreli 在 X 上转发其运营的 Godel Terminal 的标题，称 OpenAI 已向情报界披露 P=BQP，并称「大多数密码学将受影响」，只注明消息来自「消息人士」，没有给出任何证据。（来源：[Shkreli 的 X 帖子](https://x.com/MartinShkreli/status/2128941103760220336)）据《Bitcoin Magazine》，当晚比特币在约 35 分钟内从 4.81 万美元附近跌向 4.2 万美元，单日跌幅约 13%，为近三年低点；24 小时内加密货币头寸爆仓逾 36 亿美元，其中约 23.6 亿美元集中在一个小时内。报道同时指出，暂无证据表明这条传言就是暴跌的直接导火索：当天美国 11 月非农就业意外减少 6000 人，纳斯达克指数下跌 2.4%。（来源：[Bitcoin Magazine](https://bitcoinmagazine.com/markets/bitcoin-price-flash-crash-42000)）

  OpenAI 科学家 Dan Roberts 当晚在 X 上回应：「可以确认我们没有这个结果。」随后，OpenAI 首席研究官 Mark Chen 写道：「OpenAI 没有证明 P=BQP。这条传言不应掩盖美国政府关于加快迁移到后量子密码的指引，首先从关键系统开始。我们正在与其他实验室和美国政府合作，负责任地分享发现。」（来源：[Mark Chen 的 X 帖子](https://x.com/markchen90/status/2129032404861907422)、[Bitcoin Magazine](https://bitcoinmagazine.com/markets/bitcoin-price-flash-crash-42000)）

- **《金融时报》：Anthropic 与 OpenAI 的安保仍挡不住国家级黑客。** 据《金融时报》援引两位知情人士，按兰德公司（RAND）制定的五级 AI 模型权重安全标准，这两家前沿实验室目前处于第三级（SL-3）或略低于此水平；SL-3 足以防范网络犯罪团伙等非国家行为者，却不足以抵御具备高级能力的国家级攻击者。前白宫国家安全委员会官员 Brianna Rosen 对该报表示，两家公司「甚至还没有完全达到 SL-3」。报道还提到，Anthropic 在 8 月的风险报告中已承认，「老练的内部人员」和具备新型零日攻击链能力的国家级攻击者不在其现有防护范围内。（来源：[《金融时报》](https://www.ft.com/content/a44619d4-8c3f-4443-8c36-592be4814df3)）

  路透社随后报道，兰德公司表示该报道所指的似乎是其 8 月发布的模型权重安全研究；Anthropic 称，兰德的评估是在没有访问 Anthropic 系统的情况下做出的；OpenAI 未回复置评请求。同一篇路透社报道还转述《纽约时报》：美国官员怀疑，此前曝光的、涉及中情局（CIA）和联邦调查局（FBI）敏感网络的多起入侵，是与中国有关的黑客借助一款名为 Artex 的 AI 自动化攻击工具实施的。（来源：[路透社](https://www.reuters.com/legal/litigation/anthropic-openai-systems-vulnerable-chinese-state-hackers-ft-reports-2026-12-04/)）

- **Anthropic 公开预训练损失曲线，回应 OpenAI 的「定速」倡议。** 12 月 4 日，Anthropic 联合创始人兼首席科学官 Jared Kaplan 发文，回应 OpenAI 首席科学家 Jakub Pachocki 上月公开预训练损失趋势、并提议各实验室据此设定「共同上限」的做法，首次公开了 Anthropic 自己的预训练损失曲线。他写道：「鉴于我们对对齐问题的不确定性，我们必须避免在没有人类监督的情况下进行递归自我改进。」但他认为，单靠损失做上限有三个缺陷：它反映不了强化学习（RL）带来的能力提升、容易被操纵，而且只限制预训练会促使实验室转而加码 RL。文中还透露，Anthropic 今年发布的大多数 Claude 模型，包括推动能力前沿的模型，训练算力都低于 10²⁶ 次浮点运算。他主张定速机制应组合多种指标，并让外部评估者获得类似员工的访问权限，审核开发者的指标与承诺。（来源：[Anthropic 官方文章](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)）

- **阿里开源 Qwen4-35B-A3B：Qwen4 家族首个开放权重模型。** 阿里巴巴通义千问团队 12 月 4 日以 Apache 2.0 许可证在 Hugging Face 和 ModelScope 发布 Qwen4-35B-A3B。官方称这是原生多模态的混合专家（MoE）模型，总参数 350 亿、每 token 激活约 30 亿，原生支持 100 万 token 上下文，性能超过稠密的 Qwen3.8-27B，与约三倍体量的 Qwen3.8-Flash-Next 相当，量化后可在单张 GPU 上运行。Hugging Face 的技术博客按其口径统计，激活参数约 38 亿，算上约 205 亿的逐层 n-gram 嵌入参数后总计约 560 亿。阿里云百炼的 API 标价为每百万输入 token 0.06 美元、每百万输出 token 0.36 美元。（来源：[阿里云在 X 上的发布](https://x.com/alibaba_cloud/status/2128675474897338766)、[Hugging Face 技术博客](https://huggingface.co/blog/qwen4)、[阿里云模型文档](https://www.alibabacloud.com/help/en/model-studio/qwen4-35b-a3b)）

- **台积电亚利桑那第五期动工，投资总额说法不一。** 美东时间 12 月 4 日，特朗普出席台积电凤凰城园区第五期工程的动工仪式，称这是「全球力量与资源向美国的一次历史性转移」。AMD 首席执行官苏姿丰、苹果执行董事长库克、博通首席执行官陈福阳和高通首席执行官安蒙均到场；英伟达首席执行官黄仁勋缺席，公司称有其他高管出席。投资数字存在出入：路透社报道，台积电首席执行官魏哲家宣布再追加 1000 亿美元，使在美投资总额达到 3650 亿美元，亚利桑那园区将包括 12 座晶圆厂和先进封装厂；但美联社和《亚利桑那共和报》报道，台积电事后确认计划投资仍为 7 月公布的 2650 亿美元，特朗普在讲话中多次使用 3650 亿美元这一数字。（来源：[路透社](https://www.reuters.com/legal/government/trump-break-ground-tsmc-arizona-expansion-heart-us-chipmaking-push-2026-12-04/)、[美联社](https://apnews.com/article/trump-tsmc-arizona-jensen-huang-nvidia-66ca03be56e2b6c5606e1bb82b4d3b06)、[CNBC](https://www.cnbc.com/2026/12/04/tsmc-arizona-groundbreaking-trump-su.html)、[《亚利桑那共和报》](https://www.azcentral.com/story/news/politics/arizona/2026/12/04/trump-groundbreaking-tsmc-phoenix/93024628007/)）

- **SK 海力士旗下 Solidigm 放弃纽约州 450 亿美元 NAND 工厂计划。** Solidigm 已终止其在纽约州奥奈达县 Marcy Nanocenter 园区的选择权，原计划在此建设两座 NAND 闪存工厂，潜在投资约 450 亿美元。据路透社援引知情人士，Solidigm 曾把这座工厂与美国批准其向中国（大连）工厂出口设备挂钩，而出口审批迟迟未获通过是放弃计划的原因之一；纽约州州长发言人对此表示失望，并归咎于特朗普政府；Solidigm 称正在全球范围内评估选址。（来源：[路透社](https://www.reuters.com/business/media-telecom/sk-hynix-drops-45-billion-nand-factory-plan-upstate-new-york-sources-2026-12-04/)、[syracuse.com](https://www.syracuse.com/micron/2026/12/micron-competitor-walks-away-from-45-billion-deal-to-open-chipmaking-plants-near-utica.html)）

- 【传言】三星电子据报接近以约 150 亿美元收购数据中心冷却企业 Modexus。彭博社援引知情人士称，三星正就以现金收购美国数据中心冷却设备厂商 Modexus Solutions 进行深入谈判，交易最快可能下周宣布；若成交，将是韩国企业规模最大的海外并购，三星也将在与大金工业、LG 电子的竞争中占据有利位置。双方尚未正式宣布，交易仍可能生变。（来源：[彭博社](https://www.bloomberg.com/news/articles/2026-12-04/samsung-is-said-to-near-15-billion-deal-for-modexus-solutions)、[彭博社日文版](https://www.bloomberg.com/jp/news/articles/2026-12-05/TPK6OGT96OSG00)）

[^bqp]: P 与 BQP 是计算复杂性理论中的两类问题：P 指经典计算机能高效求解的问题，BQP 指量子计算机能高效求解的问题。若 P=BQP，意味着普通计算机也能高效完成量子计算机才能做到的事情，包括破解部分现用加密算法。目前没有任何公开证明。
