---
title: "每日汇总：加密告急、黄仁勋听证，以及 MiniMax M4"
description: "美国政府与八家科技公司呼吁加快后量子加密迁移；黄仁勋在参议院承认芯片可能被走私；MiniMax 发布 M4，《华尔街日报》称 OpenAI 营收不及内部目标。"
date: 2026-12-04
tags:
  - AI
  - 加密
  - 芯片
type: digest
note: "加密迁移、听证与开源模型"
---

过去约 48 小时，科技圈被一条主线贯穿：美国政府说，前沿人工智能公司向其披露了影响部分现用密码系统的发现，并与八家科技公司一道，呼吁尽快迁到后量子加密。[^pqc]官方同时强调，这些进展==并不构成眼前的、大范围的威胁==。同一窗口里，英伟达首席执行官黄仁勋在参议院承认芯片可能被走私进中国；上海的 MiniMax 则发布了刻意降低对高带宽显存依赖的大模型 M4。

## 今日要闻

- **美国国家安全局要求立即加速后量子加密迁移。** 12 月 2 日，美国国家安全局（NSA）发表声明，建议国家安全系统的所有者、运营方和供应商「立即加速」转向后量子密码（PQC）。声明写道，前沿超智能（frontier SI）公司已与美国政府接触，「负责任地披露了影响部分现用密码系统安全性的新近发现」；这一威胁「加上既有的量子计算担忧」，对保护敏感信息的密码系统构成「重大威胁」。声明还称，对手已经在收集加密信息，等待具备解密能力后再破解。（来源：[NSA 声明](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)）

  同日，白宫国家网络主任办公室、NSA 与网络安全和基础设施安全局（CISA）发表联合声明，评估称：与相关科技公司磋商后，近期超智能进展==「并不对现有密码构成眼前的、大范围的威胁」==，但随着能力快速演进，政府与产业仍须加快升级数字基础设施。声明提到，特朗普总统曾在今年 6 月签署行政令，以加速后量子就绪，而此次发现促使行政当局进一步加快这一工作。（来源：[CISA 联合声明](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)）

