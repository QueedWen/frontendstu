# Gemini 与 Kimi：AI 应用前端、交互与心智模型研究笔记

> 研究切片：Google Gemini、Moonshot AI Kimi  
> 访问日期：2026-07-29  
> 研究目的：为 AI 原生体验工程（AIXE）提取可复用的前端设计、交互与用户心智模型，而不是评选“谁更好看”。  
> 证据等级：官方真实 UI、官方帮助中心、官方产品页与官方博客。  
> 状态标记：`【观察】` 是页面或官方资料中可直接验证的事实；`【推断】` 是基于观察的解释；`【建议】` 是方法论层面的设计主张。

---

## 0. 研究边界与访问状态

### 0.1 访问样本

| 产品 | 页面 | 页面类型 | 访问状态 | 本次能直接观察到的范围 |
|---|---|---|---|---|
| Gemini | [gemini.google.com](https://gemini.google.com/) | AI 应用 | 公开、未登录 | 未登录首页、输入器、附件与语音入口的视觉层级 |
| Gemini | [Gemini Apps Help](https://support.google.com/gemini/) | 官方帮助 | 公开 | 登录后模型、文件、Canvas、Deep Research、历史、分享、引用、隐私等行为规则 |
| Gemini | [2026 Gemini 更新](https://blog.google/innovation-and-ai/products/gemini-app/next-evolution-gemini-app/) | 官方产品发布/营销 | 公开 | Neural Expressive、Daily Brief、Spark、Omni 与代理权限边界 |
| Kimi | [kimi.com](https://www.kimi.com/) | AI 应用 | 已登录 | 首页、一级导航、历史区、输入器、模型与思考强度选择、能力快捷入口 |
| Kimi | [kimi.com/deep-research](https://www.kimi.com/deep-research) | AI 应用 | 已登录 | Deep Research 独立入口、专用输入提示、案例与模型显示 |
| Kimi | [Kimi Help Center](https://www.kimi.com/help) | 官方帮助 | 公开 | Agent、项目、记忆、插件、定时任务、研究、网站、文件与错误恢复规则 |
| Kimi | [Kimi Features](https://www.kimi.com/features/) | 营销/能力索引 | 公开 | Websites、Slides、Sheets、Docs、Deep Research 的能力定位 |

### 0.2 证据限制

- 【观察】Gemini 的真实应用 UI 本次仅在未登录态直接观察；登录后界面与交互主要依据官方帮助文档和官方发布材料。
- 【观察】Kimi 的真实应用 UI 在已登录态观察，但没有发送 Prompt、运行 Agent、安装插件或发布网站，因此没有制造外部任务、消耗额度或改变账号数据。
- 【观察】没有使用或记录任何个人聊天内容；研究只采集结构、标签、控件和产品行为。
- 【观察】没有完成系统性的移动端、屏幕阅读器、键盘全流程和多语言布局测试。
- 【推断】产品会受账号、订阅、地区、语言、灰度发布和 A/B 实验影响，因此本笔记应视为 2026-07-29 的时间切片。
- 【建议】后续引用本笔记时，应保留“访问日期、账号状态、地区/语言、订阅层级”四个上下文字段。

---

## 1. 跨产品结论摘要

### 1.1 两种主导心智模型

| 维度 | Gemini | Kimi |
|---|---|---|
| 首要隐喻 | 一个统一的、可逐步获得更多上下文与行动能力的助手 | 一个以会话为入口、面向多类交付物的 AI 工作台 |
| 首屏复杂度策略 | 未登录态几乎只暴露输入；能力逐步展开 | 登录态在侧栏和输入器附近直接展示能力地图 |
| 用户起点 | “我现在想问或表达什么？” | “我现在要聊、研究、做 PPT、写文档、建网站还是处理表格？” |
| 能力组织 | 模型、Connected Apps、Gems、Canvas、Deep Research、Spark 等围绕统一助手展开 | Chat、Agent、Agent Swarm、Deep Research、Docs、Sheets、Slides、Websites、Tasks、Plugins 等并列或分层展开 |
| 产物模型 | 回答可以升级为 Canvas 文档、应用、幻灯片、音频、研究报告 | 产物类型先成为入口，任务最终交付 Word、PDF、Excel、Slides、网站或研究报告 |
| 自主性表达 | 从回答助手逐步走向主动 Brief 和后台 Agent，强调“under your direction” | 直接把 Agent、集群、深度研究与后台任务呈现在主导航 |
| 信任抓手 | Sources、Double-check、活动控制、临时聊天、连接应用权限、高风险动作确认 | 可追踪引用、工具使用提示、版本/预览/发布分离、插件授权、可见任务进度 |

### 1.2 最重要的设计差异

- 【观察】Gemini 未登录首页是大面积白色画布，中央只有带柔和蓝色光晕的圆角输入器；可见控件仅包含文本输入、左侧 `+` 和右侧麦克风。[真实应用](https://gemini.google.com/)
- 【推断】Gemini 采用“先表达意图，再由系统展开能力”的渐进披露模式，降低第一次进入时的决策成本。
- 【观察】Kimi 已登录首页使用固定左侧栏，将“我的 Kimi / 定时任务 / PPT / 集群 / 深度研究 / 文档 / 网站 / 表格 / Kimi Work / Kimi Code / Kimi Claw”等入口并列展示；中央输入器下方再次提供交付物快捷入口。[真实应用](https://www.kimi.com/)
- 【推断】Kimi 将“AI 能生成哪一种工作成果”作为首要导航维度，降低专业用户发现 Agent 能力的成本，但也提高了新用户理解产品分类的负担。
- 【建议】产品早期若只有一两个高频任务，优先采用 Gemini 式单入口；能力已形成稳定产品族、用户会按交付物选工具时，可采用 Kimi 式工作台，但必须控制术语重叠。

---

## 2. Gemini 案例

## 2.1 产品概念模型

### 直接证据

- 【观察】Gemini 官方帮助将产品称为 Gemini Apps；用户可以在聊天中输入 Prompt，并可进一步使用文件、模型、Connected Apps、Gems、Canvas 和 Deep Research。[Use Gemini Apps](https://support.google.com/gemini/answer/13275745?hl=en)
- 【观察】Gems 是可复用的特定指令集合，用户可以为重复任务创建具有目标、偏好与文件上下文的定制专家。[Gems 官方帮助](https://support.google.com/gemini/answer/15236405?hl=en)
- 【观察】Canvas 是与 Gemini 共同编辑文档、应用、幻灯片或代码的独立工作空间，还能由已有内容继续生成 Quiz、Infographic、Web page、Audio Overview 等新产物。[Canvas 官方帮助](https://support.google.com/gemini/answer/16047321?co=GENIE.Platform%3DDesktop&hl=en)
- 【观察】Deep Research 会先建立研究计划，允许用户编辑计划，然后执行后台研究并生成可打开、分享或导出的报告。[Deep Research 官方帮助](https://support.google.com/gemini/answer/15719111?hl=en)
- 【观察】Google 在 2026 年将 Gemini 的方向描述为从回答问题的助手扩展为主动、可后台运行的 Agent；Daily Brief 是个性化晨间摘要，Spark 是持续运行的个人 Agent。[2026 官方发布](https://blog.google/innovation-and-ai/products/gemini-app/next-evolution-gemini-app/)

### 概念关系推断

```text
Google Account
└── Gemini
    ├── Chat（一次连续交流）
    │   ├── Prompt / Response
    │   ├── File / Connected App context
    │   └── Model / Thinking level
    ├── Gem（可复用的角色、规则与参考资料）
    ├── Canvas（可编辑产物空间）
    ├── Deep Research（长时、可计划的后台研究任务）
    ├── Personal Intelligence
    │   ├── Memory / past-chat personalization
    │   └── Instructions
    └── Proactive Agent
        ├── Daily Brief
        └── Spark
```

- 【推断】Gemini 的基础对象仍是 `Chat`，而 Gem、Canvas、Deep Research 和 Spark 分别向“复用规则”“编辑产物”“后台任务”“持续代理”扩张。
- 【推断】其核心认知挑战不是“用户会不会聊天”，而是用户能否理解：聊天、产物、记忆、连接数据和代理权限的作用域不同。
- 【建议】设计类似产品时，应在界面中明确显示当前作用域：`本轮 Prompt`、`当前 Chat`、`当前 Gem/Project`、`跨 Chat 记忆`、`已连接外部应用`、`后台 Agent`，不能只在设置页解释。

## 2.2 信息架构与导航

### 未登录态

- 【观察】2026-07-29 访问 [gemini.google.com](https://gemini.google.com/) 时，页面自动进入 `/app`；主视觉区只出现一个居中的“问问 Gemini”文本框、左侧 `+` 和右侧麦克风，没有历史、模型或功能导航。
- 【观察】官方说明未登录用户不能访问历史、个性化、Connected Apps、文件上传、Gems 和图像生成等需要账号或 Activity 的能力。[Use Gemini Apps](https://support.google.com/gemini/answer/13275745?hl=en)
- 【推断】未登录态的 IA 不是产品全貌，而是“即时试用漏斗”；复杂 IA 被认证边界整体折叠。

### 登录后官方规则

- 【观察】最近聊天位于可展开侧栏；用户可以固定、重命名和删除聊天。[Recent chats 官方帮助](https://support.google.com/gemini/answer/13666746?hl=en-IN)
- 【观察】模型选择位于底部输入框内部。[模型与订阅官方帮助](https://support.google.com/gemini/answer/14517446?hl=en)
- 【观察】Canvas、Deep Research 和文件都从输入器的 Add files/功能入口开始，而不是要求用户先切换到完全不同的应用。[Canvas](https://support.google.com/gemini/answer/16047321?co=GENIE.Platform%3DDesktop&hl=en) · [Deep Research](https://support.google.com/gemini/answer/15719111?hl=en) · [文件](https://support.google.com/gemini/answer/14903178?co=GENIE.Platform%3DDesktop&hl=en-PH)
- 【推断】Gemini 把 Composer 设计成“能力汇合点”：内容输入、上下文添加、模式/模型选择都围绕发送动作组织。
- 【建议】统一输入器只有在“系统能清楚反馈当前模式与上下文”时才成立。输入框附近至少要显示：当前模型、当前工具/模式、附加上下文、预计资源消耗和隐私作用域。

## 2.3 输入模型

- 【观察】未登录 UI 将键盘输入和语音输入并置；视觉上，文本输入占主导，麦克风是次要图标入口。[真实应用](https://gemini.google.com/)
- 【观察】官方支持在 Prompt 中添加文件、图片、Drive 内容、NotebookLM notebook、代码文件夹或 GitHub 仓库，不同来源受登录、Connected Apps 和订阅限制。[文件上传官方帮助](https://support.google.com/gemini/answer/14903178?co=GENIE.Platform%3DDesktop&hl=en-PH)
- 【观察】Connected Apps 可通过 `@` 显式选择，也可以在适用时由 Gemini 自动使用；如果应用未连接，系统会连接或请求权限。[Connected Apps 官方帮助](https://support.google.com/gemini/answer/13695044?co=GENIE.Platform%3DAndroid&hl=en)
- 【观察】用户可编辑已经提交的 Prompt，更新后系统重新生成回答。[Use Gemini Apps](https://support.google.com/gemini/answer/13275745?hl=en)
- 【推断】Prompt 在 Gemini 中同时承担四种角色：问题、创作说明、工具任务、上下文路由指令。
- 【建议】避免把四种角色都压成没有结构的文本。复杂任务输入器应允许用户看见并编辑：
  - 意图；
  - 输入资料；
  - 数据来源；
  - 输出格式；
  - 模型/思考预算；
  - 是否允许执行动作。

## 2.4 输出、流式状态与再生成

- 【观察】Gemini 支持重新生成最近一条回答，并在不同回答版本之间切换；只允许再生成当前 Chat 的最新回答。[再生成官方帮助](https://support.google.com/gemini/answer/14262426?hl=en-AU)
- 【观察】用户也可通过后续对话要求缩短、扩展、简化或改变语气。[再生成官方帮助](https://support.google.com/gemini/answer/14262426?hl=en-AU)
- 【观察】官方 2026 发布材料称，新的响应表达可以动态加入图片、交互时间线、旁白视频和动态图形，而非始终输出连续长文本。[2026 官方发布](https://blog.google/innovation-and-ai/products/gemini-app/next-evolution-gemini-app/)
- 【观察】本次未直接运行生成，因此没有验证 token 流、Stop 控件、重试动画或网络中断状态。
- 【推断】“回答”正从文本消息转变为运行时编排的复合视图；输出渲染器需要支持可验证的模块、交互与独立错误边界。
- 【建议】生成过程应显式区分：
  1. 已接收；
  2. 规划/思考；
  3. 使用来源或工具；
  4. 正在生成内容；
  5. 部分完成；
  6. 已完成；
  7. 已停止；
  8. 可重试失败。

## 2.5 上下文与文件

- 【观察】Gemini 单个 Prompt 可添加最多 10 个支持的文件；一般文件最高 100 MB，视频最高 2 GB；代码文件夹或 GitHub 仓库最多 5,000 个文件且总大小 100 MB。[文件上传官方帮助](https://support.google.com/gemini/answer/14903178?co=GENIE.Platform%3DDesktop&hl=en-PH)
- 【观察】文件来源包括本地文件、Drive、NotebookLM 和代码仓库；Drive 要求 Keep Activity 开启并连接 Workspace。[文件上传官方帮助](https://support.google.com/gemini/answer/14903178?co=GENIE.Platform%3DDesktop&hl=en-PH)
- 【观察】文件过大、达到滚动限额或超过上下文窗口时，官方帮助给出明确错误类别和恢复建议，如稍后重试、拆分内容、重新上传或升级计划。[文件上传官方帮助](https://support.google.com/gemini/answer/14903178?co=GENIE.Platform%3DDesktop&hl=en-PH)
- 【推断】上下文并非“上传成功就等于完整理解”；产品已承认大文件可能遗漏跨区域联系。
- 【建议】文件 UI 不应只显示上传完成，还应显示：
  - 是否已解析；
  - 本轮是否实际引用；
  - 读取范围；
  - 上下文容量风险；
  - 来源权限；
  - 删除与生命周期。

## 2.6 模型与能力选择

- 【观察】登录后模型选择位于输入器内，官方当前将模型概括为 Flash-Lite、Flash 与 Pro；更高级模型通常更慢、更耗使用额度。[模型官方帮助](https://support.google.com/gemini/answer/14517446?hl=en)
- 【观察】官方还定义 Standard、Extended 和 Deep Think 等思考层级；更高思考层级通常意味着更长等待和更多用量。[Gemini limits 官方帮助](https://support.google.com/gemini/answer/16275805?hl=en)
- 【观察】具体模型名、版本、可用性和限制可能变化，官方页面明确提示这些信息受测试和可用性影响。[Gemini limits 官方帮助](https://support.google.com/gemini/answer/16275805?hl=en)
- 【推断】用户真正选择的不是抽象模型名，而是“速度、质量、模态能力、上下文、成本/额度”的组合。
- 【建议】模型选择器应以任务后果为主、模型品牌为辅，例如：
  - 快速回答；
  - 复杂分析；
  - 最大推理；
  - 视频/图像生成；
  - 后台研究。

## 2.7 工具、连接应用与审批

- 【观察】Connected Apps 涵盖 Gmail、Calendar、Drive、Docs、YouTube、Maps 等；用户可以显式指定应用，某些应用也可自动被使用。[Connected Apps 官方帮助](https://support.google.com/gemini/answer/13695044?co=GENIE.Platform%3DAndroid&hl=en)
- 【观察】个性化连接可能涉及邮件、文件、事件、照片、位置和联系人等敏感上下文；用户可以控制连接和 Activity。[Connected Apps 个性化官方帮助](https://support.google.com/gemini/answer/16836988?hl=en)
- 【观察】Spark 的官方设计边界是：用户决定是否开启、连接哪些应用；高风险动作如花钱或发邮件前会先询问。[2026 Spark 官方发布](https://blog.google/innovation-and-ai/products/gemini-app/next-evolution-gemini-app/)
- 【推断】Gemini 的行动模型正在从“每次点击一个工具”转向“持续代理拥有一组可撤销授权”。
- 【建议】Agent 审批至少分四级：
  1. 只读查询，可自动执行并留痕；
  2. 可逆写入，可按操作或会话授权；
  3. 对外沟通、公开发布、消费等高影响动作，逐次确认；
  4. 不可逆或高风险动作，预览影响范围、二次确认并提供审计记录。

## 2.8 产物模型

- 【观察】Canvas 支持直接编辑文档、应用、幻灯片和代码；可导出到 Google Docs、Google Slides 或 Colab，也可以复制内容、分享链接。[Canvas 官方帮助](https://support.google.com/gemini/answer/16047321?co=GENIE.Platform%3DDesktop&hl=en)
- 【观察】公开分享 Canvas 应用前，界面会要求查看应用信息；共享应用可能使用 Gemini 功能、跨用户共享数据并跨会话保存数据。[Canvas 官方帮助](https://support.google.com/gemini/answer/16047321?co=GENIE.Platform%3DDesktop&hl=en)
- 【观察】Deep Research 报告在 Canvas 面板中打开，可分享、复制或导出到 Docs，也可继续转换为 Audio Overview 或可视化内容。[Deep Research 官方帮助](https://support.google.com/gemini/answer/15719111?hl=en)
- 【推断】Canvas 是将“聊天回答”升级为“可编辑、有生命周期、可导出产物”的关键边界。
- 【建议】AI 应用必须将 `Message` 与 `Artifact` 分开建模。Artifact 需要独立的名称、版本、保存状态、权限、导出格式和后续编辑入口。

## 2.9 记忆、个性化与历史

- 【观察】Gemini 可以基于过去聊天进行个性化，前提包括个人账号、年龄与 Keep Activity 条件；用户可开关 Memory，并通过删除聊天纠正相关记忆来源。[Past-chat personalization 官方帮助](https://support.google.com/gemini/answer/16598469?co=GENIE.Platform%3DDesktop&hl=es-419)
- 【观察】Instructions for Gemini 是跨聊天生效的个性化规则，可以逐条添加、编辑、删除或整体关闭。[Instructions 官方帮助](https://support.google.com/gemini/answer/16598625)
- 【观察】Temporary chat 不出现在 Activity 或最近聊天中，离开后无法再访问；Temporary chat 不能使用 Gems、需要 Keep Activity 的集成服务、个性化、未来记忆或回答反馈。[Temporary chat 官方帮助](https://support.google.com/gemini/answer/13275745?co=GENIE.Platform%3DAndroid&hl=en-CA)
- 【观察】最近聊天可以固定、重命名和删除；个人账号与组织账号的删除控制不同。[Recent chats 官方帮助](https://support.google.com/gemini/answer/13666746?hl=en-IN)
- 【推断】Gemini 至少存在 `聊天记录`、`Activity`、`过去聊天个性化`、`长期 Instructions` 四个容易混淆的持久化概念。
- 【建议】记忆 UI 必须回答：
  - 记住了什么；
  - 来自哪次聊天或应用；
  - 在哪些场景使用；
  - 如何修正/删除；
  - 删除源数据是否同步删除记忆；
  - 是否用于模型改进。

## 2.10 历史、版本与分支

- 【观察】Gemini 支持编辑 Prompt 后重新生成、重新生成最近回答、在回答版本间切换，以及从公开分享的 Chat 继续自己的副本。[Use Gemini Apps](https://support.google.com/gemini/answer/13275745?hl=en) · [再生成](https://support.google.com/gemini/answer/14262426?hl=en-AU) · [分享 Chat](https://support.google.com/gemini/answer/13743730?hl=En)
- 【观察】官方帮助没有把这些行为统一命名为“分支”，本次也没有直接验证完整分支树 UI。
- 【推断】产品实际上已经存在隐式分支：编辑旧 Prompt、切换回答版本、继续共享 Chat 都会产生不同后续上下文。
- 【建议】只要支持从历史节点重新生成，就应提供明确的版本/分支可见性，避免用户误以为旧路径被覆盖或所有后续内容仍基于同一上下文。

## 2.11 分享

- 【观察】分享 Chat 会创建公开链接，并默认分享整段对话；持链接者可阅读、再次分享，并在多数条件下继续成自己的聊天。[分享 Chat 官方帮助](https://support.google.com/gemini/answer/13743730?hl=En)
- 【观察】共享页是创建链接时的快照，创建后继续编辑原 Chat 不会自动更新该共享页。[分享 Chat 官方帮助](https://support.google.com/gemini/answer/13743730?hl=En)
- 【观察】删除 Chat、删除 Activity 中相应部分或自动删除可使相关公开链接失效，但删除公开链接不等于删除原 Chat。[分享 Chat 官方帮助](https://support.google.com/gemini/answer/13743730?hl=En)
- 【推断】“Chat”“公开快照”“接收者继续后的副本”是三个独立对象。
- 【建议】分享确认页应明确列出：
  - 分享范围；
  - 是否包含上传内容和 Artifact；
  - 是快照还是实时同步；
  - 接收者能否继续；
  - 何时失效；
  - 撤销链接是否删除原内容。

## 2.12 错误恢复

- 【观察】文件相关错误提供限额、内容过大、分析失败与上下文窗口说明，并提供重传、拆分、等待或升级等恢复路径。[文件上传官方帮助](https://support.google.com/gemini/answer/14903178?co=GENIE.Platform%3DDesktop&hl=en-PH)
- 【观察】Deep Research 是后台任务；用户可离开 Chat，完成后 Web 端在线程旁显示通知，移动端提供系统通知。[Deep Research 官方帮助](https://support.google.com/gemini/answer/15719111?hl=en)
- 【观察】本次没有找到足够官方证据描述普通 Chat 的离线重发、发送队列、Stop 后恢复和工具部分失败 UI。
- 【建议】恢复设计应保存用户输入、已上传上下文和已完成的子步骤；重试必须说明是“从失败步骤继续”还是“整项重新运行”。

## 2.13 信任、引用与隐私

- 【观察】回答可能在行内或底部显示 Sources；点击 Sources 会在侧面板打开相关链接。[Sources 官方帮助](https://support.google.com/gemini/answer/14143489?co=GENIE.Platform%3DDesktop&hl=en-MY)
- 【观察】Double-check 使用 Google Search 查找与陈述相似或相异的内容，并用绿色、橙色或无高亮表达检验结果；官方明确指出这并不保证回答正确，也不必然代表生成时实际使用的来源。[Sources 官方帮助](https://support.google.com/gemini/answer/14143489?co=GENIE.Platform%3DDesktop&hl=en-MY)
- 【观察】Temporary chat 与关闭 Keep Activity 会改变数据的保存和模型改进用途；官方隐私中心说明临时聊天保留 72 小时用于响应与安全，且不用于训练 Google AI 模型。[Gemini Apps Privacy Hub](https://support.google.com/gemini/answer/13594961?hl=en-CA)
- 【观察】提交回答反馈时，相关对话、上传文件/图片以及 Connected Apps 提供的个人内容可能随反馈一起提交。[反馈官方帮助](https://support.google.com/gemini/answer/13275746?co=GENIE.Platform%3DDesktop&hl=en)
- 【推断】Gemini 的信任模型不是单一“引用按钮”，而是来源、外部核验、隐私作用域、数据控制和操作审批的组合。
- 【建议】前端必须区分三种不同标签：
  - `生成时实际使用的来源`；
  - `回答完成后找到的支持/反驳材料`；
  - `仅供延伸阅读的相关链接`。

## 2.14 响应式与无障碍

- 【观察】官方帮助分别提供 Computer、Android、iPhone/iPad 流程；Canvas 与 Deep Research 可在 Web 和移动端访问，但操作入口会变化。[Canvas 官方帮助](https://support.google.com/gemini/answer/16047321?co=GENIE.Platform%3DDesktop&hl=en) · [Deep Research 官方帮助](https://support.google.com/gemini/answer/15719111?hl=en)
- 【观察】本次桌面 DOM 快照中，Gemini 文本框具有“问问 Gemini”的可访问名称；页面结构极简。
- 【观察】没有进行键盘焦点顺序、屏幕阅读器播报、实时生成 `aria-live`、动画减弱设置或移动断点实测。
- 【建议】AI 流式输出的无障碍要求至少包括：
  - 不逐 token 高频播报；
  - 用状态摘要播报“开始、阶段变化、完成、失败”；
  - Stop、Retry、Sources、Approve 可由键盘操作；
  - 动态 Canvas 面板有明确区域标题与焦点管理；
  - 思考/搜索日志可折叠且不抢焦点。

## 2.15 视觉语言

- 【观察】未登录页面以高比例留白、白色底、低对比灰文字和蓝色柔光为主；输入器使用大圆角、轻阴影和胶囊形态。[真实应用](https://gemini.google.com/)
- 【观察】Google 将 2026 新设计语言命名为 Neural Expressive，并公开描述其特征为流体动画、鲜明颜色、新字体和触觉反馈；同时把 Gemini Live 直接融入统一体验。[2026 官方发布](https://blog.google/innovation-and-ai/products/gemini-app/next-evolution-gemini-app/)
- 【推断】Gemini 的视觉不是传统“企业后台”，而是用环境光、动态形态和低界面密度表达一个随意图变化的智能体。
- 【建议】动态视觉必须映射真实状态，例如聆听、思考、调用工具、等待审批和完成；纯装饰性持续动画会增加认知噪声，并削弱状态可信度。

---

## 3. Kimi 案例

## 3.1 产品概念模型

### 直接证据

- 【观察】Kimi 官方将自身定义为具有搜索、深度思考、多模态理解和超长上下文的 AI 助手，同时提供普通 Chat、多模型和多种 Agent。[Kimi overview](https://www.kimi.com/help/getting-started/overview)
- 【观察】General Agent 能完成网站、PPT、深度研究、文档和表格等任务；K3 Swarm 面向大规模搜索和批处理；Kimi Work、Kimi Code、Kimi Claw 又扩展到本地知识工作、代码和持续自动化。[Kimi overview](https://www.kimi.com/help/getting-started/overview)
- 【观察】Project 是持久工作空间，组合项目级 Instructions、Files 与多条 Chat；每个项目 Chat 自动带入这些上下文。[Projects 官方帮助](https://www.kimi.com/en-cn/help/features/project)
- 【观察】Memory Space 是跨会话个性化存储；Scheduled Task 是在指定时间自动运行固定 Prompt 的任务对象。[Memory Space](https://www.kimi.com/help/getting-started/memory-space) · [Scheduled Tasks](https://www.kimi.com/en-cn/help/features/scheduled-tasks)
- 【观察】Plugins 将第三方工具接入 Kimi；用户可以显式选择，也可能由 Kimi 自动调用。[Plugins 官方帮助](https://www.kimi.com/help/features/plugins)

### 概念关系推断

```text
Kimi Account / Workspace
├── Chat
│   ├── Prompt / Response
│   ├── Model + Thinking effort
│   ├── Files
│   ├── Plugin / Skill calls
│   └── Artifact / Deliverable
├── Project
│   ├── Project instructions
│   ├── Project files
│   └── Multiple chats
├── Memory Space
├── Scheduled Task
├── Agent
│   ├── General Agent
│   ├── Deep Research
│   ├── Agent Swarm
│   └── Artifact-specific modes
│       ├── Slides
│       ├── Docs
│       ├── Sheets
│       └── Websites
└── Extended surfaces
    ├── Kimi Work
    ├── Kimi Code
    └── Kimi Claw
```

- 【推断】Kimi 的核心对象已经不是单一 Chat，而是 `Chat + Project + Task + Agent + Artifact` 的工作操作系统。
- 【推断】最大认知风险来自“能力入口重叠”：同一个建站任务可以从首页 Agent、Websites 专页、K3 模型或快捷入口发起。
- 【建议】多入口产品必须展示“不同入口的作用差异”，例如是否采用专用工作流、是否有模板、是否提供专用预览、额度差异、产物是否可版本化。

## 3.2 信息架构与导航

- 【观察】2026-07-29 的已登录桌面首页左侧栏包含：新建会话、我的 Kimi、定时任务、PPT、集群、深度研究、文档、网站、表格、Kimi Work、Kimi Code、Kimi Claw，以及 Chat 历史区。[真实应用](https://www.kimi.com/)
- 【观察】首页中央输入器下方再次提供 PPT、集群、深度研究、文档、网站、表格的快捷入口；输入器提示可输入 `/` 唤起插件和技能。[真实应用](https://www.kimi.com/)
- 【观察】Deep Research 路由保留同一左侧栏，只改变中央输入提示、模式标签、模型状态和案例推荐。[真实应用](https://www.kimi.com/deep-research)
- 【观察】官方 Features 页同样按 Websites、Slides、Sheets、Docs、Deep Research 组织能力。[Kimi Features](https://www.kimi.com/features/)
- 【推断】Kimi 同时采用三种导航分类：
  - 按用户资产：我的 Kimi、历史、项目；
  - 按自动化形式：定时任务、集群、Claw；
  - 按交付物：PPT、文档、网站、表格、研究报告。
- 【建议】正式框架中应避免在同一级混合三种分类。更清晰的分层可为：
  - `工作空间`：Home、Projects、History；
  - `创建`：Docs、Slides、Sheets、Websites；
  - `研究与自动化`：Research、Agent、Swarm、Tasks；
  - `连接与设置`：Plugins、Memory、Account。

## 3.3 输入模型

- 【观察】首页输入器是大型多行 Composer；左下 `+` 用于附加内容，提示 `/` 可唤起插件和技能，右侧同时显示模型和思考强度，发送按钮在最右。[真实应用](https://www.kimi.com/)
- 【观察】Deep Research 专页把占位文案改为“描述你的问题，生成深度研究报告”，并在输入器内显示“深度研究”模式标签。[真实应用](https://www.kimi.com/deep-research)
- 【观察】Kimi overview 说明支持 PDF、Word、Excel、PPT、图片、TXT 和视频等文件，单文件最高 100 MB，每个会话最多 50 个文件。[Kimi overview](https://www.kimi.com/help/getting-started/overview)
- 【观察】Plugins 可从侧栏、输入器 `+` 或 `/` 进入，且可以一次选择多个插件。[Plugins 官方帮助](https://www.kimi.com/help/features/plugins)
- 【推断】Kimi 的 Composer 是一个“命令面板 + 附件容器 + 模型预算选择器 + 模式路由器”，复杂度高于普通消息输入。
- 【建议】Composer 中的标签必须能回答“发送后会发生什么”。用户发送前应看到：当前任务模式、模型、思考强度、插件、文件、项目上下文与额度影响。

## 3.4 输出、流式状态与任务进度

- 【观察】Kimi Agent 官方工作流包含任务规划、工具调用、自主执行、错误处理和交付物生成；用户可观看执行进度，然后下载或分享结果。[Agent overview](https://www.kimi.com/help/agent/agent-overview)
- 【观察】Deep Research 显示搜索词、推理过程和访问 URL 的实时进度，并在完成后交付 Markdown 报告和可分享 HTML 可视化报告。[Deep Research overview](https://www.kimi.com/help/deep-research/deep-research-overview)
- 【观察】Agent 和 Deep Research 都可在后台异步运行；官方建议页面视觉停滞时不要点击 Stop，因为 Stop 会终止任务，用户可以离开页面并等待完成通知。[Agent limitations](https://www.kimi.com/help/agent/agent-features-and-limits) · [Deep Research overview](https://www.kimi.com/help/deep-research/deep-research-overview)
- 【推断】Kimi 已从“流式文字”升级为“长时任务执行仪表”，进度对象包括计划、搜索、工具、文件和最终交付物。
- 【建议】不要用单一旋转加载器表示 Agent。长时任务至少要展示：
  - 当前阶段；
  - 已完成/进行中/待执行步骤；
  - 最近一次有效进展时间；
  - 是否允许离开；
  - Stop 的后果；
  - 已产生的中间结果；
  - 失败后额度和恢复规则。

## 3.5 上下文、文件与 Project

- 【观察】Project 将 Instructions、Files 和多条 Chat 放在持久空间；项目首页是三栏布局：标准侧栏、中央新 Chat/Chat 列表、右侧 Instructions 与 Files。[Projects 官方帮助](https://www.kimi.com/en-cn/help/features/project)
- 【观察】Project 文件由模型按需读取，而不是每轮预加载全部内容；普通 Chat 不注入项目 Instructions 或项目文件。[Projects 官方帮助](https://www.kimi.com/en-cn/help/features/project)
- 【观察】项目文件单个不超过 100 MB、最多 50 个；项目总存储与订阅层级相关。[Projects 官方帮助](https://www.kimi.com/en-cn/help/features/project)
- 【观察】超长 Chat 到达上下文限制时，官方建议先生成交接摘要，再开启新 Chat；也建议使用 Memory 和 Project 保存长期上下文。[Chat issues](https://www.kimi.com/help/others/chat-issues)
- 【推断】Project 把“聊天上下文”和“工作上下文”分开，是比单一长 Chat 更接近用户长期任务心智模型的结构。
- 【建议】Project 应显示一张“当前上下文清单”：
  - 全局 Memory；
  - Project Instructions；
  - 本轮实际读取的 Project Files；
  - 当前 Chat 历史；
  - 临时附件；
  - 被排除或超限的内容。

## 3.6 模型与能力选择

- 【观察】本次真实 UI 的模型菜单显示“快速”“K3”“K3 集群”，并提供“思考强度”，当前界面可见“进阶”。[真实应用](https://www.kimi.com/)
- 【观察】官方帮助说明模型可通过输入框上方/附近的模型切换按钮选择，并按速度、推理强度、总体能力和批量任务区分。[Kimi overview](https://www.kimi.com/help/getting-started/overview)
- 【观察】是否联网由 Kimi 根据问题自动判断，无需单独开关。[Kimi overview](https://www.kimi.com/help/getting-started/overview)
- 【推断】Kimi 同时暴露 `模型` 与 `思考强度`，比只提供“快/强”二选一更精细，但用户需要理解两个控制轴。
- 【建议】当两个控制轴同时存在时，界面要即时解释组合结果，例如“更慢、适合复杂 Agent、预计消耗更多额度”；不要只展示内部型号。

## 3.7 工具、插件与审批

- 【观察】插件安装入口包括侧栏、`+` 和 `/`；部分插件需要 OAuth，授权后 Kimi 只能在用户授权范围内访问相关内容。[Plugins 官方帮助](https://www.kimi.com/help/features/plugins)
- 【观察】Kimi 在回答中显示“正在使用某某插件”，让用户看见工具来源；用户可以卸载插件或撤销授权。[Plugins 官方帮助](https://www.kimi.com/help/features/plugins)
- 【观察】第三方插件的数据处理由第三方条款和隐私政策约束；官方建议授权前查看相关规则。[Plugins 官方帮助](https://www.kimi.com/help/features/plugins)
- 【观察】本次没有找到足够官方证据，证明 Kimi 对所有高风险写操作都采用逐次批准；不能据此推断其审批策略与 Gemini Spark 相同。
- 【推断】Kimi 当前公开材料强调“安装/OAuth 形成能力授权”和“执行中显示所用插件”，但操作级确认仍是证据缺口。
- 【建议】Kimi 类平台应将三层权限分开：
  - 插件已安装；
  - 插件账户已连接；
  - 当前动作已批准。

## 3.8 产物模型

- 【观察】Kimi Agent 可交付网站、Docs、Sheets、Slides 和 Deep Research 报告；Office 产物可导出原始格式。[Kimi Agent](https://www.kimi.com/help/agent/agent-overview) · [Docs & Sheets](https://www.kimi.com/help/docs-and-sheets/docs-and-sheets-overview)
- 【观察】Kimi Websites 的预览面板支持 Preview/Code、视觉标注编辑、Publish、Share、全屏、桌面/移动视图、Refresh 和问题反馈。[Websites 官方帮助](https://www.kimi.com/help/websites/websites-overview)
- 【观察】网站生成会创建版本卡，用户可以查看某个版本、恢复历史版本、查看或下载全部文件；发布是显式动作，发布前只在会话内预览。[Websites 官方帮助](https://www.kimi.com/help/websites/websites-overview)
- 【观察】发布后可以复制公共链接、修改子域名、更新版本或 Unpublish；可将网站设为公开或仅自己可见。[Websites 官方帮助](https://www.kimi.com/help/websites/websites-overview)
- 【推断】Kimi Websites 把 Artifact 当作真正的软件对象，而非 Chat 内的一段代码：它有代码、预览、版本、部署状态、访问控制和下载包。
- 【建议】这是 AI 产物设计的优秀结构基线。任何可运行 Artifact 都应有：
  - 源文件；
  - 运行预览；
  - 版本；
  - 发布状态；
  - 访问范围；
  - 回滚；
  - 导出与平台依赖说明。

## 3.9 记忆、个性化与历史

- 【观察】Memory Space 可自动选择性记录跨会话的偏好、习惯和风格，也可通过自然语言添加、更新、删除，并可在设置中查看与删除条目。[Memory Space](https://www.kimi.com/help/getting-started/memory-space)
- 【观察】官方称未经用户授权不会记忆健康、密码、地址等隐私信息，除非用户主动要求；Memory 可关闭和清除，且官方称 Memory 不用于模型训练。[Memory Space](https://www.kimi.com/help/getting-started/memory-space)
- 【观察】Memory 最多 50 条，每条最多 500 字符；过长会出现“Memory update failed”。[Memory tips](https://www.kimi.com/help/features/memory-tips)
- 【观察】Chat 历史位于侧栏，可进入全部历史；删除 Chat 后无法恢复，相关分享链接也会失效。[Chat issues](https://www.kimi.com/help/others/chat-issues) · [Account deletion](https://www.kimi.com/help/others/account-deletion)
- 【推断】Kimi 将 Memory 显式产品化并提供条目管理，强化“AI 会长期了解我”的心智模型。
- 【建议】自动记忆发生时应有轻量通知，并提供“查看本次写入”“撤销”“不要记此类内容”操作，避免用户只能事后在设置中发现。

## 3.10 Scheduled Task 与后台 Agent

- 【观察】Scheduled Task 可从侧栏新建，也可在 Chat 中用自然语言创建；任务对象包含标题、日/周/月/一次性计划、过期日期和固定 Prompt。[Scheduled Tasks](https://www.kimi.com/en-cn/help/features/scheduled-tasks)
- 【观察】任务卡支持立即运行、暂停、编辑和删除，并显示频率、下一次执行时间和内容。[Scheduled Tasks](https://www.kimi.com/en-cn/help/features/scheduled-tasks)
- 【观察】Agent 与 Deep Research 可离开页面继续运行，并在完成后通知。[Agent limitations](https://www.kimi.com/help/agent/agent-features-and-limits) · [Deep Research](https://www.kimi.com/help/deep-research/deep-research-overview)
- 【推断】Kimi 同时存在“即时 Chat”“一次性后台任务”“重复 Scheduled Task”三个时间模型。
- 【建议】导航和状态列表应明确区分：
  - 对话：等待用户继续；
  - 运行：正在后台执行；
  - 日程：未来或周期触发；
  - 产物：已经生成但可继续编辑。

## 3.11 历史、版本与分支

- 【观察】普通 Chat 以历史列表组织；Project 将多条 Chat 组织到共同上下文中。[Projects](https://www.kimi.com/en-cn/help/features/project)
- 【观察】Kimi Websites 提供版本卡和 Restore 回滚，是显式版本模型。[Websites](https://www.kimi.com/help/websites/websites-overview)
- 【观察】Deep Research 支持同一会话内继续追问、扩展角度，并继承前一份报告的上下文、来源和发现。[Deep Research 产品页](https://www.kimi.com/features/deep-research)
- 【观察】本次没有找到普通 Chat 的可视化分支树或“编辑旧 Prompt 后保留多分支”的官方证据。
- 【推断】Kimi 将版本能力主要绑定到 Artifact，而 Chat 仍以线性历史为主。
- 【建议】Artifact 版本和 Chat 分支要建立可追溯关系：每个版本应指出由哪一轮指令、哪些文件和哪个模型生成。

## 3.12 分享

- 【观察】Kimi Deep Research 可输出可分享的动态 HTML 报告，也可下载 PDF 或 Word。[Deep Research overview](https://www.kimi.com/help/deep-research/deep-research-overview)
- 【观察】Kimi Websites 在 Publish 后提供公开链接，也可以设为仅自己可见；Unpublish 后链接不可公开访问但代码和数据保留。[Websites](https://www.kimi.com/help/websites/websites-overview)
- 【观察】删除普通 Chat 会使其关联的外部分享链接同时失效。[Chat issues](https://www.kimi.com/help/others/chat-issues)
- 【推断】Kimi 的分享对象可以是 Chat、报告或已部署网站，三者的实时性、权限和生命周期不同。
- 【建议】分享入口必须先显示“你正在分享什么对象”，不能只写一个泛化的 Share。

## 3.13 错误恢复

- 【观察】普通 Chat 发送失败的官方原因包括速率限制和网络不稳定；建议等待、切换网络并重试。[Chat issues](https://www.kimi.com/help/others/chat-issues)
- 【观察】达到长会话上下文上限时，官方建议拆分文件，或先生成交接摘要并开启新 Chat；删除旧消息不会释放上下文。[Chat issues](https://www.kimi.com/help/others/chat-issues)
- 【观察】高峰期可能显示“Kimi 有点累”，官方建议短暂等待；安全策略触发时可开启新话题或提交负反馈。[Chat issues](https://www.kimi.com/help/others/chat-issues)
- 【观察】Deep Research 若页面看似停滞，可刷新或离开后返回；不要误点 Stop；工具调用错误可自动退回额度。[Deep Research overview](https://www.kimi.com/help/deep-research/deep-research-overview)
- 【观察】Websites 支持版本回滚；预览、发布、环境或数据库失败均有独立 FAQ 分类。[Websites Help](https://www.kimi.com/help/websites)
- 【推断】Kimi 的恢复路径较丰富，但分散在 Chat、Agent、Research、Websites 等产品域。
- 【建议】统一错误对象应包含：失败阶段、已保留内容、额度状态、建议动作、重试范围和诊断 ID；不要只显示产品化文案。

## 3.14 信任、引用与隐私

- 【观察】Agentic Search 使用可追踪来源，并为官方、学术、媒体等高质量来源显示权威标记。[Agentic Search](https://www.kimi.com/help/features/search)
- 【观察】Deep Research 的报告包含行内可点击引用，执行中也显示搜索词、推理步骤和访问 URL。[Deep Research overview](https://www.kimi.com/help/deep-research/deep-research-overview)
- 【观察】普通消费者产品数据在去标识化等条件下可能用于模型训练；用户可向支持邮箱申请账号级退出，当前不支持按单个 Chat 或文件退出。[Data Usage](https://www.kimi.com/help/others/data-usage)
- 【观察】企业空间与个人空间隔离，官方称企业数据不进入模型训练；Kimi API 数据也有独立政策，不能与消费者产品规则混为一谈。[Data Usage](https://www.kimi.com/help/others/data-usage) · [API Data Security](https://www.kimi.com/help/kimi-api/api-data-security)
- 【观察】敏感信息误上传后，官方建议立即删除 Chat；删除账号会让聊天、上传文件和 Memory 数据进入删除流程。[Chat issues](https://www.kimi.com/help/others/chat-issues) · [Account deletion](https://www.kimi.com/help/others/account-deletion)
- 【推断】Kimi 的信任优势主要来自“过程可见 + 来源可追踪 + Artifact 可预览/回滚”，隐私控制则更多位于帮助中心、设置和支持流程。
- 【建议】训练退出、数据位置、第三方插件规则和企业隔离应在上传、连接与分享当下就近展示，不能要求用户先查 FAQ。

## 3.15 响应式与无障碍

- 【观察】Kimi 官方产品支持 Web、iOS、Android 和 HarmonyOS；Websites 预览面板可显式切换桌面和移动视图。[Kimi overview](https://www.kimi.com/help/getting-started/overview) · [Websites](https://www.kimi.com/help/websites/websites-overview)
- 【观察】桌面真实 UI 使用带 `Primary Navigation` 名称的侧栏区域，核心导航链接有可读文本；新建 Chat 显示 `Ctrl K` 快捷键。[真实应用](https://www.kimi.com/)
- 【观察】本次 DOM 快照中的主文本编辑器没有暴露稳定的可访问名称；这只是一次自动化可访问树观察，不能单独证明屏幕阅读器最终不可用。
- 【观察】没有完成移动端断点、键盘完整路径、焦点陷阱、颜色对比、减弱动画和流式播报测试。
- 【建议】Kimi 式高密度工作台在窄屏不应简单压缩左栏；应按“当前任务—上下文—产物—全局导航”重新排序，并保留清晰的返回路径。

## 3.16 视觉语言

- 【观察】Kimi 桌面应用使用暖白/浅灰背景、黑白线性图标、细边框、轻阴影和大圆角；左侧栏约占固定窄列，中央输入区留白很大。[真实应用](https://www.kimi.com/)
- 【观察】中央 KIMI 标识由规则点阵构成，并在少量点位加入彩色像素；整体界面低饱和，彩色主要用于品牌细节、状态与会员标签。[真实应用](https://www.kimi.com/)
- 【观察】Deep Research 专页沿用同一 Shell，只用选中导航项、模式标签、占位文案、模型和案例卡改变任务语境。[真实应用](https://www.kimi.com/deep-research)
- 【推断】Kimi 的设计方向是“安静的生产力工具 + 可发现的能力目录”，视觉克制但信息架构主动。
- 【建议】当能力数量继续增长时，优先重构导航与术语，不应仅依靠折叠、更多入口和更小字号维持布局。

---

## 4. 统一维度对照矩阵

| 设计维度 | Gemini 的主要模式 | Kimi 的主要模式 | 可复用框架结论 |
|---|---|---|---|
| 产品概念模型 | 统一助手逐步扩展到 Gem、Canvas、Research、Spark | AI 工作台，Chat、Project、Agent、Artifact 并列 | 先定义对象与作用域，再画页面 |
| 信息架构 | 渐进披露、Composer 汇合能力 | 一级导航主动暴露能力与交付物 | 能力少用意图入口，能力成熟后按任务域组织 |
| 输入 | 文本/语音 + 文件/Connected Apps + 模型 | 大型 Composer + `/` + 插件/技能 + 模型/思考强度 | Composer 是任务配置器，不只是文本框 |
| 输出 | 消息升级为动态响应和 Canvas | 消息、执行过程、版本化文件/网站/报告 | Message 与 Artifact 必须分离 |
| 流式状态 | 回答版本、后台研究通知 | 计划、工具、搜索、进度、后台任务 | 长任务需要阶段模型而非 Spinner |
| 上下文 | Chat、Files、Apps、Memory、Instructions | Chat、Project Files、Instructions、Memory | 前端应显示上下文清单与作用域 |
| 模型选择 | Flash-Lite / Flash / Pro + Thinking level | 快速 / K3 / K3 集群 + 思考强度 | 用任务后果解释模型 |
| 工具/审批 | Connected Apps；Spark 高风险动作前确认 | Plugin 安装/OAuth/调用提示；操作级审批证据不足 | 区分安装、连接、调用、动作批准 |
| 产物 | Canvas、Docs/Slides/Colab、研究报告 | Docs/Sheets/Slides/Websites/报告，网站有版本与发布 | Artifact 需要版本、权限、导出、发布状态 |
| 记忆 | Past-chat personalization + Instructions + Activity | 条目化 Memory Space + Project context | 记忆要可见、可追溯、可撤销 |
| 历史/分支 | 编辑 Prompt、回答版本、共享后继续 | Chat 历史、Project、多轮 Research、Artifact 版本 | Chat 分支与 Artifact 版本应关联 |
| 分享 | Chat/Canvas 公开快照，可继续副本 | Chat、报告、部署网站，生命周期各异 | 分享前明确对象、快照、权限和撤销效果 |
| 错误恢复 | 文件/限额/后台研究有结构化恢复 | Chat、Agent、Research、Website 各自有恢复规则 | 统一错误语义，保留任务状态 |
| 信任 | Sources、Double-check、Temporary chat、权限 | 引用、权威标记、过程日志、预览/回滚 | 信任由来源、过程、权限、可逆性共同构成 |
| 响应式/无障碍 | 跨 Web/移动，直接审计不足 | 跨 Web/移动，工作台密度更高 | 长任务动态内容需要专门无障碍状态模型 |
| 视觉语言 | Neural Expressive、流体、色彩、动态响应 | 低饱和生产力 Shell、点阵品牌、能力目录 | 视觉动效必须映射任务状态与品牌心智 |

---

## 5. 从两个案例提炼的 AI 应用心智模型框架

## 5.1 用户实际需要回答的十二个问题

任何 AI 前端都应让用户在需要时回答以下问题：

1. **我现在是在聊天，还是创建/运行一个任务？**
2. **这次操作会使用哪些上下文？**
3. **这些上下文来自当前消息、当前 Chat、Project、记忆还是外部应用？**
4. **当前选用什么能力，为什么适合这个任务？**
5. **系统现在处于接收、规划、执行、等待批准、生成还是完成阶段？**
6. **AI 正在调用什么工具、访问什么数据？**
7. **它能否对外发送、发布、消费或修改数据？**
8. **输出只是回答，还是可保存、编辑、分享和版本化的 Artifact？**
9. **结果基于哪些真实来源？哪些只是事后核验？**
10. **失败时保留了什么，重试会从哪里开始？**
11. **内容会保存多久、是否进入记忆或训练流程？**
12. **如何撤销、回滚、删除或收回分享？**

## 5.2 六类核心对象

### 1. Conversation

短期的、以消息顺序组织的共同上下文。

- 必须有明确标题、历史位置和保存状态。
- 编辑旧 Prompt 或再生成时，应声明是否产生分支。

### 2. Context

模型当前可读取的信息集合。

- 包含文件、外部应用数据、网页、Project 指令、记忆和 Chat 历史。
- 应以可检查清单呈现，而非让用户猜测。

### 3. Capability

模型、工具、插件、技能与专用模式的组合。

- 用户选择的是任务效果，不是内部型号。
- 自动路由必须在执行后解释“用了什么”。

### 4. Task

具有开始、阶段、终止条件和恢复策略的执行对象。

- 即时回答、后台研究、一次性 Agent 和定时任务是不同时间模型。
- Stop 是破坏性动作时，必须说明后果。

### 5. Artifact

可独立保存、编辑、版本化、导出、分享或发布的成果。

- 文档、网站、表格、幻灯片、研究报告、代码项目都属于 Artifact。
- Artifact 生命周期不应等同于 Chat 生命周期。

### 6. Authority

AI 可以读取或改变世界的授权范围。

- 区分数据连接、工具安装、会话授权、单次批准和永久权限。
- 高风险动作要逐次确认、显示影响并保留审计。

## 5.3 四个作用域

| 作用域 | 示例 | 用户风险 |
|---|---|---|
| 本轮 | 当前 Prompt、临时附件 | 以为内容会长期保留 |
| 当前 Chat/Task | 消息历史、研究计划、中间结果 | 以为新 Chat 仍知道 |
| Project/Gem | 项目文件、项目指令、定制专家规则 | 不清楚哪些 Chat 继承 |
| 全局/跨应用 | Memory、Instructions、Connected Apps、后台 Agent | 不清楚长期影响和数据边界 |

【建议】界面中的任何上下文、权限或记忆都必须能被归入上述四个作用域；不能只用模糊的“已连接”“已记住”表示。

---

## 6. 可复用的交互状态框架

## 6.1 Chat/生成状态

```text
Draft
→ Ready
→ Submitting
→ Accepted
→ Generating
→ Completed

Submitting → SendFailed → Retry
Generating → Stopping → Stopped → Continue/Retry
Generating → PartialFailure → KeepPartial/RetryFailedStep/Restart
Completed → Regenerate → VersionCreated
Completed → EditPrompt → BranchCreated
```

## 6.2 Agent/后台任务状态

```text
Draft
→ ScopeClarification
→ PlanProposed
→ PlanApproved
→ Running
   ├── Searching
   ├── ReadingContext
   ├── CallingTool
   ├── WaitingForApproval
   ├── ProducingArtifact
   └── Validating
→ Completed

Running → Paused
Running → CancelRequested → Cancelled
Running → RecoverableFailure → Resume
Running → TerminalFailure
```

## 6.3 Artifact 状态

```text
NotCreated
→ Draft
→ PreviewReady
→ Revised(V2...Vn)
→ ReadyToPublish
→ Published
→ UpdateAvailable
→ Published(NewVersion)

Published → Unpublished
Revised → Restore(OlderVersion) → NewHeadVersion
```

## 6.4 权限状态

```text
Unavailable
→ InstallRequired
→ Installed
→ AccountConnectionRequired
→ Connected
→ InvocationProposed
→ ActionApprovalRequired
→ ApprovedOnce / ApprovedForSession / Denied
→ Executed
→ Revoked
```

【建议】状态词应直接进入设计系统，成为组件、埋点、测试和文案的共同语言。

---

## 7. 设计模式与反模式

## 7.1 值得采用的模式

### 模式 A：认证前极简、认证后渐进展开

- 参考：Gemini 未登录首页。[真实应用](https://gemini.google.com/)
- 适用：首次试用成本必须极低的通用助手。
- 约束：登录后新增能力必须保持位置和术语连续，不能像进入另一套产品。

### 模式 B：按交付物给专业用户直接入口

- 参考：Kimi 的 PPT、Docs、Sheets、Websites、Deep Research。[真实应用](https://www.kimi.com/)
- 适用：用户已形成“我要做一份什么”的明确意图。
- 约束：同一任务的多个入口要说明差异，避免能力重复。

### 模式 C：计划先于长时执行

- 参考：Gemini Deep Research 可编辑 Plan；Kimi Deep Research 先澄清范围并显示执行过程。[Gemini](https://support.google.com/gemini/answer/15719111?hl=en) · [Kimi](https://www.kimi.com/help/deep-research/deep-research-overview)
- 价值：在高成本执行前校准目标，降低长时间后方向错误。

### 模式 D：后台任务可离开

- 参考：Gemini 和 Kimi 的 Deep Research 都支持离开后继续并通知。[Gemini](https://support.google.com/gemini/answer/15719111?hl=en) · [Kimi](https://www.kimi.com/help/deep-research/deep-research-overview)
- 价值：把等待从页面占用转化为任务管理。
- 约束：任务列表必须可恢复上下文并显示真实进度。

### 模式 E：Artifact 与 Chat 并列

- 参考：Gemini Canvas；Kimi Websites Preview/Code/Version/Publish。[Gemini](https://support.google.com/gemini/answer/16047321?co=GENIE.Platform%3DDesktop&hl=en) · [Kimi](https://www.kimi.com/help/websites/websites-overview)
- 价值：让成果摆脱消息流，进入真正的编辑与交付生命周期。

### 模式 F：发布前显式预览

- 参考：Kimi Websites 发布前仅会话内预览，发布后才公开。[Kimi Websites](https://www.kimi.com/help/websites/websites-overview)
- 价值：清楚区分“AI 已生成”和“外部世界已改变”。

### 模式 G：来源与核验分开

- 参考：Gemini Sources 与 Double-check 的不同语义。[Gemini Sources](https://support.google.com/gemini/answer/14143489?co=GENIE.Platform%3DDesktop&hl=en-MY)
- 价值：防止把相关链接误认为生成依据。

## 7.2 应避免的反模式

### 反模式 A：万能输入框但不显示模式

当用户无法确认当前模型、工具、上下文、权限和预计时长时，统一输入框会成为认知黑箱。

### 反模式 B：用产品内部名替代任务后果

模型名、Agent 名、Cluster/Swarm、Thinking 等术语不能替代“更快、更强、更贵、更慢、会后台执行”的解释。

### 反模式 C：Stop 看起来像普通按钮

Kimi 官方明确指出 Stop 会终止研究任务。[Deep Research](https://www.kimi.com/help/deep-research/deep-research-overview)  
当任务无法恢复或已经消耗资源时，Stop 应显示后果和已保留内容。

### 反模式 D：删除来源对象但分享或记忆仍以不同规则存在

Gemini 的公开链接、Activity、Chat 和接收者副本存在不同生命周期；Kimi 删除 Chat 会使相关分享链接失效。[Gemini](https://support.google.com/gemini/answer/13743730?hl=En) · [Kimi](https://www.kimi.com/help/others/chat-issues)  
界面必须在删除前解释连带影响。

### 反模式 E：来源、相关链接与事后核验混为一谈

这会制造“有链接所以可靠”的错误心智模型。

### 反模式 F：Memory 只在后台自动发生

即使提供设置页，用户仍需要在发生记忆写入时获得反馈、撤销和作用域说明。

### 反模式 G：生成完成就等于可交付

可运行网站、文档、报告仍需要预览、验证、版本、访问控制与发布动作；Kimi Websites 的生命周期说明了这些状态不能省略。[Kimi Websites](https://www.kimi.com/help/websites/websites-overview)

---

## 8. 对 AIXE 方法论的直接补充建议

### 8.1 在“认知层”新增 AI 对象地图

每个 AI 项目在设计页面前必须定义：

- Conversation；
- Context；
- Capability；
- Task；
- Artifact；
- Authority；
- Memory；
- Project/Workspace；
- Share Snapshot；
- Version/Branch。

### 8.2 在“行为层”新增五类契约

1. **上下文契约**：AI 能看到什么、为何能看到、何时失效。
2. **执行契约**：何时开始、是否后台运行、如何停止、如何恢复。
3. **权限契约**：何时自动、何时批准、批准范围、如何撤销。
4. **产物契约**：生成、编辑、保存、版本、导出、发布、撤回。
5. **信任契约**：来源、核验、不确定性、隐私、训练与审计。

### 8.3 在“表达层”新增状态视觉语法

- 聆听/录音；
- 分析/规划；
- 搜索/读取；
- 工具调用；
- 等待批准；
- 生成；
- 后台运行；
- 部分完成；
- 失败；
- 可恢复；
- 已发布。

这些状态不应只依赖颜色；要有文本、图标、结构和可访问播报。

### 8.4 在“工程层”新增可执行对象

- `ContextManifest`
- `AgentRun`
- `ApprovalRequest`
- `ToolInvocation`
- `Artifact`
- `ArtifactVersion`
- `ShareSnapshot`
- `MemoryEntry`
- `SourceCitation`
- `RecoveryCheckpoint`

### 8.5 在“证据层”新增 AI 产品指标

- 首次 Prompt 成功率；
- 模式/模型选择后悔率；
- 上下文误解率；
- Agent 中途取消率；
- 计划修改率；
- 审批拒绝率；
- 部分失败恢复率；
- Artifact 导出/发布成功率；
- 来源打开与核验率；
- Memory 撤销/删除率；
- 分享后撤销率；
- 错误后内容保留率。

---

## 9. 仍需补证的研究问题

### Gemini

- 登录后 2026 Neural Expressive 的完整桌面 IA、侧栏与工具菜单实际布局。
- 普通 Chat 的 Stop、网络中断、发送失败、重新连接和部分回答恢复。
- Spark Beta 的任务队列、审批卡、审计日志、暂停/恢复和权限作用域 UI。
- Canvas 多文件代码项目的版本历史、冲突处理与回滚能力。
- Gemini 各端的键盘、屏幕阅读器、`aria-live` 与减弱动画实测。
- 组织账号对分享、历史、Connected Apps 与数据保留的实际界面差异。

### Kimi

- Agent 真实执行中的计划、工具、额度、日志、Stop 与错误卡界面。
- 普通 Chat 编辑 Prompt、再生成和分支保留规则。
- 高风险工具写操作是否逐次审批，以及是否支持“本次/本会话/始终允许”。
- Project 的真实三栏布局、上下文读取指示和文件引用透明度。
- Memory 自动写入时是否有即时提示、撤销和来源链接。
- 分享 Chat 的创建确认页、快照语义、访问控制与接收者能力。
- 移动端高密度能力导航和 Artifact 预览的实际响应式表现。
- Kimi 各端的焦点管理、实时进度播报、对比度和键盘操作实测。

---

## 10. 本切片使用的核心官方来源

### Google Gemini

- [Gemini 真实应用](https://gemini.google.com/)
- [Use Gemini Apps](https://support.google.com/gemini/answer/13275745?hl=en)
- [2026 Gemini / Neural Expressive / Daily Brief / Spark 官方发布](https://blog.google/innovation-and-ai/products/gemini-app/next-evolution-gemini-app/)
- [Gemini 模型与计划](https://support.google.com/gemini/answer/14517446?hl=en)
- [Gemini limits 与 Thinking level](https://support.google.com/gemini/answer/16275805?hl=en)
- [文件上传与分析](https://support.google.com/gemini/answer/14903178?co=GENIE.Platform%3DDesktop&hl=en-PH)
- [Connected Apps](https://support.google.com/gemini/answer/13695044?co=GENIE.Platform%3DAndroid&hl=en)
- [Connected Apps 个性化与数据](https://support.google.com/gemini/answer/16836988?hl=en)
- [Canvas](https://support.google.com/gemini/answer/16047321?co=GENIE.Platform%3DDesktop&hl=en)
- [Deep Research](https://support.google.com/gemini/answer/15719111?hl=en)
- [Gems](https://support.google.com/gemini/answer/15236405?hl=en)
- [Sources 与 Double-check](https://support.google.com/gemini/answer/14143489?co=GENIE.Platform%3DDesktop&hl=en-MY)
- [再生成与修改回答](https://support.google.com/gemini/answer/14262426?hl=en-AU)
- [最近 Chat](https://support.google.com/gemini/answer/13666746?hl=en-IN)
- [分享 Chat](https://support.google.com/gemini/answer/13743730?hl=En)
- [Instructions](https://support.google.com/gemini/answer/16598625)
- [Memory / Past-chat personalization](https://support.google.com/gemini/answer/16598469?co=GENIE.Platform%3DDesktop&hl=es-419)
- [Privacy Hub](https://support.google.com/gemini/answer/13594961?hl=en-CA)
- [Feedback 数据范围](https://support.google.com/gemini/answer/13275746?co=GENIE.Platform%3DDesktop&hl=en)

### Moonshot AI Kimi

- [Kimi 真实应用](https://www.kimi.com/)
- [Kimi Help Center](https://www.kimi.com/help)
- [Kimi overview](https://www.kimi.com/help/getting-started/overview)
- [Kimi Features](https://www.kimi.com/features/)
- [Agent overview](https://www.kimi.com/help/agent/agent-overview)
- [Agent features & limitations](https://www.kimi.com/help/agent/agent-features-and-limits)
- [Deep Research overview](https://www.kimi.com/help/deep-research/deep-research-overview)
- [Deep Research 产品页](https://www.kimi.com/features/deep-research)
- [Projects](https://www.kimi.com/en-cn/help/features/project)
- [Memory Space](https://www.kimi.com/help/getting-started/memory-space)
- [Memory tips](https://www.kimi.com/help/features/memory-tips)
- [Scheduled Tasks](https://www.kimi.com/en-cn/help/features/scheduled-tasks)
- [Plugins](https://www.kimi.com/help/features/plugins)
- [Agentic Search](https://www.kimi.com/help/features/search)
- [Docs & Sheets](https://www.kimi.com/help/docs-and-sheets/docs-and-sheets-overview)
- [Kimi Websites](https://www.kimi.com/help/websites/websites-overview)
- [Kimi Websites FAQ 索引](https://www.kimi.com/help/websites)
- [Chat issues](https://www.kimi.com/help/others/chat-issues)
- [Data Usage](https://www.kimi.com/help/others/data-usage)
- [Account deletion](https://www.kimi.com/help/others/account-deletion)
- [API Data Security，仅用于区分产品政策](https://www.kimi.com/help/kimi-api/api-data-security)

---

## 11. 研究结论

- 【观察】Gemini 和 Kimi 都已经越过“聊天机器人页面”阶段，正在构建包含 Context、Tool、Agent、Artifact、Memory、Share 和 Background Task 的完整应用系统。
- 【推断】二者的主要差异不只是视觉风格，而是复杂性放置的位置：Gemini 倾向将复杂性收进统一助手并渐进展开；Kimi 倾向将复杂性外显为工作台和交付物入口。
- 【建议】AI 前端设计的最小完整框架不再是“导航 + 输入框 + 消息列表”，而应是：

```text
Intent
→ Context
→ Capability
→ Plan
→ Authority
→ Execution
→ Artifact
→ Verification
→ Version / Share / Recovery
```

- 【建议】评审 AI 应用时，优先检查用户是否能理解这九个对象及其状态，再讨论圆角、渐变、动效或“高级感”。
