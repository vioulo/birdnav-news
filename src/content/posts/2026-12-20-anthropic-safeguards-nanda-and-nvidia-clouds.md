---
title: "Anthropic 将限制 Claude 协助预训练研究、谷歌研究员 Neel Nanda 辞职警告「AI 切尔诺贝利」，以及英伟达要求云厂商核查下游租户"
description: "Anthropic 联合创始人 Sam McCandlish 宣布，从下一个 Opus 模型起，Claude 将拒绝协助大语言模型预训练研究；谷歌 DeepMind 可解释性团队负责人 Neel Nanda 辞职，警告业界可能引发「AI 切尔诺贝利」，随后加入 METR；CNBC 看到的文件显示，英伟达要求 AI 云厂商核查下游客户并报告出口管制违规；微软把关键产品迁移到后量子加密的目标从 2029 年提前到 2027 年底；王毅在世界人工智能合作组织理事会首次全会上呼吁避免无节制的发展和竞争；OpenAI 称其模型在 28 小时内把 Etched 芯片上的 Kimi-K3 内核优化到性能上限估计值的 97%；FAA 一名空管员向国会提交举报，称 AI 系统 SMART 仓促上线增加了飞行风险。"
date: 2026-12-20
tags:
  - AI
  - 政策
  - 芯片
  - 安全
type: digest
note: "实验室给对外模型踩刹车，安全研究者离职，芯片出口合规继续向下游延伸"
---

周末的科技新闻，主线仍是「AI 发展该不该放慢」。Anthropic 宣布从下一个 Opus 模型起，限制 Claude 协助大语言模型预训练研究，同时承认内部研究模型不受这些限制。谷歌 DeepMind 可解释性团队负责人 Neel Nanda 辞职，警告业界可能引发「AI 切尔诺贝利」。芯片出口这边，英伟达把合规责任继续往下游推，要求 AI 云厂商核查租用算力的最终用户。微软则把关键产品迁移到后量子加密的目标提前了两年。

## 今日要闻

