---
title: "美国参议院一致通过芯片出口管制法案、OpenAI 称证明千禧年难题 BSD 猜想的弱形式，以及英伟达与马斯克批评 Anthropic 限制研究"
description: "美国参议院 12 月 20 日凌晨以一致同意方式通过《出口管制现代化法案》，整合 AI OVERWATCH 法案、芯片安全法案等多项提案，众议院周一复会后可能快速表决；OpenAI 于周六晚在 GitHub 发布近千页手稿和 Lean 形式化证明，声称证明 Birch 与 Swinnerton-Dyer 猜想中对应克雷数学研究所千禧年大奖的弱形式，MIT 数学家 Andrew Sutherland 周日凌晨确认 Lean 证明通过检查；《金融时报》报道，考虑向 OpenAI 提供芯片抵押贷款的放贷方希望还款期从五年缩短到三年；英伟达官方账号和马斯克等人批评 Anthropic 限制 Claude 用于预训练研究的决定；微软 CEO 纳德拉发文称 AI 让网络攻击门槛下降，呼吁降低防御者的成本；纽约州州长霍楚尔否决禁止「监控定价」的法案；BBC 报道，据安全公司 Pindrop 统计，自 7 月以来 AI 在美国已向其监测的企业拨打超过 260 万通电话。"
date: 2026-12-21
tags:
  - AI
  - 芯片
  - 政策
  - 数学
type: digest
note: "国会推进芯片出口管制，AI 拿下又一个千禧年难题，Anthropic 的研究限制引发业界反弹"
---

过去一天的科技新闻，一头是华盛顿：参议院在年度国防法案六十多年来首次未能通过之后，以一致同意方式单独通过了一揽子芯片出口管制法案，众议院周一复会后可能快速表决。另一头是数学：OpenAI 发布手稿和 Lean 证明，声称解决了千禧年难题 Birch 与 Swinnerton-Dyer 猜想中对应百万美元奖金的弱形式，MIT 数学家已确认形式化证明通过检查。Anthropic 上周宣布的预训练研究限制则继续发酵，英伟达和马斯克公开批评。资金方面，《金融时报》报道放贷方对 OpenAI 提出了更苛刻的贷款期限。

## 今日要闻

