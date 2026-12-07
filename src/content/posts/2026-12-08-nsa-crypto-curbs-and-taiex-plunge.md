---
title: "NSA 拟管制 AI 密码研究、台股因英伟达暴跌 5%，以及 AI 智能体「上下文互通」联盟"
description: "路透社称 NSA 考虑要求 AI 密码研究人员持安全许可，OpenAI 与 Anthropic 发联合声明；英伟达复查台湾出货，台股创史上第四大单日点数跌幅；OpenAI、微软、英伟达、Notion 发起「可互通上下文」倡议；众议院公布英伟达总法律顾问证词；Slotkin 呼吁暂停前沿 AI；英伟达 Nemotron-Cascade 获 NeurIPS 最佳论文。"
date: 2026-12-08
tags:
  - AI
  - 加密
  - 芯片
  - 政策
type: digest
note: "密码管制、英伟达余波与智能体互通"
---

上周的加密警报正在从「赶紧迁移」转向「谁来管研究」：据路透社独家报道，美国国家安全局（NSA）正考虑对 AI 驱动的密码研究施加 1990 年代以来最严格的限制；此前一天，OpenAI 与 Anthropic 首次联合说明了它们发现的密码弱点。英伟达风波则外溢到供应链：公司称正在复查部分台湾出货，台股周一重挫 5.07%；众议院同日公布了英伟达总法律顾问的闭门证词。另一边，OpenAI、微软、英伟达和 Notion 宣布联手推动 AI 智能体之间的「上下文互通」。

## 今日要闻

