---
title: "英伟达拟对海外 Vera Rubin 芯片搞留权分成、亚马逊微软获准加入白宫 AI 协议，以及 Meta 与谷歌同场角逐实时语音"
description: "彭博称英伟达正就 Vera Rubin 200 芯片向海外云厂商推「留权分成」新商业模式，每小时租金拟先抽头 5 美元；特朗普批准亚马逊和微软签署白宫自愿性 AI 安全协议，签约巨头增至八家；Meta 发布面向开发者的实时语音模型 Muse Realtime Voice；谷歌推出 Gemini Live 1 与首个全双工模型 Gemini Live Duplex 1；Perplexity 以 MIT 协议开源 3210 亿参数多智能体研究模型 Hydra 1 Flash；Replit 收购开源编程智能体 Cline；台积电确认 226 亿美元得州 2 纳米晶圆厂计划。"
date: 2026-12-18
tags:
  - AI
  - 芯片
  - 政策
  - 开源
type: digest
note: "芯片卖断变留权分成、白宫收编云巨头，实时语音与多智能体研究齐头并进"
---

芯片和算力生意的底层规则正在改写：英伟达打算把卖给海外云厂商的新一代 Vera Rubin 服务器留在自己名下，改按每小时 GPU 租金分成，从卖铲子变成算力网络的直接运营方。政策端，白宫自愿性 AI 安全协议把亚马逊和微软也拉了进来，八大科技巨头基本集齐。产品和开源这边同样热闹——Meta 和谷歌先后放出主打低延迟交互的实时语音模型，Perplexity 则把 3210 亿参数的多智能体研究模型按 MIT 协议直接开源。

## 今日要闻

