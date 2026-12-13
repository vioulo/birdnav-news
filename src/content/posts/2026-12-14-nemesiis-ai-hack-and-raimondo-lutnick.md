---
title: "AI 黑客 13 小时入侵 81 台美国政府服务器、雷蒙多指责卢特尼克让中国在 AI 竞赛中追了上来，以及 WhatsApp 今起封禁第三方 AI 助手"
description: "Infrawatch 称讲中文的攻击者借 AI 进攻框架 ARTEX 和 IIS 漏洞 NemesIIS，13 小时内在 81 台美国政府服务器上植入 Web Shell；前商务部长雷蒙多在 ABC《本周》指责卢特尼克放松对华芯片出口管制；特朗普签署 NSPM-19，要求联邦机构用「超级智能」工具加固系统；WhatsApp 12 月 14 日起限制第三方 AI 助手；约 200 名研究者联名反对 OpenAI 和 Anthropic 限制密码学研究；英国原子能管理局遭网络攻击。"
date: 2026-12-14
tags:
  - AI
  - 安全
  - 政策
  - 芯片
type: digest
note: "AI 网络攻击、芯片出口管制之争与 AI 助手平台之战"
---

周末的科技新闻几乎被网络安全占满：一个 12 月 8 日才打上补丁的微软 IIS 漏洞，第二天就被一个借助 AI 框架的攻击者用来批量入侵美国政府网站；白宫同一周签署备忘录，要求联邦机构反过来用 AI 给自家系统排雷。华盛顿的另一条主线是芯片出口管制：前任商务部长雷蒙多周日公开指责现任部长卢特尼克，而卢特尼克本人据报正在私下把责任推给财长贝森特。平台层面，Meta 旗下的 WhatsApp 从今天起把多家第三方 AI 助手挡在门外。

## 今日要闻

