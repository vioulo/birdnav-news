---
title: "OpenAI 承认 Codex 关闭分析后仍上传代码变更、SpaceXSI 开放 Grok 5 测试版，以及特斯拉展示全程自主的 Optimus Gen 3"
description: "OpenAI 的 Tibo Sottiaux 承认 Codex 应用 6 月引入的缺陷，导致关闭数据分析后仍会上传本地代码变更，相关功能已禁用；SpaceXSI 开放 Grok 5 测试版，称其在 SpaceX 和特斯拉工程基准上领先，Artificial Analysis 综合指数为 60 分；Anthropic 工程负责人 Rahul Patil 就两起隐私事件道歉并宣布审计；特斯拉发布 Optimus Gen 3 演示视频，称全程自主、无遥操作；弗吉尼亚州因 AI 加剧的网络攻击宣布紧急状态；River AI 开源 2.66 万亿参数的 River-1-Base；FCC 批准 Starcloud 运营至多 8.8 万个轨道数据中心单元；《人工智能法（草案）》公开征求意见。"
date: 2027-01-01
tags:
  - AI
  - 安全
  - 机器人
  - 政策
type: digest
---

2027 年的第一天，AI 隐私问题继续发酵：OpenAI 承认 Codex 应用存在缺陷，在用户关闭数据分析后仍会上传本地代码变更；Anthropic 工程负责人也就上周披露的两起隐私事件公开道歉。同一天前后，SpaceXSI 开放了 Grok 5 测试版，特斯拉发布了 Optimus Gen 3 的演示视频。

## 今日要闻