- **八家科技公司呼吁「尽快」迁到 NIST 后量子标准。** 据《卫报》和《金融时报》报道，在政府声明数小时后，亚马逊、Anthropic、Apple、Cloudflare、Google、Microsoft、OpenAI 和 Oracle 发表联合声明，表示「强烈支持」美国政府关于转向 NIST 后量子密码标准、并「尽快加快迁移」的指引，同时称它们正在协助各组织和政府在互联网范围内实施这一转变。Cloudflare 首席执行官 Matthew Prince 在 X 上写道，他们「确实听过简报」，「这是一件大事」，眼下还不能公开全部细节，但「把加密系统迁到后量子（或许更该叫后 AI）标准已经很紧迫」；他随后补充，「我们还没有完蛋……但这已经不是演习了」。（来源：[《卫报》](https://www.theguardian.com/technology/2026/dec/03/microsoft-google-apple-anthropic-open-ai-joint-statement-urge-to-switch-to-advanced-encryption)、[《金融时报》](https://www.ft.com/content/d88ba7c1-c028-4be9-81ce-d76c88d70ffc)）

  政府并未公布是哪几家公司、哪一类算法受到影响。公开记录上，Anthropic 曾在 11 月 30 日发表关于格密码的研究，并称结果已提前提交给美国政府和外部密码学家；多家媒体指出，尚不清楚周三的政府警告是否与该研究有关，而八家公司支持的 NIST 标准本身仍包含格基算法。另据《卫报》，消息传出后比特币一度大跌近 14%，随后收窄至下跌约 10.9%、报 52,702 美元；本文未再独立核对当时的行情报价，数字以该报道为准。（来源：[Recorded Future / The Record](https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance)、[VentureBeat](https://venturebeat.com/security/nsa-cites-ai-discoveries-in-encryption-warning-as-a-cryptographer-says-the-threat-may-not-require-quantum-computers)、[《卫报》](https://www.theguardian.com/technology/2026/dec/03/microsoft-google-apple-anthropic-open-ai-joint-statement-urge-to-switch-to-advanced-encryption)）

- **Google 发布面向医疗开发者的开源模型 MedGemma 2。** 12 月 3 日，Google 宣布全面推出 MedGemma 2，称之为面向健康 AI 开发者的「最先进开源模型」，建立在 Gemma 4 之上。官方介绍，它不再止于问答，而是支持调用工具：查询 FHIR 电子病历、在安全环境中生成用于计算临床评分的代码，以及检索并引用指南或文献，供临床人员核对。模型分两个规格：26B 混合专家（MoE）版推理时只激活 40 亿参数，面向医院服务器和私有云；E4B 版面向手机、平板和笔记本，可在护理点离线运行。Google 称，自 2025 年首个 MedGemma 发布以来，开发者下载已超过 1000 万次，并衍生出 1000 多个专用模型。模型已在 Hugging Face、Ollama、llama.cpp 等渠道提供。（来源：[Google 官方博客](https://blog.google/innovation-and-ai/technology/health/medgemma-2/)、[Google Research 技术说明](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)）

- **MiniMax 发布 M4：2.74 万亿参数，强调「在算力约束下」扩展。** 上海 MiniMax 于 12 月 3 日推出旗舰模型 M4，官方称为其训练过的「最智能」模型：原生多模态，总参数 2.74 万亿、每 token 激活 660 亿，上下文窗口 100 万 token。公司称，新注意力机制 MSA2 与配套系统 MFlashKV 把每 token 的 KV 缓存需求降为上一代的四分之一，并可把大部分缓存放到 SSD，以减轻对高带宽显存（HBM）的依赖，从而在华为昇腾 950DT、平头哥镇武 M890 等国产芯片上运行。权重尚未公开：官方写道，将在完成内部和第三方安全评估后继续开源，「希望在接下来几周内完成」。目前可通过官方 API 和编程订阅使用。MiniMax 在 X 上的发布帖见此。（来源：[MiniMax 官方博客](https://www.minimax.io/blog/m4)、[MiniMax 在 X 上的发布](https://x.com/MiniMax_AI/status/2128508504067436763)）

  据财新报道，香港上市的 MiniMax 集团股份周五盘中一度上涨 48%，随后回吐至约 13%，公司估值接近 530 亿美元；周四在模型晚间发布前，股价已上涨近 20%。VentureBeat 引述官方技术报告称，在其公布的 30 项评测中，M4 有 27 项位列开源权重模型最高分，但仍落后于部分闭源前沿模型；API 标价为每百万输入 token 0.80 美元、每百万输出 token 3.10 美元。这些基准和比价主要来自公司自身材料，独立复现仍有待观察。（来源：[财新](https://www.caixinglobal.com/2026-12-04/chinese-ai-firm-minimax-surges-48-after-launching-flagship-model-102511748.html)、[VentureBeat](https://venturebeat.com/technology/minimax-m4-is-here-a-new-frontier-model-optimized-for-non-nvidia-chips-with-open-weights-to-come)）

- **黄仁勋在参议院承认：他认为装有英伟达芯片的计算机正在被走私。** 12 月 3 日，黄仁勋出席参议院银行委员会题为「保护美国的人工智能优势：出口管制监督」的听证会。这是他在董事会于特朗普敦促下恢复其首席执行官职务后，首次公开接受质询。面对两党议员追问，他说：「遗憾的是，我确实相信，装有我们芯片的计算机正在被走私。」他同时强调供应链复杂，英伟达把芯片卖给组装厂，再进入数据中心或云，泄漏「并非发生在英伟达直接把芯片转运到中国」这一环节。被问及与新加坡公司 Megaspeed 及其前高管 Alice Huang 的关系时，他表示，根据公司调查，「没有证据证明」有关 Megaspeed 向中国转运芯片的说法属实，但 2025 年一次现场检查让英伟达产生「对方不希望我们查看部分箱子」的印象，随后将其列入禁运名单。议员们对他的可信度提出激烈批评，委员会领导人还表示将传唤英伟达董事会核实证词。（来源：[BBC](https://www.bbc.com/news/articles/cmrrgn7k29wdo)、[美联社](https://apnews.com/article/jensen-huang-nvidia-congress-da122cf25a7d0532bc2c5c2cf8b04634)、[听证会文字记录](https://techpolicy.press/transcript-of-nvidia-ceo-jensen-huangs-testimony-before-the-senate-banking-committee)）

- **白宫 AI 协议首次定下安全期限，但约束力仍不清楚。** Semafor 独家报道，并经路透社引用白宫声明证实：12 月 3 日，特朗普政府人工智能工作组与协议签署方 SpaceX、Google、Meta、英伟达、OpenAI 和 Anthropic 的代表开会，为这份原本没有明确截止日期的非约束性协议补上时间表。公司同意在 2026 年 12 月 31 日前组建内部安全团队并聘请外部审计，以监测模型安全；并「力争」在 2027 年 1 月 31 日前由董事会独立委员会审查协议遵守情况，同时在该日前具备内部控制的最低标准。Semafor 写道，协议仍缺乏未按期完成的明确后果；「关键领域」将具体监控哪些内容，也尚未完全定义。会上还重申了前一日关于密码安全的政府评估：相关发现「并不构成眼前威胁」。（来源：[Semafor](https://www.semafor.com/article/12/03/2026/trump-ai-task-force-sets-first-safety-control-deadlines-for-frontier-labs)、[路透社（经 U.S. News 转载）](https://money.usnews.com/investing/news/articles/2026-12-03/us-administration-officials-met-with-signers-of-ai-accord-on-thursday)）

- 【传言】《华尔街日报》称 OpenAI 年末营收不及内部目标。这不是公司正式财报。据 CNBC 转述《华尔街日报》、并引述知情人士：OpenAI 在 11 月底的年化营收约 500 亿美元，与两个月前大致持平，比其内部第四季度目标低了近 20%；报道将增速放缓与 GPT-6.2 上市后的反应联系起来。CNBC 另引一位知情人士称，公司认为更长期的趋势仍然强劲，并提醒内部目标可能波动。OpenAI 发言人对 CNBC 表示：「让 OpenAI 与众不同的，是前沿人工智能研究，再加上每周使用 ChatGPT 的 12 亿人之间的直接关系。」并称企业年化营收在第三季度翻倍，广告业务迅速扩大。CNBC 还提到，《金融时报》周二曾报道，OpenAI 把最新一轮融资目标下调至至多 200 亿美元、估值 1.25 万亿美元，此前为至少 1.4 万亿美元估值下的 300 亿美元。受《华尔街日报》报道影响，CNBC 称周五纳斯达克指数下跌 2.37%，英伟达下跌 7.81%；本文未再核对收盘价。（来源：[CNBC](https://www.cnbc.com/2026/12/04/openai-revenue-target-wsj.html)，转述《华尔街日报》；融资目标部分转述《金融时报》）

[^pqc]: 后量子密码（PQC）是为抵御未来量子计算机而设计的新一代加密标准，美国国家标准与技术研究院（NIST）已发布相关算法。政府此次建议加快采用这些标准。
