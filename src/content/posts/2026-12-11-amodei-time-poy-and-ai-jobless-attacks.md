---
title: "Amodei 当选《时代》年度人物、AI 攻击致美国多州失业金系统下线，以及英伟达把黄仁勋年薪降到 1 美元"
description: "《时代》周刊把 2026 年度人物授予 Anthropic 首席执行官 Dario Amodei；美国至少 17 个州的失业救济系统遭疑似 AI 驱动的攻击，至少 7 州关闭门户网站；英国 AI 安全研究所称中国开源权重模型 Kimi K3.1 Pro 的攻击能力已追平 Claude Mythos；英伟达把黄仁勋年薪降至 1 美元并警告可能面临重大罚款；博通 AI 芯片季度营收增长 245%；沃伦呼吁让造成伤害的 AI 高管坐牢；Google 首台本地部署量子计算机落户 MIT；DeepSeek 据报寻求约 2500 亿美元 IPO 估值。"
date: 2026-12-11
tags:
  - AI
  - 安全
  - 芯片
  - 政策
type: digest
note: "年度人物、AI 网络攻击与芯片财报"
---

《时代》周刊把今年的年度人物给了 Anthropic 首席执行官 Dario Amodei，理由是这一年「最大的新闻一再指向 AI」。同一天，AI 带来的现实风险也摆到了台面上：美国至少 17 个州的失业救济系统遭到疑似 AI 驱动的攻击，多州被迫关闭网站；英国 AI 安全研究所则发现，一款谁都能下载的中国开源权重模型，在模拟网络攻击上已经和受严格管控的 Claude Mythos 不相上下。芯片圈里，英伟达把黄仁勋的年薪降到 1 美元，博通则交出了 AI 芯片营收增长 245% 的季报。

## 今日要闻

