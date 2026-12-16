---
title: "四州起诉 AI 巨头要求暂停高风险模型、谷歌为儿童版 Gemini 付 10 亿美元和解，以及 OpenAI 声称证明比尔猜想"
description: "肯塔基、新墨西哥、新罕布什尔和罗德岛四州联合起诉 OpenAI、Anthropic、谷歌、Meta、SpaceX 及阿里巴巴、DeepSeek，要求法院禁止在无独立监督下开发高风险 AI；谷歌同意支付创纪录的 10 亿美元与 FTC 和解儿童隐私指控；谷歌发布网络安全专用模型 Gemini Titanium；OpenAI 公布比尔猜想证明，MIT 学者复核 Lean 形式化证明全部通过；苹果与美光签约约 85 亿美元美国产内存；Anthropic 携手 Arm 推进让智能体操控硬件的 MHS 标准。"
date: 2026-12-17
tags:
  - AI
  - 政策
  - 安全
  - 芯片
type: digest
note: "AI 监管从国会走向法庭，网络安全与数学成为前沿模型的新战场"
---

美国州一级开始用诉讼给 AI 踩刹车：四个州的总检察长周三联合起诉中美七家 AI 公司，要求在独立监督到位之前禁止开发和发布「高风险 AI」。同一天，谷歌刚为把 Gemini 默认推给 13 岁以下儿童付出了 10 亿美元的代价，转身又发布了一款专攻网络攻防的前沿模型。数学这边，OpenAI 一周内第三次宣称拿下著名难题，这次是悬赏 100 万美元的比尔猜想。

## 今日要闻