- **路透社：NSA 考虑要求 AI 密码研究人员持政府安全许可。** 据路透社 12 月 6 日援引两位知情人士的独家报道，NSA 正在权衡对 AI 公司的 AI 密码研究施加全面限制，可能的规则包括：AI 行业中从事敏感密码工作的人员须持有美国政府颁发的安全许可（security clearance）；限制商业 AI 用户寻找密码算法弱点的能力；以及要求 AI 辅助破解密码的重大发现须先交 NSA 过目。消息人士称，NSA 已把拟议规则发给 AI 公司；Google、OpenAI 和 Anthropic 已应 NSA 要求暂停 AI 密码研究，其中 Google 的相关工作在 11 月基本停摆，Anthropic 自 10 月起处于搁置状态。路透社称，若真推行安全许可要求，这将是美国自 1990 年代试图管制强加密技术失败以来最严格的密码限制；该社无法确定这些提议是否会成为正式要求、如何执行或由哪个机构监管。（来源：[路透社](https://www.reuters.com/world/us-nsa-weighing-restrictions-ai-powered-cryptography-work-2026-12-06/)、[The Block](https://www.theblock.co/news/regulation/2026-12-06-nsa-weighs-restrictions-on-ai-powered-cryptography-research-as-google-openai-and-anthropic-pause-work-reuters-450823)）

  前一天（12 月 5 日），OpenAI 与 Anthropic 发表联合声明，首次确认两家研究人员在测试未发布模型时，分别发现了保护互联网的部分密码学中的弱点：「这些弱点存在于底层数学之中，并且一直存在」，不影响 NIST 后量子标准，也「不是对公众的直接威胁」，且与 Anthropic 近期的格密码论文无关。两家称已把自身系统的后量子迁移从「几年后」提前到 2027 年上半年，关键系统更早完成；同时不会公布发现方法和确切时间线。声明援引图灵奖得主 Shafi Goldwasser 的观点称，放慢正当研究并不能阻止对手做出类似发现。据 Decrypt，OpenAI 首席执行官 Sam Altman 在周日播出的 a16z 节目中则表示：「加密有点特殊，因为政府在这方面有非常强的利益。」（来源：[OpenAI 与 Anthropic 联合声明](https://openai.com/index/joint-statement-recent-advances-cryptography/)、[Decrypt](https://decrypt.co/384661/nsa-weighs-security-clearances-for-ai-cryptography-research-report)）

- **英伟达复查台湾出货，台股创史上第四大单日点数跌幅。** 12 月 7 日（周一），台湾加权指数下跌 2077.18 点、跌幅 5.07%，收于全日最低点 38,886.28 点，为史上第四大单日点数跌幅。台积电下跌 5.31%，收于 2140 元新台币，贡献约 960 点跌幅；台达电跌停，日月光投控跌 6.39%，鸿海跌 4.04%。导火索是英伟达在延迟提交季报的文件中表示，正在复查部分在台湾的受管制产品出货是否符合美国法规，以及相关的会计、财报和内控影响。台湾经济部周日确认，正配合美方调查先进 AI 服务器经第三地非法转运到中国的嫌疑。（来源：[中央社 Focus Taiwan](https://focustaiwan.tw/business/202612070013)、[Taipei Times](https://www.taipeitimes.com/News/biz/archives/2026/12/08/2003869051)、[彭博社](https://www.bloomberg.com/news/articles/2026-12-07/taiwan-stocks-tumble-5-as-nvidia-reviews-chip-shipments)）盛宝市场首席策略师 Charu Chanana 对彭博社表示：「英伟达风波正从公司特定的治理风险，演变为更广泛的供应链风险，这让台湾首当其冲。」彭博社还提到，TrendForce 上周把 2027 年全球 AI 服务器出货增速预测从 36% 下调至近 30%。（来源：[彭博社（经 Moneycontrol 转载）](https://www.moneycontrol.com/news/business/markets/taiwan-stocks-tumble-5-as-nvidia-reviews-chip-shipments-14097352.html)）

- **众议院公布英伟达总法律顾问闭门证词。** 12 月 7 日，众议院中国问题特设委员会主席 John Moolenaar 与外交事务委员会主席 Brian Mast 公布了英伟达总法律顾问 Tim Teter 12 月 2 日宣誓接受问询的完整记录。两位主席在声明中说，Teter 的回答「让我们对黄仁勋如何经营公司产生了更多疑问」，并称「英伟达是否维持了基本的出口管制合规体系」以及黄仁勋是否让公司为 Megaspeed 和 Alice Huang 采取不当行动，都存在「真实的疑问」。据路透社，Teter 在证词中表示，英伟达当初接纳云服务公司 Megaspeed 为新客户时，对方缺乏营收和股权结构并未引起高管的警觉。（来源：[众议院中国问题特设委员会](http://chinaselectcommittee.house.gov/media/press-releases/chairmen-moolenaar-and-mast-release-complete-transcript-of-nvidia-general-counsel-tim-teter-s-transcribed-interview)、[路透社](https://www.reuters.com/world/china/nvidia-lawyer-says-megaspeed-raised-no-red-flags-during-customer-review-2026-12-07/)）

- **OpenAI、微软、英伟达、Notion 发起「可互通上下文」倡议。** 四家公司 12 月 7 日发表公开信，承诺扩大对「可互通上下文」（Interoperable Context）标准的支持，让知识库、技能（skills）、插件、指令和文件可以在不同 AI 智能体之间复用，用户换工具时不必重新「教」一遍。信中写道：「凡是已有标准的，我们将采用并扩展；没有的，我们将随着 AI 发展共同制定。」它点名的现有基础包括 Model Context Protocol（MCP）、AGENTS.md、Agent Skills 和 Agent Plugins，并邀请其他公司加入工作组。信中同时表示，对话历史、记忆和个性化等内部状态可以合理地留在单个智能体或平台内，并不承诺可迁移。（来源：[The Verge](https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect)、[路透社](https://www.reuters.com/business/nvidia-openai-microsoft-form-consortium-make-ai-agents-interoperable-bloomberg-2026-12-07/)、[The Next Web](https://thenextweb.com/news/interoperable-context-letter-ai-agent-memories-private)）据 The Next Web，MCP 的创建者 Anthropic 不在这四家之中；路透社指出，Google 推动的是另一套 Agent2Agent 标准。

- **参议员 Slotkin 呼吁暂停前沿 AI 开发、数据中心建设和对华高端芯片销售。** 密歇根州民主党参议员 Elissa Slotkin 12 月 7 日公布其 AI 计划，呼吁立即暂停三件事：前沿 AI 模型开发与递归自我改进；在各州建立自身规范之前的数据中心建设；以及向中国出售美国最高性能的芯片。计划还包括仿照 1946 年原子能联合委员会，设立拥有完整立法权的两院、两党 AI 联合特设委员会，制定「AI 权利法案」，并设立独立监管机构「AI 安全署」（AISA）。她在声明中说：「我们必须给 AI 公司时间，建立必要的保障和控制，确保是人类在掌控 AI，而不是反过来。」（来源：[Slotkin 参议员办公室](https://www.slotkin.senate.gov/2026/12/07/slotkin-rolls-out-ai-plan-for-critical-ai-oversight-an-ai-bill-of-rights-and-corporate-accountability/)）她在接受《时代》周刊采访时表示，维护美国 AI 优势「最重要的一件事」，是「立即且有力地切断向中国政府出口英伟达芯片」。（来源：[《时代》周刊报道（经 DNYUZ 转载）](https://dnyuz.com/2026/12/07/exclusive-slotkin-calls-for-pause-on-advanced-ai-development-chip-sales-to-china/)）

- **英伟达 Nemotron-Cascade 获 NeurIPS 2026 主会场最佳论文。** NeurIPS 2026 本周在悉尼举行（另设亚特兰大和巴黎两个分会场），英伟达的论文《Nemotron-Cascade: Scaling Cascaded Reinforcement Learning for General-Purpose Reasoning Models》获得主会场最佳论文奖，英伟达研究员 Wei Ping 和 NVIDIA AI 官方账号均在 X 上确认。论文提出「级联强化学习」（Cascade RL）：在监督微调之后，按领域逐个进行强化学习，而不是把各领域的提示混在一起训练。作者报告称，其 14B 推理模型在 LiveCodeBench v5/v6 上超过 6710 亿参数的 DeepSeek-R1-0528，在 IOI 2025 上达到银牌水平；这些均为作者自报结果。（来源：[Wei Ping 的 X 帖子](https://x.com/_weiping/status/2129849449077956983)、[NVIDIA AI 的 X 帖子](https://x.com/NVIDIAAI/status/2130062704354492661)、[论文 arXiv 页面](https://arxiv.org/abs/2512.13607)、[Emergent](https://emergent.sh/news/nemotron-cascade-wins-neurips-best-paper-14b)）

- **中国拟限制 3D NAND 键合技术出口，或波及三星、SK 海力士与长江存储的专利交易。** 据 TrendForce 援引韩国《经济 Tribune》，中国商务部与科技部 10 月联合发布的《中国禁止出口限制出口技术目录》修订草案，拟把满足以下任一条件的 3D NAND 设计技术列入限制：存储密度不低于 8 Gb/mm²、I/O 速度不低于 1.5 Gbps，或采用晶圆键合技术。公开征求意见已于 11 月 15 日结束，目录尚未定稿。由于中国法规把专利许可视为技术出口，若规定生效，向外国公司许可相关专利将需政府批准；据日经报道，三星和 SK 海力士已通过交叉许可获得长江存储 Xtacking 部分专利，现有协议是否受影响尚不清楚。（来源：[TrendForce](https://www.trendforce.com/news/2026/12/07/news-china-weighs-3d-nand-bonding-tech-export-curbs-potentially-affecting-samsung-sk-hynixs-ymtc-patent-deals/)）

- 【传言】苹果据报讨论推出「AI 智能体 App Store」。彭博社 Mark Gurman 在 12 月 6 日的 Power On 通讯中写道，苹果内部讨论过为 AI 智能体建立 App Store；其中一种设想是用户下载 iPhone 应用时，自动安装其配套的 AI 智能体，类似如今应用附带的 iMessage 扩展。Gurman 认为这能让苹果在保留现有 App Store 商业模式的同时试水 AI 智能体；他还称软件主管 Craig Federighi 在内部反对从根本上重构 iOS。苹果未就此公开表态。（来源：[9to5Mac](https://9to5mac.com/2026/12/07/apple-has-discussed-creating-an-app-store-for-ai-agents-per-new-report/)、[The Verge](https://www.theverge.com/ai-artificial-intelligence/1051081/apple-ai-agent-app-store)）