- **Infrawatch：讲中文的攻击者借 AI 进攻框架，13 小时内入侵 81 台美国政府服务器。** NemesIIS（CVE-2026-142748）是 Microsoft IIS 上 ASP.NET（.NET Framework）的一个严重级（CVSS 9.8）免认证远程代码执行漏洞，只需一个未经认证的 HTTP 请求，就能在默认安装、未做任何改动的 IIS 网站上执行代码；ASP.NET Core（.NET 5 及以后）不受影响，但 Exchange、SharePoint、WSUS 等基于 ASP.NET Framework 的微软产品同样需要打补丁。据安全公司 Ethiack 整理，漏洞由 Searchlight Cyber 的 Adam Kues 在借助 OpenAI Daybreak 模型对 IIS 做了约一个月审查后发现，12 月 2 日报告给微软，微软 12 月 8 日随 .NET Framework 安全更新修复。威胁情报公司 Infrawatch 12 月 11 日发布报告称，一名讲中文的攻击者使用名为 ARTEX 的 AI 智能体进攻框架，在 12 月 9 日至 10 日不到 13 小时内，在 81 台美国政府服务器上植入了 Web Shell 后门，其中 31 台取得了系统级控制；受害者包括 7 个联邦机构（其中 3 个负有国家安全职责）、3 个联邦法院、10 个州政府机构和 45 个市级政府部门。Infrawatch 称首次利用尝试出现在补丁公开约一天后，AI 智能体在 13 小时里执行了至少 928 项任务，平均每分钟超过一项；它是通过攻击者暂存服务器上一个公开目录里暴露的 Web Shell 登记表追踪到这些入侵的，相关信息已在发布前披露给美国网络安全和基础设施安全局（CISA）。以上入侵规模和归因均为 Infrawatch 的单方面结论。（来源：[Infrawatch](https://infrawatch.com/blog/artex-us-government-servers-nemesiis)、[Ethiack](https://ethiack.com/info-hub/research/nemesiis-cve-2026-142748)）

- **雷蒙多：卢特尼克放松出口管制，「让中国在 AI 竞赛中追了上来」；卢特尼克据报私下把责任推给贝森特。** 拜登政府时期的商务部长吉娜·雷蒙多 12 月 13 日在 ABC《本周》节目中说，现任商务部长霍华德·卢特尼克「撤销了我设下的出口管制，又什么都没做、什么都没拿来替代」，「中国在嘲笑我们……而我们却在打瞌睡」。她此前在周二的《纽约时报》评论文章中指责卢特尼克「失职」，称商务部「浪费了两年宝贵时间」，为了英伟达的短期市场利益拿美国的 AI 领先地位冒险。卢特尼克周三在 X 上回应，称雷蒙多想「改写历史」，并指出她 2023 年曾说英伟达「能够、将会、也应该」向中国出售 AI 芯片；雷蒙多周日表示坚持当时的说法，但强调洗碗机里的普通芯片和最先进的 AI 芯片有本质区别。她没有回答卢特尼克是否应被弹劾，但说「调查肯定是必要的」。美国贸易代表格里尔在同一节目中反驳称，商务部过去两年一直专注于执法。另据 Clash Report 转述 Punchbowl News 的报道，卢特尼克本周致电多名共和党参议员（包括参议院银行委员会成员），称自己只是在执行由财长贝森特制定的对华策略；商务部发言人称这一报道「完全是谎言」，财政部则称把出口管制的缺陷归咎于贝森特「不可能」。卢特尼克定于 12 月 17 日（周四）就英伟达对华芯片出口问题出席参议院银行委员会听证。（来源：[ABC News](https://abcnews.com/Politics/raimondo-lutnick-enabled-china-gain-ground-us-ai/story?id=138883963)、[Clash Report](https://clashreport.com/world/articles/lutnick-bessent-nvidia-chips-blame-c6n0cqju99k)）

- **特朗普签署 NSPM-19，要求联邦机构用「超级智能」工具清查并修补系统漏洞。** 白宫 12 月 11 日发布第 19 号国家安全总统备忘录，标题为《在超级智能时代加强美国网络安全》，通篇把先进 AI 称为「超级智能」（SI）。备忘录要求各联邦民事机构在授权且有效的前提下使用 SI 模型和工具：30 天内建立并动态维护面向互联网的 IT 和 OT 系统清单；90 天内完成全面风险评估，按风险优先级修补漏洞，无法及时修补的要采取并记录控制措施，并撤掉非必要的互联网暴露面；60 天内识别高影响系统并对其做更深入的漏洞扫描；180 天内把漏洞分析扩展到其余系统；12 个月内淘汰或替换过时及停止支持的系统。关键基础设施方面，国家网络总监须在 60 天内向总统报告与美国领先 SI 和网络安全公司开展自愿技术合作的方案，CISA 则要发起推广现有公私网络安全工具的协调行动。（来源：[白宫](https://www.whitehouse.gov/presidential-actions/2026/12/national-security-presidential-memorandum-nspm-19/)）

- **WhatsApp 12 月 14 日起限制第三方个人 AI 助手，Instinct、Twin 被迫撤出大部分市场。** 据 TechCrunch，AI 创业公司 Instinct 首席执行官 Noah Shinn 表示，其个人 AI 智能体将于 12 月 14 日从 WhatsApp 下架，只在欧洲、巴西和土耳其等监管机构已出手阻止 Meta 封锁竞争对手的地区保留；Instinct 本周已在美国上线 RCS 短信渠道，并推出 Android 应用和 iOS 测试版。另一家 AI 智能体公司 Twin 的首席执行官 Hugo Mercier 也在 X 上说，Meta 给了他们 30 天时间，在全球大部分地区关停 WhatsApp 上的服务。与此同时，Meta 正在推广自家智能体 Muse，Sensor Tower 称其下载量已超过 3500 万、日活 690 万。TechCrunch 指出，英国竞争和市场管理局（CMA）本周已就 Meta 在 WhatsApp 上封锁其他智能体展开调查。（来源：[TechCrunch](https://techcrunch.com/2026/12/10/ai-agent-instinct-rolls-out-its-own-app-ahead-of-whatsapp-removal/)）

- **数十名密码学和安全研究者联名批评 OpenAI 与 Anthropic 限制用模型做密码学研究。** 据《科学美国人》，一封落款 12 月 11 日的公开信由全球多所大学的研究者签署，信中承认 AI 的进步暴露了一些曾被认为可靠的加密方案的弱点，但认为 OpenAI 和 Anthropic 限制独立研究者用模型探查安全问题，长远看反而更危险：「公众有正当利益阻止攻击者用前沿模型入侵关键系统，也同样有利益确保防御者能在攻击者利用之前发现并修复弱点。由于对手可以用其他模型寻找同样的漏洞，妨碍防御者的限制会让攻击者占得先机。」签名者之一、哈佛大学和多伦多大学的安全研究者 Bruce Schneier 说：「你以为 Anthropic 封掉了，中国人就会停止用他们自己的模型做密码学研究吗？」此前 Anthropic 宣布禁止 Claude 用户设计破解常用密码学的方法，并承认这可能「误伤一些不违规的工作，包括新密码学的设计和数学研究」。（来源：[《科学美国人》](https://www.scientificamerican.com/article/scientists-call-out-anthropic-openai-saying-preventing-ai-from-codebreaking-is-riskier-in-the-long-term/)）

- **英国原子能管理局遭网络攻击，暂停部分业务。** 英国原子能管理局（UKAEA）12 月 11 日在官网发布通告，称发生网络安全事件后，已出于预防目的关闭部分微软服务，所有运营场所和活动「安全可控」，正与英国国家网络安全中心（NCSC）及外部专家合作应对，并分阶段恢复正常运营。据《卫报》援引《星期日泰晤士报》的调查，事件始于 12 月 9 日（周三），员工至今仍无法使用微软邮件和 Teams 等服务；UKAEA 称事件已得到控制，但没有披露原因和攻击者，并表示「没有证据表明有敌对国家或犯罪网络参与」。UKAEA 是英国国家核聚变实验室，在卡勒姆等地开展聚变研发。（来源：[UKAEA](https://www.ukaea.org/news/incident-update/)、[《卫报》](https://www.theguardian.com/technology/2026/dec/12/uk-nuclear-research-agency-cybersecurity-breach)）
