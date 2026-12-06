---
title: "每日汇总：Chrome 弃用 P-256、OpenAI 称推翻四维庞加莱猜想，以及英伟达延迟财报"
description: "Chrome 宣布 2027 年 3 月起拒绝含 P-256 CA 密钥的证书链；OpenAI 发布六篇论文，称构造出异种四维球面；DeepMind 开放近 2.8 万篇论文的 Lean 形式化；Brockman 内部备忘录把营收定为「北极星」；英伟达自 2006 年来首次延迟提交季报；英国向 11 家量子计算公司拨款逾 1.4 亿英镑。"
date: 2026-12-07
tags:
  - AI
  - 加密
  - 数学
  - 芯片
type: digest
note: "证书迁移、AI 数学与英伟达风波"
---

加密警报的余波开始落到具体的工程决定上：Google 宣布 Chrome 将在 2027 年 3 月 15 日起拒绝信任使用 ECDSA P-256 密钥的证书颁发机构（CA），约四分之一现存 TLS 证书所在的证书链都会受影响。同一周，AI 数学接连出现大动作：OpenAI 发布六篇论文，称其未公开的模型推翻了光滑四维庞加莱猜想；[^exotic] Google DeepMind 则悄悄放出近 2.8 万篇论文的 Lean 形式化版本。商业层面，OpenAI 总裁 Greg Brockman 在内部备忘录中把营收定为上市前的首要指标；英伟达则因内部调查，自 2006 年以来首次没能按时提交季报。

## 今日要闻

