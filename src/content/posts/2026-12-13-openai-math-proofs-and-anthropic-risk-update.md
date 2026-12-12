---
title: "OpenAI 称证明扩展黎曼猜想与 abc 猜想、Anthropic 把自动化 AI 研发风险上调为「不确定」，以及马里兰州因 AI 网络攻击进入紧急状态"
description: "OpenAI 在 GitHub 公开 12 篇由内部未发布模型产出的数学手稿，声称证明扩展黎曼猜想、abc 猜想和 Schanuel 猜想；Anthropic 更新风险报告，把自动化 AI 研发的灾难性风险从「低」上调为「不确定」；马里兰州因 AI 驱动的网络攻击宣布紧急状态；纽森签署行政令，为紧急关停 AI 和限制递归自我改进做准备；CBS 称美国商务部因黄仁勋与特朗普的关系放慢对英伟达相关案件的调查；OpenAI 硬件首秀推迟到 2027 年；华为昇腾 2026 年出货超过 100 万；DeepMind 发布 AlphaFold Kinome。"
date: 2026-12-13
tags:
  - AI
  - 数学
  - 安全
  - 政策
  - 芯片
type: digest
note: "AI 数学证明、前沿风险评估与 AI 网络攻击"
---

周六最受关注的消息来自数学界：OpenAI 没有发布会，只是往自己的 GitHub 数学仓库里加了 12 篇手稿，声称一个尚未发布的内部模型证明了扩展黎曼猜想、abc 猜想和 Schanuel 猜想。OpenAI 自己也说，这些是「原始研究数据」，还要靠数学界检验。同一时间，前沿实验室开始公开谈论自身的风险：Anthropic 承认，它已经不能有把握地说「用 AI 训练下一代 AI」的风险是低的。AI 带来的现实威胁也在发酵：马里兰州因 AI 驱动的网络攻击宣布紧急状态，加州州长纽森则签署行政令，为紧急关停危险 AI 做准备。

## 今日要闻

- **OpenAI 公开 12 篇数学手稿，声称证明扩展黎曼猜想、abc 猜想和 Schanuel 猜想。** 美国时间 12 月 12 日，OpenAI 在 GitHub 仓库 openai/math 的更新记录中写道，新增 12 篇手稿，分为三组：一组从 11 月 24 日公布的「张量欧几里得几何」理论发展出所谓「算术张量几何」，用于超越数论，包括 Schanuel 猜想、阿贝尔簇的 Mumford–Tate 猜想、奇数 zeta 值的代数无关性、Leopoldt 与 Gross–Kuz'min 猜想等；一组处理丢番图问题，包括给出 abc 猜想整数三元组的显式上界，以及 Vojta 猜想与强 Bombieri–Lang 猜想；还有一篇是「Dedekind zeta 函数的扩展黎曼猜想」，即对每个数域，其 Dedekind zeta 函数的非平凡零点都落在临界线上，取有理数域时就是黎曼猜想本身。仓库说明称，这些手稿和证明材料由一个未命名的 OpenAI 内部模型产出；整个仓库并非所有结果都有 Lean 形式化证明，「部分未形式化的结果可能存在问题」，并表示这些手稿「最好被理解为一种原始研究数据，而不是打磨好的学术论文」，在功劳归属、优先权和同期工作等问题上「完全听从数学界」。更新记录还特别注明，Anthropic 的 Levent Alpöge 12 月 7 日曾宣布与一位同事借助 Claude 在其中部分问题上取得结果，但当时只公开了 Lean 格式的问题陈述。目前这批新结果尚未经过独立同行评审。（来源：[OpenAI math 仓库更新记录](https://github.com/openai/math/blob/main/history.md#december-12-2026)、[OpenAI math 仓库说明](https://github.com/openai/math/blob/main/README.md)、[OpenAI 研究员 Dan Roberts 在 X 上的帖子](https://x.com/danintheory/status/2131803672946630736)）