- **英伟达拟对海外 Vera Rubin 芯片推行「留权分成」模式，每小时租金先抽头 5 美元。** 据彭博 12 月 17 日援引知情人士报道，英伟达正就新一代 Vera Rubin 200 芯片向海外云服务商提出新的商业条款：英伟达保留美国以外数据中心服务器的所有权，要求云厂商签多年协议，并按 GPU 小时租金分成。方案设想由英伟达先拿走每小时大约前 5 美元的租金，5 美元至约 8 美元的部分归云厂商，超过 8 美元的收入再由双方分成；服务器闲置时，英伟达还可能保留向云厂商回租的权利。该安排主要针对美国以外出货的 Vera Rubin 芯片，公司也在探讨将其用于部分美国本土部署。黄仁勋上周曾表示，转向这一模式有助于防止芯片经区域云厂商走私流向中国。知情人士称细节仍在敲定中、仍可能调整，英伟达对此拒绝置评。（来源：[彭博（经 Yahoo Finance 转载）](https://finance.yahoo.com/technology/ai/articles/nvidia-proposes-revenue-sharing-terms-184055921.html)、[彭博原文](https://www.bloomberg.com/news/articles/2026-12-17/nvidia-proposes-new-revenue-sharing-terms-to-cloud-providers)）

- **特朗普批准亚马逊与微软加入白宫自愿性 AI 安全协议，签约巨头增至八家。** 特朗普在 Truth Social 发文称，已同意让亚马逊和微软签署《白宫超级智能协议》（White House Accord on Super Intelligence）。此前谷歌、Anthropic、Meta、OpenAI、英伟达，以及代表 SpaceX 旗下 AI 部门的马斯克，已于 9 月 29 日率先签署该协议。协议属于自愿性质，要求开发前沿 AI 模型的企业在训练和部署阶段监测安全风险、设立内部安全团队、引入独立审计方，并交由董事会独立委员会监督。亚马逊表示将通过前沿模型论坛（Frontier Model Forum）与其他签约方协同推进安全标准，微软总裁布拉德·史密斯（Brad Smith）也确认已加入并承诺落实。此前六家原始签约方在 12 月 3 日同意于 12 月 31 日前公布内部控制方案、1 月 31 日前建立最低内控标准，但特朗普未说明亚马逊和微软是否适用同一时间表。（来源：[CNBC](https://www.cnbc.com/2026/12/17/trump-amazon-microsoft-ai-pact.html)、[路透](https://www.reuters.com/business/retail-consumer/trump-says-amazon-microsoft-will-be-allowed-sign-white-house-accord-2026-12-17/)）

- **Meta 发布实时语音模型 Muse Realtime Voice，支持边聊边把任务委派给现有智能体。** Meta 12 月 17 日在 Meta Model API 上线语音到语音模型 Muse Realtime Voice，定位为给开发者现有智能体「配上一张低延迟的嘴」。开发者既可以通过客户端委派接入自己的智能体，保留原有工具、策略和工作流，也可以通过服务端委派直接把工具交给 Muse 推理模型，让后台并行查资料、跑工具，同时语音对话不中断、结果在轮次间自然带回。该模型提供超过 200 种音色、支持 11 种语言，并允许微调人设与响应等待时长；定价为每分钟会话 0.02 美元（按秒计费），另加委派推理产生的 token 费用。（来源：[Meta AI 开发者博客](https://dev.meta.ai/resources/blog/introducing-muse-realtime-voice)）

- **谷歌推出 Gemini Live 1 与首个全双工模型 Gemini Live Duplex 1，可同时看、听、说。** 谷歌 DeepMind 12 月 16 日发布两款基于 Gemini 4 Live 升级底座的实时音视频对话模型：面向大规模生产的 Gemini Live 1 支持 70 多种语言和 2000 多种音色，强化了多语言任务完成度，以及在思考和执行多步工具调用时的流畅播报，即日起登陆 Google AI Studio 和 Gemini 移动应用；Gemini Live Duplex 1 则是谷歌首款全双工模型，能够通过摄像头和音频同时看、听、说，用户不用等它说完再接话，可随时自然打断并实时协作，即日起在 Google AI Studio 开放体验。（来源：[谷歌官方博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)）

- **Perplexity 以 MIT 协议开源 3210 亿参数多智能体研究模型 Hydra 1 Flash。** Perplexity 放出 Hydra 1 Flash 的合并 FP8-GPTQ 量化权重及独立 Rust 运行框架与 CLI，全部采用 MIT 协议。该模型基于智谱的 `zai-org/GLM-5.3-Flash`（总参数 3210 亿，每层 288 个专家、每次激活 8 个），通过纯强化学习后训练得到，在 1000 块英伟达 GB300 GPU、1.2 万个沙盒环境上训练了约 2120 亿 token（耗时约 5 天），且不对智能体之间的通信消息做人工监督。在内部基准 WANDR 上，将协作智能体规模从 1 个扩到 4 个，高推理档位的平均奖励从 65.5% 升至 80.6%，同时建模延迟从 97 分钟降至 69.3 分钟；在 Vals AI 的独立评测中，截至 12 月 16 日它在 Legal Research Bench v2 居开源权重模型第一（55.77%，单次成本 0.09 美元，高于基座模型的 47.60% 与 0.23 美元），在 Finance Agent v2.1 上也以 0.06 美元成本达到 63.52%。（来源：[Hugging Face 模型页](https://huggingface.co/perplexity-ai/hydra-1-flash)、[GitHub 仓库](https://github.com/perplexityai/hydra)、[技术报告 PDF](https://r2cdn.perplexity.ai/research/perplexity-hydra-1.pdf)）

- **Replit 宣布收购开源 AI 编程智能体 Cline，创公司迄今最大并购。** Replit 12 月 16 日宣布收购由 Saoud Rizwan 创立的 Cline，未公开交易金额，但称这是 Replit 成立以来第四次、也是规模最大的一笔收购。Cline 开发的开源 AI 编程智能体累计下载量已超过 1500 万次，客户覆盖三星、SAP 和甲骨文等企业工程团队，其全员将立即并入 Replit。Replit 表示，公司平台目前已进入 86% 的《财富》500 强企业，收购 Cline 主要是把后者的本地私有化部署能力与 Replit 云平台及新近推出的 Cloud Agents 结合，让企业能自主决定智能体运行位置与底层模型。（来源：[Replit 官方公告](https://replit.com/news/replit-acquires-cline)）

- **台积电确认投资 226 亿美元在得州建 2 纳米晶圆厂，三星同日加码三座得州新厂。** 据 CNBC 12 月 16 日报道，台积电正式确认将斥资 226 亿美元，在休斯敦西北约 90 英里的得克萨斯州布拉索斯县（Brazos County）3200 英亩土地上建设并运营 2 纳米晶圆厂，董事长兼 CEO 魏哲家称扩产是回应强劲的结构性市场需求。即将卸任的得州州长格雷格·阿博特（Greg Abbott）前一日已率先披露该项目，称一期将创造 2099 个岗位，并依托规模 14 亿美元的得州芯片法案及税收优惠提供支持。同日早些时候，三星也宣布将在得州再建三座晶圆厂，使其在得州的累计投资规模达到 1330 亿美元。（来源：[CNBC](https://www.cnbc.com/2026/12/16/abbott-cements-legacy-with-tsmcs-22-billion-texas-expansion-plan.html)）

- 【传言】**谷歌被曝在内部构建中筹备新模型 Gemini Helium，公开 API 同步出现 MAX 推理档位。** 据追踪测试版动向的 TestingCatalog 12 月 17 日报道，谷歌 Antigravity Insiders 构建版本中出现了 `gemini-helium-medium`（Gemini Helium Medium）的引用，模型菜单下方也新增了 Agents 分类；此前外界曾猜测 Helium 可能对应 Flash-Lite 定位或内部检查点。另据开发者发现，公开的 Gemini API 定义中刚新增了 `MAX` 推理（thinking）档位，引发业内猜测谷歌近期还将发布新模型。谷歌尚未就上述线索作出官方说明。（来源：[TestingCatalog](https://www.testingcatalog.com/google-prepares-gemini-helium-and-antigravity-agents-menu/)）