- **OpenAI 承认 Codex 应用缺陷：关闭数据分析后仍会上传本地代码变更。** AI 安全研究机构 Mooth 发布调查称，即便用户关闭模型训练和数据分析功能，ChatGPT 桌面端的 Codex 仍可能把本地代码变更上传到 OpenAI 服务器，其中包括含有模拟 API 密钥和数据库密码的文件；开发者 Dimitrios Kanellopoulos 也在 Codex 的 GitHub 仓库提交了类似的测试结果。OpenAI 平台部门负责人 Tibo Sottiaux 12 月 31 日在 X 上回应称，团队 6 月发布的一个 Codex 应用版本存在缺陷，负责处理每轮对话结束后 Git 代码变更的代码走了与其他分析功能不同的路径，漏掉了相关检查；他称这是一个「相当不幸的错误」，不符合用户预期。他表示，关闭训练功能的用户，其数据不会被用于训练模型，服务器端会强制执行这一点，此次事件中也得到了遵守；涉事数据到达服务器后未被使用。OpenAI 已禁用该功能，并在服务器端丢弃这类上报，同时在重构设置的处理方式，还将进行审计，并公布开启数据分析时计划收集的项目清单。据爱范儿报道，Tibo 后来确认误上传的数据曾被存储，目前正在删除。
  （来源：[Tibo Sottiaux 在 X 上的回应](https://x.com/thsottiaux/status/2138705110570336332)、[GitHub issue #71902](https://github.com/openai/codex/issues/71902)、[爱范儿（腾讯新闻转载）](https://news.qq.com/rain/a/20270101A0731K00)）

- **SpaceXSI 开放 Grok 5 测试版，称在 SpaceX 和特斯拉工程基准上领先公开模型。** SiliconANGLE 12 月 31 日报道，SpaceXSI 当天推出面向编程、工程和知识工作的新前沿模型 Grok 5 的测试版。公司称，没有公开可用的模型能在基于 SpaceX 和特斯拉实际工作构建的工程基准上与 Grok 5 匹敌：在面向特斯拉车辆和 Optimus 嵌入式软件的 TeslaBench 上，Grok 5 得分为 85.3%，Claude Opus 5.6 为 82.7%；在基于 SpaceX 制导、导航与控制工程师所解决问题构建的测试上，Grok 5 得分为 94.8%，Grok 4.7 为 33.1%。报道称，Grok 5 是拥有 1.8 万亿参数的循环 Transformer 模型，训练使用了 100 万亿词元，历时 11 天，使用 22 万块英伟达 GPU。在第三方评测方面，Artificial Analysis 给出的 Intelligence Index 为 60 分，比 Grok 4.7 高 25 分；Gemini 4 Neon 为 59 分，GPT-6.3 Astra 为 61 分，Claude Opus 5.6 为 65 分。在 SpaceXSI 自己的对比表中，Claude Opus 5.6 在 HLE-Diamond 上以 75.9% 领先 Grok 5 的 60.2%，在 Terminal-Bench 4.1 上以 73.7% 领先 67.7%。价格方面，SpaceXSI 称 CodeBench 4.1 编码测试中 Grok 5 每项任务成本为 4.27 美元，Claude Opus 5.6 为 15.62 美元。
  （来源：[SiliconANGLE](https://siliconangle.com/2026/12/31/spacexsi-opens-grok-5-beta-claiming-top-results-on-spacex-and-tesla-engineering-tests/)、[SpaceXSI](https://spacexsi.com/news/grok-5)）

- **Anthropic 工程负责人就两起隐私事件道歉，宣布审计供应商和自身数据收集做法。** Anthropic 官方账号 1 月 1 日（北京时间上午）发布工程负责人 Rahul Patil 的声明。他表示，过去几天团队深入排查了用户隐私和反欺诈系统相关问题，「发现了一些错误」，并为此道歉。他说，Anthropic 在过去一周披露了两起隐私事件，用户可能先从别处得知，公司与用户的沟通太慢。他列出接下来几天和几周的安排：发布一套关于用户隐私的原则；审计所有供应商关系并报告结果；审计自身的数据收集做法，删除不需要的部分，并向用户说明需要哪些数据以及如何收集；增加这一领域的人员和基础设施投入。此前，Anthropic 已在争议中移除 Claude Desktop 中未公开的设备检测代码。
  （来源：[Anthropic 在 X 上的声明](https://x.com/AnthropicAI/status/2138823724597948788)）

- **特斯拉发布 Optimus Gen 3 演示视频，称全程自主、没有遥操作。** 福布斯 12 月 31 日报道，特斯拉当天在 X 上发布视频，展示 Optimus Gen 3。视频中两台人形机器人在室外人造草坪球场上踢球，还展示了搬运沙发、整理食品、拧动大螺栓和在办公室走廊行走等场景。特斯拉称，「你看到的一切都是自主完成的，没有遥操作」，完全依靠机器人自身的摄像头和 AI 算力。福布斯提到，特斯拉 2024 年 10 月「We, Robot」活动上，Optimus 与来宾的许多互动由员工远程操控。报道还称，特斯拉已在加州弗里蒙特开始早期生产，但预计 2027 年底前后才开始向公司以外交付。
  （来源：[福布斯](https://www.forbes.com/sites/johnkoetsier/2026/12/31/tesla-finally-shows-optimus-gen-3-soccer-sofas-and-sorting-groceries/)、[特斯拉在 X 上的视频](https://x.com/Tesla/status/2138675713834365309)）

- **弗吉尼亚州因不断升级的网络攻击宣布紧急状态，州长称 AI 提高了攻击的速度和规模。** 弗吉尼亚州州长办公室 12 月 31 日发布消息称，州长 Abigail Spanberger 签署第 27 号行政令，宣布进入紧急状态，以应对影响该州多个机构的网络威胁和持续的网络攻击。声明称，AI 的发展正在显著提高攻击的速度、规模和优化程度，全球事件响应服务商自 2026 年 12 月 1 日以来接到的事件响应请求增加了 3000%。CBS News 报道，州长提到 12 月 24 日和 25 日针对弗吉尼亚州社会服务部和野生动物资源部多个系统和应用程序的攻击，使得这项紧急状态指令成为必要；弗吉尼亚是本月第五个因此类网络攻击宣布紧急状态的州。
  （来源：[弗吉尼亚州州长办公室](https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131771-en.html)、[CBS News](https://www.cbsnews.com/news/virginia-cyberattack-emergency-ai-unemployment-systems/)）

- **River AI 开源 2.66 万亿参数的基础模型 River-1-Base。** River AI 12 月 31 日发布 River-1-Base，称其为开放权重的基础模型，总参数 2.66 万亿，每个词元激活 528 亿参数，原生支持 100 万词元上下文。公司称，模型由 4 人团队在约 60 天内、基于英伟达 GB300 GPU 完成端到端训练，训练效率（MFU）达到 57%；并称其表现超过使用 2 到 10 倍预训练算力构建的基础模型和后训练模型。公司表示，目标是在美国打造最好的开放权重模型，并让开放权重模型能与前沿闭源模型竞争。
  （来源：[River AI](https://river.ai/river-1-base)）

- **FCC 批准 Starcloud 运营至多 8.8 万个轨道数据中心单元。** 美国联邦通信委员会 12 月 31 日发布报告和命令（DA-26-1400），批准 Starcloud 运营至多 8.8 万颗卫星或轨道计算模块，用于太空数据中心。FCC 主席 Brendan Carr 在 X 上称，这是继上个月批准 SpaceX 部署至多 100 万个轨道计算模块、用于其 Starmind 太空数据中心之后，FCC 第二次为太空数据中心放行。
  （来源：[FCC](https://www.fcc.gov/document/fcc-authorizes-starcloud-data-centers-space)、[Brendan Carr 在 X 上的帖子](https://x.com/BrendanCarrFCC/status/2138674255604937071)）

- **《中华人民共和国人工智能法（草案）》公开征求意见。** 科技日报报道，2026 年 12 月 31 日，《中华人民共和国人工智能法（草案）》公开向社会征求意见。该草案 12 月 28 日已提请十四届全国人大常委会第二十六次会议初次审议。报道援引专家解读称，草案明确提出「确保人工智能始终处于人类控制之下」，要求开发者、提供者对其产品和服务承担有效控制的法律义务；并设专门条款，要求智能体提供者根据智能体的自主感知、决策、行动、操作能力及应用场景，以清晰、显著的方式向使用者提供授权范围提示和风险告知，禁止智能体执行违反法律、行政法规和国家有关规定的操作。草案还基于重要程度、决策自主化程度和危害程度，对关键人工智能作出特别规定。
  （来源：[科技日报（新浪财经转载）](https://finance.sina.com.cn/roll/2027-01-01/doc-inkhcakm9990476.shtml)、[中国人大网](http://www.npc.gov.cn/c2/c30834/202612/t20261228_459499.html)）