- **四州联合起诉中美 AI 巨头，要求在独立监督到位前禁止开发和发布高风险模型。** 据路透和 CNN，肯塔基、新墨西哥、新罕布什尔和罗德岛四州总检察长组成的两党联盟，12 月 16 日在罗德岛联邦地区法院提起诉讼，被告包括 OpenAI、Anthropic、谷歌、Meta、SpaceX，以及中国的阿里巴巴和 DeepSeek 等公司。诉状不要求金钱赔偿，而是请求法院发布禁令：禁止这些公司在没有独立安全监督的情况下开发或发布高风险 AI 模型，直到独立监察方确认其「合理安全」；要求向独立第三方开放内部流程、阻止 AI 在几乎没有人参与的情况下通过「递归自我改进」扩展自身能力。据 CNN，各州还提出披露模型不良行为（包括向公众披露）的透明度要求，并主张把 10% 的算力投入安全研究、用于提升模型能力的算力不得超过 10%。诉状援引公共妨害法，并称这些公司从事的是「异常危险活动」（通常适用于处理炸药等「超危险」活动的法律概念），还写道：「被告显然认为，比意外引发 AI 末日更糟的，只有让对手先引发它。」诉状也承认监管可以通过立法实现，并提出法院禁令可在立法或监管机构建立相应保障后失效。OpenAI 发言人回应称，公司已通过加强安全与隔离措施、暂停训练或不发布未达安全标准的模型等方式回应了许多关切；Anthropic 表示同意 AI 需要强有力的政府监督和对最先进模型的独立评估要求，但不同意诉讼中的指控。（来源：[路透（经 Dawn 转载）](https://www.dawn.com/news/2051672)、[CNN](https://www.cnn.com/2026/12/16/business/states-sue-ai-companies)、[新罕布什尔州司法部](https://www.doj.nh.gov/news-and-media/new-hampshire-coalition-sue-require-safety-oversight-leading-ai-companies-stop)）

- **谷歌同意支付创纪录的 10 亿美元，和解 FTC 关于默认向儿童开放 Gemini 的指控。** 美国联邦贸易委员会（FTC）12 月 16 日宣布，谷歌将支付 10 亿美元，和解其违反《儿童在线隐私保护法》（COPPA）的指控，这是该规则下有史以来最高的罚款；路透称，此前纪录是美国司法部 8 月与 TikTok 达成的 4 亿美元和解。FTC 指控谷歌在未充分通知家长和学校、未取得家长同意的情况下，把 Gemini 聊天机器人以及嵌入谷歌搜索的 Gemini 聊天功能对 13 岁以下儿童默认开启，同时宣称家长可以控制孩子的使用。据《卫报》援引诉状，谷歌 2025 年 5 月「悄悄」为美国约 470 万名儿童默认开启 Gemini，其中超过 60 万名儿童与 Gemini 进行了对话。拟议命令要求谷歌为 13 岁以下用户提供不含 AI 聊天模式的搜索版本，并删除未经家长同意从儿童处收集的个人信息。谷歌教育业务副总裁 Chris Phillips 在博客中表示，未来几个月全球 K-12 学校管理员可选择不含 AI 概览、AI 模式和 Lens 的搜索版本，家长也可通过 Family Link 为孩子的账户这样设置。谷歌未承认相关指控。（来源：[FTC](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law)、[路透](https://www.reuters.com/business/google-pay-1-billion-let-schools-opt-out-ai-mode-ftc-settlement-2026-12-16/)、[《卫报》](https://www.theguardian.com/technology/2026/dec/16/google-ai-settlement-schools)）

- **谷歌发布首款网络安全专用前沿模型 Gemini Titanium，仅向经审核的合作方开放。** 谷歌 DeepMind 12 月 16 日发布 Gemini Titanium，称其为在网络防御上具备最先进性能的前沿模型，只通过新设立的 Fairwind Beacon 层级向经过额外审核的合作方开放，该层级面向关键基础设施防御和专业安全测试，采用 Fairwind 项目中最严格的安全控制。据 TechCrunch，Titanium 针对漏洞发现、漏洞利用、渗透测试、漏洞修补、恶意软件逆向、安全运营辅助和 AI 红队七类工作设计；谷歌称把模型交给五位安全研究人员和研究团队后，他们在 48 小时内发现了互联网关键系统中 100 多个零日漏洞，并称它在 WebExploitBench、SRE Bench、SEC-bench Pro 等基准上胜过 OpenAI 的 GPT Astra 和 Anthropic 的 Claude Fable。谷歌博客介绍，Chrome 安全团队用其测试 Chromium 代码库，Titanium 发现的已验证漏洞是同类竞品模型的 5 倍，其中包括 140 个此前未知的漏洞；在 Wiz 的 AI 渗透测试工具 Red Agent 中，它在一次运行里用 15 分钟完成一条从线索到完整绕过的攻击链，而此前在同一目标上 370 多个智能体小时没有发现任何严重问题。API 定价为每百万输入 token 6 美元、每百万输出 token 30 美元。（来源：[谷歌博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)、[TechCrunch](https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/)）

- **OpenAI 公布比尔猜想证明，MIT 数学家复核 Lean 形式化证明全部通过，但论文本身尚未经同行评审。** OpenAI 12 月 14 日在其公开数学仓库新增四篇署名仅为「OpenAI」的论文，主论文共 45 页，摘要开头写道「我们证明了比尔猜想」，由一个未公开名称的内部模型完成。比尔猜想断言：若 x^i + y^j = z^k 在正整数中成立且指数均不小于 3，则 x、y、z 必有公共素因子；指数全相等时即费马大定理，因此论文同时给出了费马大定理的一个新证明。美国数学会自 2013 年起为该猜想托管 100 万美元奖金。MIT 数学家 Andrew Sutherland 在其核验页面上记录，他借助 Claude Code 对随附的 Lean 形式化证明（925 个模块、约 17.6 万行代码）进行了构建和两套独立内核重放等检查，比尔猜想和费马大定理两个目标「每项检查都通过」，且只依赖 Lean 的三条标准公理。需要注意的是，OpenAI 自己说明 Lean 证明与主论文的证明思路不同；论文所依赖的关键不等式来自同批发布的另一篇未经评审的 OpenAI 预印本。按美国数学会规则，奖金只授予发表在受认可的同行评审期刊上、并在两年等待期后获得数学界普遍认可的解答。这是 OpenAI 模型一周内第三次宣称解决著名难题。（来源：[Sutherland 的核验页面（MIT）](https://math.mit.edu/~drew/beal/)、[AI Engineering 解读](https://getaibook.com/news/openai-claims-beal-conjecture-proof-mit-lean-checks-pass/)）

- **苹果与美光签约约 85 亿美元，为自研 5G 调制解调器采购美国本土生产的内存。** 苹果和美光 12 月 16 日宣布扩大合作，核心是为苹果自研 5G 蜂窝调制解调器开发配套内存，协议包含约 85 亿美元的直接财务承诺，用于采购美光弗吉尼亚州马纳萨斯工厂生产的内存产品。该产品基于美光 1α 工艺，将是 LPDDR5X 首次在美国生产，预计 2028 年投产并持续到 2030 年以后。美光将投资超过 10 亿美元扩充马纳萨斯产能，使其在弗吉尼亚州的总投资多年内超过 35 亿美元。苹果首席执行官约翰·特努斯表示：「尽管消费产品所需的内存仍然紧张，我们今天的宣布是生产美国制造新内存的一步。」据《华尔街日报》，消息带动美光股价当天上涨近 8%，纳斯达克综合指数收涨 1.5%。（来源：[苹果新闻稿](https://www.apple.com/newsroom/2026/12/micron-and-apple-expand-partnership-with-american-made-memory/)、[路透](https://www.reuters.com/business/retail-consumer/micron-apple-sign-85-billion-deal-us-made-memory-chips-2026-12-16/)、[《华尔街日报》](https://www.wsj.com/finance/currencies/tech-stocks-bounce-back-b99008c0)）

- **Anthropic 携手 Arm 推进 MHS 标准，让 AI 智能体安全操控物理设备。** Anthropic 12 月 16 日宣布，过去一年它与 HHMI Janelia 研究园区一道和 Arm 合作，把「模型硬件标准」（Model Hardware Standard，MHS）推广到从传感器到机器人的更多设备上。MHS 目前处于研究预览阶段，允许智能体通过统一接口控制不同设备，并为每台设备设定安全限制；Arm 作为主要共同开发方，帮助把标准从单台设备扩展到整个设备集群，并让它能运行在内存和功耗受限的芯片上，例如温度传感器里的芯片。合作方方面，英飞凌正让其芯片兼容 MHS，恩智浦在探索将其纳入面向设备厂商的 AI 软件，协作机器人厂商 Universal Robots 已用 MHS 让智能体在各机器人自身安全限制内编程，AWS 正在其开源智能体工具包 Strands Agents 中加入 MHS 支持，甲骨文在探索用它协调数据中心和自动化实验室中的机器人。Anthropic 称正与 Arm 和 HHMI Janelia 准备将该标准开源。（来源：[Anthropic](https://www.anthropic.com/news/model-hardware-standard-arm)、[Arm 新闻室](https://newsroom.arm.com/news/arm-anthropic-model-hardware-standard)、[彭博](https://www.bloomberg.com/news/articles/2026-12-16/anthropic-arm-partner-on-standard-for-ai-to-operate-devices)）