- **美国参议院一致通过芯片出口管制法案，众议院周一可能表决。** CNBC 12 月 20 日报道，美国参议院在当天凌晨以一致同意方式通过芯片出口管制法案。这套法案原本计划搭载年度国防法案，但国防法案六十多年来首次未能通过，于是改为单独表决。据 POLITICO 获得的法案文本，这套名为《出口管制现代化法案》的包裹法案整合了 AI OVERWATCH 法案、MATCH 法案、芯片安全法案和 BLADE 法案的版本，内容涉及加强国会对 AI 芯片出口的监督、敦促盟友对芯片制造设备采取与美国一致的限制、打击芯片走私和阻止美国 AI 模型被盗，并纳入一项提高出口管制违规民事罚款的措施。参议员汤姆·科顿当天发表声明，称芯片安全法案作为该法案的一部分在参议院获得通过。众议院周一复会，处理本届国会最后的立法事务，这些提案可能获得快速表决并在假期前送交总统。参议院民主党领袖舒默敦促众议院尽快通过。CNBC 称，参议院通过的法案文本当时尚未公开。（来源：[CNBC](https://www.cnbc.com/2026/12/20/senate-passed-chip-export-control-bills-nvidia-scandal-china.html)、[POLITICO](https://www.politico.com/news/2026/12/20/senate-passes-chip-curbs-targeting-nvidia-at-11th-hour-01222266)、[科顿参议员办公室](https://www.cotton.senate.gov/news/press-releases/cotton-bill-to-tighten-chip-export-controls-passes-senate/)）

- **OpenAI 称证明 Birch 与 Swinnerton-Dyer 猜想的弱形式，MIT 数学家确认 Lean 证明通过检查。** 据《科学美国人》12 月 20 日报道，OpenAI 周六晚在 GitHub 上发布一份近千页的文档，以及用 Lean 语言写出的形式化证明，声称解决了 Birch 与 Swinnerton-Dyer（BSD）猜想中对应克雷数学研究所千禧年大奖的版本。BSD 猜想是七个千禧年难题之一，研究对象是椭圆曲线。报道称，OpenAI 的结果并没有完全证明 Birch 和 Swinnerton-Dyer 当年写下的公式，但解决了克雷研究所问题陈述中的版本。MIT 数学家 Andrew Sutherland 在美东时间周日凌晨近 1 点完成了对 Lean 证明的独立确认。Sutherland 随后在 MIT 网站公开了检查结果：针对弱 BSD、Tate–Shafarevich 群有限性等六个挑战的 48 项检查全部通过，只使用了 `propext`、`Classical.choice` 和 `Quot.sound` 三条公理。报道还说，自 9 月以来，AI 已解决三个千禧年难题，并在第四个上取得重大进展。（来源：[《科学美国人》](https://www.scientificamerican.com/article/openai-solves-million-dollar-math-problem-the-birch-and-swinnerton-dyer-conjecture/)、[MIT Andrew Sutherland](https://math.mit.edu/~drew/openai-bsd/)）

- **据《金融时报》报道，放贷方希望 OpenAI 的芯片抵押贷款在三年内还清，而不是五年。** 《金融时报》12 月 20 日援引多名知情人士报道，考虑向 OpenAI 提供新的芯片抵押贷款的放贷方，希望贷款在三年内偿还，而不是通常的五年；一些私人信贷机构还希望在相关芯片租约结束前全部还清。报道称，这类芯片融资的条款主要取决于最终使用芯片的公司的信用，而不是硬件的转售价值；截至 12 月，AI 行业的芯片抵押贷款规模超过 2300 亿美元。报道还称，OpenAI 计划到 2030 年在芯片、算力和基础设施上投入约 6000 亿美元，截至 9 月底持有约 1300 亿美元现金及等价物，预计今年亏损约 450 亿美元；OpenAI 没有主要评级机构的信用评级，无法发行传统公司债。知情人士称，OpenAI 与博通合作开发的自研芯片 Jalapeño 的推广需要数百亿美元融资，博通已同意为其中大部分提供兜底。OpenAI 拒绝对该报置评。（来源：[《金融时报》](https://www.ft.com/content/ca2618e0-3e14-4aa2-b29b-42dc787a4a4f)、[Seeking Alpha](https://seekingalpha.com/news/4684856-openai-faces-tougher-lending-terms-as-creditors-scrutinize-ai-spending-plans-ft)）

- **英伟达官方账号和马斯克等人批评 Anthropic 限制 Claude 用于预训练研究。** 本站 12 月 20 日报道了 Anthropic 将从下一个 Opus 模型起阻止 Claude 协助大语言模型预训练研究。据 Axios 12 月 20 日报道，英伟达周六晚在 X 上发帖称「试图限制研究让我们感到困惑」，帖子附有黄仁勋今年 3 月接受 Lex Fridman 采访的片段，他在其中说开源「从根本上是许多行业加入 AI 革命所必需的」；该帖八小时内浏览量超过 130 万。马斯克在这条帖子下回复「说得好」。Hugging Face CEO Clément Delangue 写道，他认为这是「一个非常糟糕的决定」，会让极端的权力和能力加速集中到更少的人手中。Axios 还称，开发者周六发布了一个名为「MIT + NO CLAUDE」的新版 MIT 软件许可证，允许任何人自由复制和使用相关软件，唯独 Anthropic 除外。Anthropic 周日上午没有回应 Axios 就其置评的请求。（来源：[Axios](https://www.axios.com/2026/12/20/anthropic-claude-research-nvidia-musk-ai)）

- **微软 CEO 纳德拉：AI 让网络攻击的门槛下降，应降低防御者的成本。** 微软首席执行官萨提亚·纳德拉周日在 X 上发布一篇文章，讨论 AI 与日益复杂的网络攻击。据 Business Insider，他写道：「网络攻击的门槛已经下降」，有人只需向 AI 智能体发送一条简单消息，就能放出一个具备过去只有民族国家才有的能力、且持续存在的攻击者。他说，过去企业通常有一周时间测试关键补丁，如今可能只有几分钟。他认为必须「从根本上改变攻防之间的平衡，让防御者获得结构性优势」，并写道：「我们都应当警惕这样一个世界：前沿实验室每发布一个更强大的模型，企业就得多付钱，才能维持和前一天一样的安全水平。」他提出，前沿实验室应构建不依赖单一模型系列、可以混合搭配多个模型的系统，以最低成本提供最好的防御，并让防御者「抢先一步」。（来源：[Business Insider](https://www.businessinsider.com/satya-nadella-shares-idea-lowering-the-cost-to-fight-cyberattacks-2026-12)、[纳德拉在 X 上的文章](https://x.com/satyanadella/article/2134674194805731805)）

- **纽约州州长霍楚尔否决禁止「监控定价」的法案。** 据 Gothamist 12 月 19 日报道，纽约州州长凯西·霍楚尔周六否决了一项法案，该法案原本禁止企业利用客户的个人数据（包括人口统计信息、信用评分和过往购买记录）调整商品和服务的价格。法案支持者称，立法目的是让纽约人知道自己支付的是公平价格；州总检察长 Letitia James是该法案的坚定支持者。霍楚尔在否决声明中说，这项立法走得太远，「用禁令取代了透明度」，并称她曾试图与州议会协商，禁止利用个人数据涨价，同时保留企业提供「个性化折扣」的能力，但谈判没有成功。纽约市议会上个月已通过自己的监控定价禁令。（来源：[Gothamist](https://gothamist.com/news/ny-gov-hochul-vetoes-balcony-solar-and-surveillance-pricing-bills)、[《华盛顿邮报》](https://www.washingtonpost.com/business/2026/12/19/ny-governor-veto-nations-strictest-ban-algorithmic-pricing/)）

- **BBC：AI 智能体替用户打电话，自 7 月以来在美国已拨出超过 260 万通。** BBC 12 月 20 日报道，用户只需输入几条指令，AI 就能用合成语音拨打电话，并根据对方的回答实时作出回应。据安全公司 Pindrop 统计，自 7 月以来，仅在美国，AI 而非人类向其监测的企业拨打的电话就超过 260 万通。Meta 上个月宣布其 AI 智能体 Muse 可以拨打电话，Pindrop 称此后看到机器人电话小幅但明显增加，其服务的企业每月接到的此类电话超过 1000 通。报道称，美国富国银行更新了条款，明确规定客户要为机器人在网上或电话中进行的活动负责；英国保险业协会则提醒消费者，把重要事务通过电话委托给机器人可能带来风险。（来源：[BBC](https://www.bbc.co.uk/news/articles/cm0eve81dlxro)）