- **Anthropic 把「自动化 AI 研发」的灾难性风险从「低」上调为「不确定」，下一代前沿模型的预训练推迟到 1 月。** Anthropic 12 月 10 日发布对 8 月风险报告的两份更新。关于失准（misalignment），公司评估灾难性风险仍为「低」，但比 8 月有所上升，并强调这一调整并非源于任何内部事件，而是因为其当前最强模型（文件中称为「Model 7」）比 8 月评估的模型强得多，评估本身更难有把握。关于自动化 AI 研发（用 AI 模型训练其后继者），评级从「低」改为「不确定」，意思是「不能再有把握地说风险低」，但称之为「中」或「高」又言过其实。Anthropic 写道，一个核心原因是安全防护：它认为目前没有任何前沿模型开发者的安全措施足以阻止最老练、资源最充足的攻击者窃取模型权重；公司尚未实现 AI 研发的完全自动化，但「已经开始看到一些模型自行从头到尾开发出足以直接用于生产的改进」。应对措施方面，Anthropic 表示已把下一代前沿模型的预训练推迟到 1 月，如进展不满意还会继续推迟，小规模研发和对现有基础模型的后训练没有暂停；同时正在试行在把新前沿模型用于能力研究之前设置 14 天等待期。（来源：[Anthropic](https://www.anthropic.com/news/risk-report-updates)、[The Decoder](https://the-decoder.com/anthropic-raises-automated-ai-research-risk-to-uncertain-after-internal-model-7-crosses-warning-threshold/)）

- **马里兰州因 AI 驱动的网络攻击宣布紧急状态，特朗普下令要求受资助州遵守基本网络安全规范。** 马里兰州州长韦斯·摩尔 12 月 11 日宣布紧急状态，起因是一波「AI 驱动的网络安全事件」，其中包括该州失业保险系统 BEACON 受到影响，该系统目前仍处于下线状态，尚无恢复时间表。州政府称，紧急状态让州政府可以迅速调整规章、调动资源，马里兰国民警卫队的网络部队已参与应对；声明还提到，由于这是全球性威胁，供应商积压使州政府难以大规模引入第三方技术支持。据美联社，摩尔是第一位就这波攻击采取此类行动的州长；攻击自 12 月 4 日开始，已波及十多个州的失业救济或支付系统，美国劳工部正在牵头联邦刑事调查。同一天，特朗普指示政府要求获得特定联邦拨款的州遵守基本网络安全规范，并下令对联邦机构进行安全审查。美联社还报道，为多个州运营支付系统的 IT 服务商 CGI 承认正在调查一起影响部分州和地方政府客户的网络安全事件。（来源：[马里兰州州长办公室](https://governor.maryland.gov/news/press-releases/governor-moore-declares-state-emergency-protect-marylanders-against-recent-ai-driven-cyber-inc)、[美联社（经 ABC News 转载）](https://abcnews.com/Health/wireStory/maryland-state-declare-emergency-cyberattacks-targeting-government-agencies-138862488)、[Politico](https://www.politico.com/news/2026/12/11/wes-moore-declares-state-of-emergency-in-response-to-ai-cyberattacks-01207252)）

- **加州州长纽森签署行政令：为紧急关停 AI、限制递归自我改进和升级加密标准做准备。** 纽森 12 月 11 日签署第 N-16-26 号行政令，要求州政府机构提前为州议会正在审议的新 AI 安全法律做好实施准备。行政令的要点包括：界定 AI 开发者应向州政府披露的关键指标，以应对「递归自我改进」（RSI，即 AI 模型在没有人类输入的情况下设计自己的后继者）的风险；制定强有力的风险控制规程指南，包括针对失控 AI 的紧急关停程序；通过加州网络安全整合中心更新系统、采用新的密码标准，州机构须淘汰过时的加密协议和算法，换成能抵御 AI 和量子计算攻击的加密方法；调整招聘分类和薪酬，以加强州政府评估 AI 风险的能力。州政府新闻稿称，这些措施受到纽森 11 月委托专家小组所提建议的影响，建议包括由州而非企业设定基准安全标准、要求独立安全测试，以及赋予州政府在紧急情况下下令立即关停模型和限制 RSI 的权力。据 Politico，这是纽森在任期最后几周推出的举措。（来源：[加州州长办公室](https://www.gov.ca.gov/2026/12/11/governor-newsom-issues-executive-order-advancing-an-emergency-shutoff-caps-on-rsi-and-stronger-encryption-to-inform-pending-legislation/)、[行政令原文（PDF）](https://www.gov.ca.gov/wp-content/uploads/2026/12/N-16-26-AI-Implementation.FINAL-SIGNED.pdf)、[Politico](https://www.politico.com/news/2026/12/11/newsom-new-ai-safety-measures-01206254)）

- **CBS：美国商务部官员称，黄仁勋与特朗普的关系让涉及英伟达的出口管制调查放慢。** CBS 新闻 12 月 11 日独家报道，援引熟悉商务部调查的消息人士称，该部门在调查涉嫌走私者与英伟达的关系时行动迟缓、谨小慎微，有时「接近瘫痪」。消息人士说，商务部官员从未明确指示调查人员放过英伟达，但由于普遍认为英伟达可以找白宫帮忙，涉及英伟达的案件实际上陷入停滞；一名前商务部官员说：「很明显，有人做了决定，不让这家占标普 500 指数 10% 的公司难堪。」报道称，2025 年调查人员申请传票、现场检查和寻求外国政府协助等请求，凡是离英伟达太近的，都被拒绝或无人回应；商务部长卢特尼克及其副手 Kessler 未能把新加坡公司 Megaspeed 列入实体清单，直到今年 11 月《纽约时报》曝光黄仁勋与 Megaspeed 前高管 Alice Huang 的婚外情之后才列入。商务部发言人表示，部门从未拒绝此类请求，也否认对英伟达有任何特殊对待，并称特朗普政府期间工业与安全局已协助司法部就英伟达芯片走私起诉 18 人；卢特尼克此前称 CBS 的相关报道是「假新闻」。（来源：[CBS 新闻](https://www.cbsnews.com/news/commerce-officials-nvidia-jensen-huang-trump-china/)）

- **OpenAI 与 Jony Ive 合作的首款硬件，首次亮相推迟到 2027 年。** 据《财富》12 月 11 日独家报道，OpenAI 向该刊确认，不再计划在今年揭晓其消费级硬件设备，首次亮相推迟到 2027 年；该设备原本就预计 2027 年才开售。OpenAI 拒绝进一步说明推迟原因和设备计划。奥特曼在当天关于 GPT-6.3 Astra 的媒体电话会上回答记者提问时说：「全新的产品形态并不常出现。」他还请媒体不要报道可能出现的泄露信息：「请让我们给你们一个惊喜……我希望如果你们看到泄露（这可能会开始发生），不要写出来。」《财富》指出，OpenAI 目前正与苹果就该硬件打一场商业秘密官司；OpenAI 在 11 月 27 日的法庭文件中称，一家供应商因担心失去苹果的生意而停止与其合作。路透社也转述了这一报道。（来源：[《财富》（经 Yahoo 转载）](https://tech.yahoo.com/ai/apple-intelligence/articles/exclusive-openai-not-reveal-hardware-001729267.html)）

- **华为：昇腾 AI 产品 2026 年出货超过 100 万，预计未来五年增长十倍。** 据彭博社 12 月 12 日报道，华为表示 2026 年昇腾 AI 计算产品出货量超过 100 万，超出预期。据 ShiftDelete 转述《中国日报》和澎湃新闻刊发的讲话全文，华为轮值董事长徐直军在 2026 年全球核心供应商大会上表示，昇腾出货量预计未来五年增长十倍，新一代芯片将以接近每年一代的节奏推出、每代算力翻倍；他同时承认，未来几年制约华为的主要短板仍是供应不足，在高端工艺、关键设备和原材料受限的情况下，中国芯片制造「将在相当长的时间内处于落后」。他还预计华为今年营收将首次突破 1 万亿元人民币，鸿蒙设备已超过 1 亿台，但警告内存价格大涨和全球消费需求疲软可能让终端业务在明后两年遇到暂时困难。讲话没有说明「100 万」统计的是单颗芯片还是整卡。（来源：[彭博社](https://www.bloomberg.com/news/articles/2026-12-12/huawei-says-ascend-shipments-topped-1-million-beat-expectations)、[ShiftDelete](https://shiftdelete.net/en/huawei-ascend-1-million-shipments-1-trillion-yuan-revenue)）

- **DeepMind 发布 AlphaFold Kinome，在 AlphaFold 数据库中公开逾 1.5 亿条激酶信号预测。** Google DeepMind 12 月 10 日推出基于 AlphaFold 3 的新模型 AlphaFold Kinome，用来预测细胞内的信号酶（激酶）给哪些蛋白质位点加上磷酸标记、从而「开关」蛋白质。DeepMind 称，在已知的蛋白质磷酸化位点中，超过 95% 仍不知道是哪种激酶在起作用。在针对 372 种活跃的人类丝氨酸/苏氨酸激酶的测试中，已知激酶在模型排名中通常位于前 12 名，而湿实验肽筛选为前 33 名；模型只用人和小鼠数据训练，却能在约 10 亿年前就与哺乳动物分化的裂殖酵母上零样本预测，与弗朗西斯·克里克研究所 Paul Nurse 实验室合作的活细胞实验验证了新预测的靶点。DeepMind 与 EMBL-EBI 在 AlphaFold 数据库中免费公开人类和五种模式生物共逾 1.5 亿条预测，仅限非商业研究使用，同时为 Google Antigravity 提供配套技能。（来源：[Google DeepMind](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)）