- **Anthropic 将从下一个 Opus 模型起，阻止 Claude 协助大语言模型预训练研究。** Anthropic 联合创始人、负责任扩展官 Sam McCandlish 12 月 18 日发文称，公司正在扩大对 Claude 用于 AI 研究的限制：从下一个 Opus 模型开始，将阻止涉及大语言模型预训练的研究，范围包括预训练数据、分词器、模型架构、优化器和扩展规律，且不限模型规模。下一个 Opus 模型大多不会阻止强化学习（RL）和内核（kernel）相关工作，但公司预计未来模型会增加更多限制，可能包括 RL。拦截会对用户可见；在应用中，被拦截的工作会自动回退到较早的 Claude 模型，API 开发者可以选择启用。McCandlish 还说，自 11 月发布 Claude Fable 5.2 以来，公司已对公开发布模型的训练方式做了针对性调整，以放慢每个新模型在大语言模型研发上的进步速度；这两项措施都是为了不让这些模型在这一领域大幅超过 Claude Opus 5.5。他承认内部研究模型没有这些限制，理由是内部发现的「算力倍增」算法可以由公司自行保管和测试。他还写道，公司把下一次重大预训练推迟了至少六周，主要是为了改进模型权重安全和一致性。（来源：[Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)、[路透社](https://www.reuters.com/business/anthropic-expands-claude-safeguards-block-pretraining-research-2026-12-19/)）

- **谷歌 DeepMind 可解释性团队负责人 Neel Nanda 辞职，警告业界可能引发「AI 切尔诺贝利」。** 据《卫报》12 月 18 日报道，谷歌 DeepMind 机械可解释性团队负责人、主任研究科学家（staff research scientist）Neel Nanda 已于周四离开谷歌，他 2023 年加入该公司。Nanda 说：「业界更应该担心的是，他们会引发某种 AI 切尔诺贝利」，也就是一次重大事件，让公众舆论和监管态度进一步大幅转向反对。他说自己辞职，是因为「整个行业正在光天化日之下做一件非常冒险的事，所有人都看得见，但世界还没有充分作出反应」，并强调自己并不认同「末日论者」。他近期更担心的是 AI 智能体失控，可能瞄准电网等关键基础设施。他表示自己支持给 AI 发展「定速」，而不是无限期暂停；他已加入 AI 风险评估机构 METR。谷歌拒绝对他的辞职及其说法置评。《卫报》还提到，此前 Anthropic 研究员 Jacob Coxon 辞职时警告 AI 可能在十年内毁灭人类，杰弗里·辛顿 2023 年也因类似原因离开谷歌。（来源：[《卫报》](https://www.theguardian.com/technology/2026/dec/18/google-ai-researcher-resigns-slowdown)）

- **英伟达要求 AI 云厂商核查下游客户，并报告已知或疑似的出口管制违规。** CNBC 12 月 18 日报道，它看到的合规文件显示，英伟达要求被称为 neocloud 的 AI 算力提供商，不仅尽职调查直接客户，还要核查通过直接客户获得算力的下游实体，保留相关记录，并在英伟达要求时提供；云厂商还须把发现的以及潜在的出口管制违规报告给英伟达。这些文件是在美国 11 月 19 日出台限制中国实体远程访问高端美国 AI 加速器的规定之后发给 neocloud 的。两名知情人士告诉 CNBC，额外的合规要求预计会导致部分英伟达芯片交付延迟。报道回顾，黄仁勋 12 月 3 日在参议院银行委员会听证会上承认，他现在认为确有英伟达芯片被走私进入中国，但芯片离开英伟达之后很难追踪，并说泄漏「发生在我们客户的客户的客户那一层」。英伟达拒绝置评。这与本站 12 月 18 日报道的、英伟达拟对海外 Vera Rubin 芯片保留所有权并分成的做法不同：前者针对远程访问，后者针对硬件转售和物理转运。（来源：[CNBC](https://www.cnbc.com/2026/12/18/nvidia-ai-cloud-compliance.html)）

- **微软把关键产品迁移到后量子加密的目标，从 2029 年提前到 2027 年底。** 微软 12 月 18 日表示，将关键产品和服务迁移到混合加密（含后量子加密）的目标提前两年，从 2029 年改为 2027 年底。公司称，这一调整是因为前沿 AI 实验室近期的发现表明，AI 正在加快对当今密码学背后数学问题的研究。微软鼓励各机构现在就开始规划，摸清自己在哪里使用密码学，并更新依赖这些系统的软件。本站 12 月初曾报道，美国政府和多家科技公司呼吁加快后量子加密迁移。（来源：[微软](https://news.microsoft.com/microsoft-responds/2026/12/18/microsoft-responds-to-ai-advances-with-an-accelerated-post-quantum-cryptography-timeline/)、[CNBC](https://www.cnbc.com/2026/12/18/microsoft-post-quantum-cryptography.html)）

- **王毅在世界人工智能合作组织理事会首次全会上，呼吁避免无节制的发展和竞争。** 中国外交部长王毅 12 月 19 日在上海出席世界人工智能合作组织（WAICO）理事会首次全体会议并致辞。据外交部发布的英文稿，他提出四点：团结应成为新常态，明确反对把 AI 用作制造「硅幕」的工具；互利应是主线；安全和可控应是压舱石，合作组织应重视 AI 可能引发的各类内生和衍生风险，共同建立 AI 安全的政策框架和技术护栏，「避免无节制的发展和竞争」；能力建设应是助推器。他还说，中国政府将支持成员国部署和训练主权大模型，并优先提供融资支持和 AI 培训机会。（来源：[中国外交部](https://www.fmprc.gov.cn/eng/wjbzhd/202612/t20261219_12082985.html)）

- **OpenAI 称其模型在 28 小时内，把 Etched 芯片上的 Kimi-K3 内核优化到性能上限估计值的 97%。** OpenAI 12 月 18 日发布与芯片公司 Etched 的合作结果：在获得 Etched 编程模型和架构的文档后，其模型从零写出数值准确的 Kimi-K3 Gated MLA 内核，并在 28 小时内优化到 roofline 的 97%。Roofline 是根据硬件算力和内存带宽上限估算的性能天花板。Etched 的架构和编程环境不在这些模型的训练数据中。OpenAI 还说，在专家和 AI 智能体已经优化过的 Kimi-K3-2.8T 实现基础上，其模型用 30 小时把每颗芯片的预填充吞吐量提高了 14.2%；对 DeepSeek-V3.1 671B，解码性能在并发 C=1、C=16 和 C=256 下分别提高 27%、49% 和 116%。（来源：[OpenAI](https://openai.com/index/faster-inference-with-etched/)）

- **FAA 一名空管员向国会举报，称 AI 系统 SMART 仓促上线，增加了飞行风险。** 据 TechCrunch 12 月 19 日报道，美国联邦航空管理局空中交通管制员 Michael Rejent 近日向国会提交举报披露，称 AI 工具 SMART 系统「仓促整合」，让同事「困惑和沮丧」。披露称，今年秋天发生多起 SMART 的建议与当地专家建议相矛盾的事件。他的律师写道，他并不否认 SMART 可能「有潜在益处」，但认为其「仓促实施方式正在给一线空管员造成更大困惑和额外工作，从而增加对飞行公众的风险」。TechCrunch 援引《纽约时报》称，FAA 局长 Bryan Bedford 一直在推动让 AI 承担部分空管职责，包括监管高空飞行的飞机。（来源：[TechCrunch](https://techcrunch.com/2026/12/19/faa-whistleblower-says-ai-rollout-is-leaving-air-traffic-controllers-confused-and-frustrated/)、[NPR](https://www.npr.org/2026/12/18/nx-s1-6082261/faa-whistleblower-ai-safety-risk)）