- **Chrome 将从 2027 年 3 月 15 日起拒绝含 P-256 CA 密钥的证书链。** Chrome 根证书计划 12 月 3 日在 CCADB 公共邮件列表宣布：「鉴于迁移到后量子密码、以及在此之前迁移到更强经典算法的紧迫性日益增加」，自 2027 年 3 月 15 日 00:00（UTC）起，只要证书链中任何一张 CA 证书使用 ECDSA P-256（secp256r1）密钥，Chrome 就会拒绝该 TLS 服务器证书，预计从 Chrome 164 版开始执行，受影响网站将显示证书错误。这一规定适用于所有证书，无论签发或到期时间；网站自己的（叶证书）P-256 密钥暂不受影响。据 Google 统计，截至 12 月 2 日，Chrome 信任的约 330 张 TLS 中间 CA 证书和根证书库中的 3 张根证书使用 P-256，由 8 家 CA 运营，约占 Chrome 信任的未过期 TLS 证书的 25%，其中逾 99% 会在截止日前到期。Google 要求这些 CA 立即停止从 P-256 CA 签发证书，并推荐改用 P-384 或至少 3072 位的 RSA。（来源：[Chrome 根证书计划公告](https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o)、[Google 官方博客](https://blog.google/security/keeping-https-connections-safe-in-chrome/)）

  据 Ars Technica，2026 年 11 月新签发的 TLS 证书中约 27.5% 由使用 P-256 密钥的签发 CA 直接签署；Google 还建议网站运营者把服务器密钥也迁离 P-256，并采用混合 ML-KEM 密钥协商。该报道提到，安全专家 Bruce Schneier 在博客中写道，一位可靠的消息来源告诉他 P-256 已被攻破；这一说法目前没有公开证据，Google 也未说明具体风险。（来源：[Ars Technica](https://arstechnica.com/security/2026/12/chrome-will-stop-trusting-popular-https-certificates-in-march/)）

- **OpenAI 称其模型推翻了光滑四维庞加莱猜想，同行审核才刚开始。** OpenAI 在其公开数学仓库中加入一组日期为 12 月 4 日、标题为「异种四维球面与光滑庞加莱猜想」的手稿。主论文《Exotic four-spheres detected by Khovanov homology》署名仅为「OpenAI」，称构造出了推翻光滑四维庞加莱猜想的光滑同伦四维球面：借助 Khovanov 同调和 skein lasagna 模，论文证明这些例子的每一种柄分解都必须同时用到 1-柄和 3-柄。（来源：[OpenAI 数学仓库中的论文说明](https://github.com/openai/math/tree/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026)）

  据 Arageek 梳理，这组共六篇手稿，主论文长 177 页，配套论文还称存在无穷多个互不相同的异种四维球面，并给出一个光滑打结的二维球面，从而同时推翻光滑二维纽结的「解结猜想」。报道强调，这些论文尚未经过同行评议，数学家的独立核查才刚开始。（来源：[Arageek](https://www.arageek.com/en/openai-says-its-ai-model-has-disproved-the-smooth-4d-poincare-conjecture)）

- **Google DeepMind 放出近 2.8 万篇论文的 Lean 形式化。** DeepMind 在 GitHub 上发布 Formal Papers 项目，把数学和计算机科学论文用 Lean 4 改写成可由机器逐行检验的证明，并附带共享库 PaperLib。官方 README 写明，这些形式化由 AI 系统自主生成，PaperLib 建立在 Mathlib 等社区库之上，「覆盖更广、但整理得不那么精细」；对于需要大量缺失理论的著名定理，PaperLib 以带私有公理的「megatheorem」形式直接陈述。据 DailyAI，此次发布没有配套博客或论文，共涉及近 2.8 万篇论文，其中 90% 以上发表于 2021 年之后；README 提醒「预计会有错误」，并称逐篇附注不应被解读为原论文有误。（来源：[Formal Papers README](https://github.com/google-deepmind/formal-papers/blob/main/README.md)、[DailyAI](https://dailyai.com/2026/12/deepmind-turns-nearly-28000-maths-papers-into-checkable-code/)）

- **Brockman 备忘录：OpenAI 上市前以「时间折现营收」为北极星。** 据彭博社独家报道，OpenAI 总裁 Greg Brockman 12 月 3 日在内部备忘录中表示，公司在上市前将不再把用户数作为最重要的指标，而是以「时间折现营收」（time-discounted revenue）为北极星，优先推进短期能带来营收的项目。备忘录写道：「我们将成为一家上市公司，这意味着我们的业务指标会受到越来越多的审视。」据 The Next Web 转述，Brockman 还要求项目按六个月而非两年来规划，因为「在 AI 领域，两年就是永恒」；同日《华尔街日报》报道称，OpenAI 11 月底的年化营收约 500 亿美元，比目标低近 20%。（来源：[彭博社](https://www.bloomberg.com/news/articles/2026-12-04/openai-tells-staff-to-target-revenue-as-north-star-before-ipo)、[The Next Web](https://thenextweb.com/news/openai-brockman-memo-revenue-north-star-ipo)）

- **英伟达自 2006 年来首次延迟提交季报。** 英伟达 12 月 4 日向美国证券交易委员会（SEC）提交文件，称无法按时提交第三财季 10-Q 季报。文件披露，董事会自 11 月 8 日起调查黄仁勋与一名 Megaspeed 前高管的关系是否违反美国法律或公司政策，同时调查前执行副总裁 Ajay Puri 与超微电脑一名前销售主管的关系，并审查是否存在违反出口管制的情况。这是英伟达自 2006 年 9 月以来首次未能按时提交季报，公司表示预计在下周三（12 月 9 日）前提交。（来源：[CNBC](https://www.cnbc.com/2026/12/04/nvidia-says-quarterly-earnings-filing-will-be-delayed.html)）据 ValueWalk 解读，英伟达在这份延迟提交通知中还承认其财务报告内部控制存在重大缺陷，并称高级管理层「未能树立恰当的高层基调」。（来源：[ValueWalk](https://www.valuewalk.com/nvidia-10-q-late-filing-material-weaknesses-tone-at-the-top/)）

- **英国向 11 家量子计算公司拨款逾 1.4 亿英镑。** 英国商业与贸易部联合 Innovate UK 和英国研究与创新署（UKRI）12 月 5 日宣布，向分布在爱丁堡、谢菲尔德、剑桥和伦敦等地的 11 家英国公司拨款逾 1.4 亿英镑，用于建造下一代量子计算机。商务大臣 Jonathan Reynolds 称，这是他接下来几天阐述「英国再工业化」愿景的系列公告中的第一项。IonQ 也宣布入选该 ProQure 计划。（来源：[英国政府公告](https://www.gov.uk/government/news/britains-quantum-pioneers-backed-to-kickstart-new-era-of-reindustrialisation)、[IonQ 公告](https://investors.ionq.com/news/news-details/2026/IonQ-Selected-for-UKs-ProQure-National-Quantum-Computing-Program-Becomes-Only-Company-with-Validation-from-Multiple-UK-and-U-S--National-Quantum-Programs/default.aspx)）

- 【传言】苹果据报正测试用菌丝体制作 iPhone 保护壳。据 9to5Mac 转述彭博社 Mark Gurman 的报道，苹果正在开发一种以蘑菇菌丝体为原料的仿皮材料，可能取代目前的 TechWoven 保护壳，项目先面向 iPhone 保护壳，日后或扩展到其他配件；Gurman 同时强调，该项目距离量产还很远。（来源：[9to5Mac](https://9to5mac.com/2026/12/06/techwoven-apple-cases-iphone/)）

[^exotic]: 四维庞加莱猜想的拓扑版本已于 1982 年由 Michael Freedman 证明。仍悬而未决的「光滑」版本问的是：与标准四维球面同胚的光滑流形，是否一定与它微分同胚。若存在同胚但不微分同胚的「异种四维球面」，光滑版本即被推翻。
