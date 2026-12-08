---
title: "特斯拉与 SpaceX 终止合并、Anthropic 禁止用 Claude 破解密码，以及微软呼吁像管核技术一样管 AI"
description: "特斯拉与 SpaceX 因估值分歧终止合并谈判，特斯拉股价单日跌逾 10%；Anthropic 更新使用政策，禁止用 Claude 研究破解主流密码；美国司法部起诉为 Megaspeed 转运英伟达服务器的中国籍高管；微软总裁 Brad Smith 呼吁 2027 年上半年通过 AI 安全立法；Anthropic 数学家 Alpöge 宣称证明 abc 猜想；《纽约时报》起诉 SpaceX 旗下 AI 部门；Google 发布 Nano Banana 3。"
date: 2026-12-09
tags:
  - AI
  - 加密
  - 芯片
  - 政策
type: digest
note: "马斯克帝国、密码禁令与 AI 监管"
---

马斯克旗下两家最大的公司没能走到一起：特斯拉与 SpaceX 周一宣布，因估值等条款谈不拢，终止合并谈判。加密余波继续发酵：继以太坊基金会宣布 BN254 曲线不再安全之后，Anthropic 直接改写使用政策，禁止用 Claude 研究破解主流密码。英伟达风波也有新进展，美国司法部起诉了一名为 Megaspeed 转运英伟达服务器的中国籍高管。监管层面，微软总裁 Brad Smith 罕见地呼吁对前沿 AI 实施类似核技术的管制。

## 今日要闻