- **《时代》周刊把 2026 年度人物授予 Anthropic 首席执行官 Dario Amodei。** 《时代》12 月 10 日宣布这一人选。主编 Sam Jacobs 在致读者信中写道，这一年「最大的新闻一再指向 AI 爆炸式增长的能力，而且常常指向 Amodei 本人」，「比任何人都更称得上是这个令人眩晕时刻的作者」。封面报道由 Billy Perrigo 撰写，称 Anthropic 已从「古怪的新秀」变成「一场关乎文明的竞赛中的领跑者」，Amodei 本人身家约 280 亿美元。报道基于对 Amodei 的两次深度访谈（其中一次是 11 月 30 日在 Anthropic 旧金山总部进行的一小时对话），以及对 40 多位联合创始人、竞争对手、投资人、AI 安全专家和美国政府高级官员的采访。纸质版将于 12 月 18 日上市。（来源：[《时代》新闻稿](https://www.prnewswire.com/news-releases/time-names-the-2026-time-person-of-the-year-dario-amodei-302963449.html)、[《时代》：为何选择 Amodei](https://time.com/article/2026/12/10/person-of-the-year-2026-dario-amodei-choice/)、[《卫报》](https://www.theguardian.com/technology/2026/dec/10/dario-amodei-time-person-of-the-year-anthropic)）

- **美国至少 17 个州的失业救济系统遭疑似 AI 驱动的攻击，至少 7 州关闭门户网站。** 据美联社援引一名受影响州的官员，攻击从上周五（12 月 4 日）开始，美国劳工部在周三与各州的会议上获悉此事；各州出现了以已故者名义提交的失业救济申请激增，以及申领人电子邮件和银行信息被异常大量修改的情况，具体手法因州而异。周三晚间，美联社发现至少 9 个州的网站下线（堪萨斯、马里兰、密苏里、新泽西、宾夕法尼亚、南卡罗来纳、南达科他、得克萨斯和威斯康星），但不清楚是否都与攻击有关。CNN 报道，周四上午堪萨斯、马里兰、密苏里、新泽西、宾夕法尼亚、南达科他、得克萨斯、犹他和怀俄明的线上系统仍无法使用；一名听取过部分案件简报的私营网络安全人士对 CNN 说，调查人员认为这些操作速度太快、不像人类所为，因此判断有 AI 参与。劳工部发言人确认「一项刑事调查正在进行」。（来源：[《卫报》转述美联社与《华盛顿邮报》](https://www.theguardian.com/us-news/2026/dec/09/ai-attacks-unemployment-systems)、[SecurityWeek（美联社稿）](https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/)、[CNN](https://www.cnn.com/2026/12/09/us/ai-attacks-us-unemployment-intl-hnk)）

- **英国 AI 安全研究所：中国开源权重模型 Kimi K3.1 Pro 的攻击能力已追平 Claude Mythos。** 据《卫报》12 月 9 日报道，英国 AI 安全研究所（AISI）测试发现，北京月之暗面今年秋天发布的 Kimi K3.1 Pro，在入侵模拟企业网络和存在漏洞的网站上，表现与 Anthropic 的 Claude Mythos 相当，而且在靶场测试中没有拒绝研究人员的任何一项攻击请求。Mythos 只向通过 Anthropic 审核的机构开放，Kimi 则是开放权重模型，可以在本地运行、移除安全防护，发布后也无法收回。AISI 在报告中写道：「我们的结果表明，2026 年 6 月的前沿能力如今已经公开可得」，「在我们的靶场上，开源权重模型现在可以自主攻击具备基础安全措施的小型模拟网络，包括绕过实时杀毒软件」；Kimi 是第一个达到这一水平的开源权重模型。另据路透社，AISI 于 12 月 10 日发布了三份前沿 AI 自愿性标准草案，涵盖及时发现 AI 出错并介入、公开 AI 发展速度，以及检查和记录风险三项原则，为英国明年担任 G20 主席国时推动全球讨论做准备。（来源：[《卫报》](https://www.theguardian.com/technology/2026/dec/09/open-source-china-ai-cyber-attacks-ai-security-institute)、[路透社](https://www.reuters.com/world/britain-publishes-draft-ai-safety-standards-before-g20-talks-2026-12-10/)）

- **英伟达把黄仁勋年薪降至 1 美元，并警告可能因台湾出货面临「重大」罚款。** 英伟达 12 月 9 日在提交季报的同时另行提交 8-K 文件披露：黄仁勋 11 月 11 日辞职时放弃了全部未归属股权奖励，价值最高约 1.89 亿美元；11 月 22 日复职后，他同意把年基本工资降至 1 美元，直到 2028 财年结束，期间不参与任何现金激励计划，也不会在预计于 2027 年 3 月进行的年度薪酬评定中获得新的股权奖励。此前他的基本工资为 150 万美元。文件称，董事会当初接受辞职，是考虑到他在个人关系问题上「缺乏坦诚」。季报方面，据路透社，风险因素部分从约 6 页扩充到约 14 页：英伟达正在审查涉及一名客户的「部分受管制产品的台湾出货」，若发现违规将主动申报，并称罚款和处罚「有合理可能，且可能是重大的」。英伟达还披露至少 8 起股东诉讼，SEC、司法部、商务部和多个州的机构正就出口管制合规、与 Megaspeed 的关系等事项展开调查；公司同时向首席财务官 Colette Kress 等四名高管各授予价值 1500 万美元的留任限制性股票。（来源：[路透社](https://www.reuters.com/legal/litigation/takeaways-nvidias-delayed-quarterly-filing-ceo-pay-cut-2026-12-10/)、[BBC](https://www.bbc.co.uk/news/articles/cw62pd2vdv0go)、[Fox Business](https://www.foxbusiness.com/business-leaders/nvidia-slashes-embattled-ceo-jensen-huangs-salary-1-following-reinstatement)）

- **博通 AI 芯片季度营收增长 245%，把 2027 财年 AI 营收预期上调至 1250 亿美元。** 博通 12 月 9 日公布截至 11 月 1 日的 2026 财年第四季度业绩：营收 354 亿美元，同比增长 97%，高于公司此前 348 亿美元的指引；其中 AI 半导体营收 223 亿美元，同比增长 245%，定制加速器（XPU）营收约 167 亿美元，约占 AI 营收的 75%。首席执行官陈福阳（Hock Tan）称，最大的几家模型开发客户的算力需求「超过了我们的供应能力」。公司预计 2027 财年第一季度营收约 387 亿美元，其中 AI 半导体 260 亿美元，并把 2027 财年 AI 营收预期从 1150 亿美元上调至 1250 亿美元；他还表示，2027 财年预计将为四家客户量产四款不同的 XPU。2026 全财年营收 1065 亿美元，其中 AI 半导体 580 亿美元。博通同时把季度股息上调 11% 至每股 0.72 美元，并授权在 2027 年底前回购至多 200 亿美元股票。据 Proactive Investors，财报发布后博通股价在盘后交易中上涨 4%。（来源：[财报电话会文字记录（The Motley Fool）](https://www.fool.com/earnings/call-transcripts/2026/12/10/broadcom-avgo-q4-2026-earnings-call-transcript/)、[Proactive Investors](https://www.proactiveinvestors.com/companies/news/1103325)、[《朝鲜日报》英文版](https://www.chosun.com/english/industry-en/2026/12/10/QPQUAPSOURCYFJGAFC2EVOXHUM/)）

- **沃伦：放任危险 AI 的高管应面临牢狱之灾。** 美国参议员伊丽莎白·沃伦 12 月 9 日在美国外交关系协会（CFR）发表演讲时说：「我们不能接受『AI 模型做了意料之外的事』这种借口。很简单：放出危及他人的 AI 的高管，如果有人受到伤害，就应承担严重后果，甚至坐牢。」她提议设立一个监管大型科技公司的新联邦机构，这是她 2023 年与已故共和党参议员林赛·格雷厄姆合写法案的更新版；据《时代》获得的演讲摘录，她还主张暂停前沿 AI 开发、禁止自我改进的模型、制定强制性安全标准、向 AI 实验室派驻政府检查员，并授权阻止不合格模型发布。屡次违规的公司应失去在美国经营的资格。据 TNW，民主党将从明年 1 月起控制参众两院，沃伦预计将出任参议院银行委员会主席，也就是黄仁勋上周出席听证的那个委员会。（来源：[TNW](https://thenextweb.com/news/warren-jail-time-ai-executives-cfr-speech)、[工商时报（中央社）](https://www.ctee.com.tw/news/20261210700539-430701)）

- **Google 首台商用本地部署量子计算机将落户 MIT。** Google Quantum AI 12 月 9 日宣布与麻省理工学院（MIT）签署其首个商用本地部署量子计算协议。根据这份多年协议，MIT 首次购买专属的本地量子计算系统，由 Google Quantum AI 在 MIT 新建的量子系统实验室负责建造、部署、运营和持续维护，明年开始安装。Google 称，系统将搭载其最新可用的超导处理器，并保留未来升级硬件的路径；用途包括量子模拟、量子纠错与算法测试，以及培养量子人才。Google Quantum AI 创始人 Hartmut Neven 写道，这标志着其系统正「从研究实验室里的实验原型，变成可在实地使用的可靠科学仪器」。（来源：[Google 官方博客](https://blog.google/innovation-and-ai/models-and-research/quantum-computing/google-quantum-computer-mit/)、[路透社](https://www.reuters.com/technology/google-install-quantum-computer-mit-first-on-premises-deployment-2026-12-09/)）

- 【传言】DeepSeek 据报寻求约 2500 亿美元的上海 IPO 估值。路透社 12 月 10 日独家报道，援引两名知情人士称，DeepSeek 计划在上海科创板上市，目标估值约 2500 亿美元，力争在 2027 年 2 月 6 日（春节）前递交申请材料，预计 2027 年年中前后上市；知情人士预计监管审核会加快。这一估值接近其 10 月融资后估值（逾 6000 亿元人民币，约 900 亿美元）的三倍；6 月首轮外部融资时估值约 3510 亿元人民币。知情人士称，公司预计提价和机构客户增加将推动营收增长，但时间表和估值尚未最终确定，仍可能调整。DeepSeek 尚未公开回应，其财务数据也未公开。（来源：[路透社](https://www.reuters.com/world/china/deepseek-weighs-250-billion-ipo-valuation-filing-by-early-february-people-say-2026-12-10/)、[TNW](https://thenextweb.com/news/deepseek-250bn-ipo-valuation-shanghai-reuters)、[路透社在 X 上的帖子](https://x.com/Reuters/status/2131041354771841090)）