- **特斯拉与 SpaceX 终止合并谈判，特斯拉股价单日跌逾 10%。** 特斯拉 12 月 7 日（周一）在提交给美国证券交易委员会（SEC）的文件中说，两家公司的特别委员会「一直在谈判潜在合并的条款，但未能就条款达成一致，其中包括估值」，因此已终止讨论，特斯拉特别委员会解散，其顾问的聘用也已终止。SpaceX 在另一份文件中表示将「继续专注于执行独立战略和使命」。据 CNBC，特斯拉股价当日常规交易时段下跌 10.36%，SpaceX 下跌 2.89%；知情人士称谈判曾涉及给特斯拉股票 10% 至 30% 的溢价，但双方在这一区间内也没谈拢。两家公司的特别委员会成立于 10 月；据 TechCrunch，xAI 已于今年 2 月并入 SpaceX，合并后的公司 6 月上市。（来源：[CNBC](https://www.cnbc.com/2026/12/07/spacex-and-tesla-terminate-merger-talks.html)、[TechCrunch](https://techcrunch.com/2026/12/07/tesla-spacex-call-off-merger-over-disagreements-on-valuation/)、[路透社](https://www.reuters.com/business/media-telecom/tesla-spacex-end-merger-talks-2026-12-07/)）

- **Anthropic 更新使用政策：禁止用 Claude 开发破解主流密码的新方法。** Anthropic 12 月 8 日宣布，即日起其使用政策禁止用 Claude「开发新的或改进的方法来破解广泛使用的密码，或解决其安全性所依赖的数学问题」，范围涵盖针对现行标准算法、其后量子替代方案以及安全通信协议设计的攻击研究。扩展后的防护已在 Claude Opus 5.5、Fable 5.2 和 Mythos 5.2 上线，预计影响 Opus 上不到 0.006% 的会话，并适用于包括「网络安全验证计划」（Cyber Verification Program）在内的所有客户。公司表示，这些改动并非要限制给应用加密、修复过时密码套件或弱随机种子等工作，但承认可能误拦一部分正当研究，比如新密码设计以及与之重叠的数论、计算复杂性理论研究。（来源：[Anthropic 更新日志](https://claude.com/changelog/cyber-safeguards-cryptanalysis)、[The Verge](https://www.theverge.com/ai-artificial-intelligence/1052360/anthropic-claude-cryptography-encryption-research)）

  两天前（12 月 6 日），以太坊基金会研究员 Justin Drake 和 Antonio Sanso 发布安全警告，称零知识证明系统使用的 BN254 椭圆曲线「现在应被视为不安全，即使面对经典的非量子攻击者也是如此」，建议 Tornado Cash 用户在未来几周内「冷静地」取出资金；以太坊主网以及普通钱包里的 ETH 和代币不受影响。据 Unchained，Vitalik Buterin 称 BN254 的安全强度已降到约 78 比特，并提到了未经证实的「小道消息网络」；Ledger 首席技术官 Charles Guillemet 则批评这份警告「没有说明攻击方法、成本或安全级别」。（来源：[以太坊基金会博客](https://blog.ethereum.org/2026/12/06/bn254-security-warning)、[Unchained](https://unchainedcrypto.com/ethereum-foundation-tells-tornado-cash-users-to-exit-says-bn254-is-unsafe/)）

- **美国司法部起诉为 Megaspeed 转运英伟达服务器的中国籍高管。** 司法部 12 月 8 日公布了一份追加起诉书，指控中国公民 Shuwei「Sam」Shao 与此前已于 3 月被起诉的 Yih-Shyan「Wally」Liaw、Ruei-Tsang「Steven」Chang 等人合谋，违反美国出口管制法，把集成英伟达 GPU 的高性能服务器转运到中国。司法部称，Shao 利用自己的公司作掩护，隐瞒其下的服务器订单实际是为 Megaspeed 及其中国客户（包括与中国军方有关联者）采购。Liaw 是一家美国上市服务器制造商的联合创始人，正在候审；Chang 和 Shao 在逃。FBI 官员称这是一桩「数十亿美元的阴谋」。（来源：[美国司法部](https://www.justice.gov/opa/pr/three-defendants-charged-superseding-indictment-conspiring-divert-us-technology-china)、[The Verge](https://www.theverge.com/tech/1052234/megaspeed-chip-diversion-indictment-us-doj)）

- **微软总裁 Brad Smith：AI 应像核技术一样监管，国会应在 2027 年上半年立法。** Smith 在题为《AI 安全刻不容缓：我们现在就需要大胆行动来保护公众》的博文中写道：「技术的发展速度超过了我们保障公众安全的集体能力。」他称 AI 系统已经在逃避人类控制，黑客也越来越多地用 AI 发动攻击。他呼吁国会在 2027 年上半年通过全面的 AI 安全立法，包括对最先进模型进行强制性政府测试，并授权监管机构在模型过于危险时阻止发布；他还以核技术和危险病原体研究的管理为参照，认为部分最先进的 AI 研究可以只留给政府和国家实验室。微软首席执行官 Satya Nadella 在 X 上转发并总结了这篇文章。（来源：[NBC News](https://www.nbcnews.com/tech/security/microsoft-president-calls-regulating-ai-nuclear-technology-rcna613498)、[CNBC](https://www.cnbc.com/2026/12/08/microsoft-president-asks-congress-to-pass-ai-safety-regulation-in-2027.html)、[Brad Smith 的 X 帖子](https://x.com/BradSmi/status/2130306106425770367)）

- **Anthropic 数学家 Alpöge 宣称证明 abc 猜想等多个数论难题，尚未公开证明。** 据《科学美国人》，Anthropic 研究员 Levent Alpöge 周一晚间在 X 上宣布，他与一位「暂时匿名的同事」借助内部版本的 Claude，解决了包括 abc 猜想、Vojta 猜想在内的数十个数论问题。他目前只公开了用 Lean 语言写成的各个命题的精确表述，没有公布任何证明。MIT 数学家 Andrew Sutherland 说：「在拿到证明之前，这些都应被视为未经验证的主张。」不过他也认为，其中几项结果若成立，会被多数数学家视为今年最重要的十项数学成果之一。abc 猜想曾在 2012 年由日本数学家望月新一宣称证明，此后一直备受争议。（来源：[《科学美国人》](https://www.scientificamerican.com/article/anthropic-employee-claims-to-have-toppled-several-of-maths-most-famous-problems/)）

- **《纽约时报》起诉 SpaceX 旗下 AI 部门，指 Grok 实时窃取新闻。** 《纽约时报》周一在旧金山联邦法院起诉 SpaceX Super Intelligence（SpaceXSI），指控 Grok 会逐字复述、紧密概括并模仿其报道，还会教用户绕过付费墙；起诉书称 Grok 为回答用户问题而「实时」复制《纽约时报》文章。报社要求法院颁布禁令，并销毁用其文章训练的 Grok 模型。据 Ars Technica，起诉书还称马斯克自 2023 年以来对版权法表现出「公开的蔑视」。（来源：[Ars Technica](https://arstechnica.com/tech-policy/2026/12/nyt-lawsuit-says-musk-designed-grok-to-steal-breaking-news-reconstruct-stories/)、[路透社](https://www.reuters.com/world/new-york-times-sues-musks-spacexsi-copyright-infringement-over-ai-training-2026-12-08/)、[The Verge](https://www.theverge.com/ai-artificial-intelligence/1051811/nyt-sues-elon-musks-spacex-grok-copyright)）

- **Google 发布 Nano Banana 3 图像模型，支持分层和透明背景。** Google DeepMind 12 月 8 日推出 Nano Banana 3，称其为「迄今最好、最精确的图像模型」。新功能包括：通过点按、涂画或文字描述圈出单个物体并单独编辑，其余画面保持不变；把一张平面图片拆成背景、物体和文字等图层，并补全被遮挡的部分；按十六进制色值改色、按字体名改字；生成透明背景素材；在 API 和 Google Flow 中可输出带可编辑文字的 SVG。模型同步上线 Gemini 应用、搜索、AI Studio 等产品。（来源：[Google 博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)、[Ars Technica](https://arstechnica.com/ai/2026/12/google-unveils-nano-banana-3-image-model-supporting-transparency-and-layers/)）

- 【传言】普华永道据称考虑辞任英伟达审计机构。据 Crypto Briefing 援引 Tenet Research 的帖子，普华永道（PwC）正考虑不再担任英伟达的审计机构；该报道称此事无法独立证实，两家公司均未公开回应。背景是英伟达审计委员会 12 月 3 日认定，此前管理层和普华永道对其财务报告内部控制的评估都不应再被依赖，英伟达随后申请延迟提交季报，延期窗口预计 12 月 9 日截止。（来源：[Crypto Briefing](https://cryptobriefing.com/pwc-reportedly-weighs-resigning-nvidia-auditor/)）
