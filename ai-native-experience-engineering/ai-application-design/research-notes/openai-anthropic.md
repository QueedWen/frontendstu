# OpenAI / ChatGPT 与 Anthropic / Claude 前端体验研究笔记

> 研究日期：2026-07-29  
> 研究范围：品牌与产品营销网页、登录后的 AI 应用、官方帮助与隐私资料  
> 研究对象：OpenAI / ChatGPT、Anthropic / Claude  
> 用途：为「AI 原生体验工程」构建 AI 应用的前端设计、交互与用户心智模型框架  
> 状态：研究笔记，不代表厂商内部设计意图，也不是永久不变的产品说明

## 0. 结论先行

【观察】ChatGPT 与 Claude 都已经超出“单一聊天框”的产品模型。它们公开暴露的一级对象至少包括对话、项目、文件或知识、工具连接、可复用产物、长期记忆以及不同强度的推理过程；但两者对这些对象的组织方式不同。[ChatGPT](https://chatgpt.com/) [Claude](https://claude.ai/)

【观察】ChatGPT 当前把 **Chat / Work** 作为同一入口中的一级模式切换，并在侧栏中并列 Library、Projects、Scheduled、Plugins；Claude 当前把 Chats、Projects、Artifacts、Code、Customize 作为侧栏一级目的地，并在统一输入框内提供文件、项目、GitHub、Skills、Connectors、Plugins 与 Web search。[ChatGPT](https://chatgpt.com/) [Claude](https://claude.ai/)

【推断】ChatGPT 的核心心智模型正在从“聊天助手”演化为“可交付工作的执行空间”：用户先选择是交流还是委托工作，再组合项目、文件、插件、模型与调度。Claude 的核心心智模型更接近“思考伙伴 + 创作工作台”：对话仍是主入口，但 Artifact 被提升为可独立访问、编辑、复用和发布的产品对象。

【观察】两者都把模型名称与“投入程度”分开表达。ChatGPT 当前登录态界面同时显示模型、推理强度与速度；Claude 的模型菜单同时包含模型、Effort，并通过官方帮助说明 Extended thinking 是另一项可独立控制的设置。[ChatGPT](https://chatgpt.com/) [Claude model, effort, and thinking](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)

【推断】AI 应用不应只提供“模型选择器”。用户真正需要控制的是一组结果约束：速度、质量、资源消耗、可中断性、工具权限和完成形式。厂商正在用不同的控件逐步把这些约束显式化。

【观察】两者都已将外部工具调用设计成权限系统，而非纯能力开关。OpenAI 规定 ChatGPT apps 的外部写操作需要确认；Anthropic 提供 Always allow、Needs approval、Blocked 等组织级与个人级权限层。[Apps in ChatGPT](https://help.openai.com/en/articles/11487775-connectors-in) [Claude connectors](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)

【建议】AI 应用的基础前端模型应从“页面 + 组件”升级为六类契约：

1. **对象契约**：对话、任务、项目、文件、记忆、工具、产物之间是什么关系。
2. **上下文契约**：本次回答到底读取了什么，以及它们来自哪里。
3. **执行契约**：模型正在思考、搜索、调用工具、等待批准，还是生成产物。
4. **控制契约**：用户何时可停止、修改、批准、撤销、重试或恢复。
5. **证据契约**：来源、引用、记忆来源、工具结果和不确定性如何被检查。
6. **持久化契约**：什么会进入历史、项目、记忆、文件库、共享快照或外部系统。

---

## 1. 研究协议

### 1.1 证据标签

- 【观察】：研究日期当天从真实页面、可见 DOM、官方帮助或官方隐私资料中直接确认的事实。
- 【推断】：根据多个观察形成的产品或心智模型解释，不声称这是厂商的内部设计意图。
- 【建议】：本方法论从观察与推断中抽象出的设计要求。

### 1.2 证据优先级

1. 登录后的真实产品界面；
2. 官方产品与营销页面；
3. 官方帮助中心、隐私与安全资料；
4. 基于前三类证据的推断；
5. 面向自有产品的设计建议。

### 1.3 访问状态与边界

| 对象 | 页面类型 | 访问状态 | 观察范围 | 边界 |
|---|---|---|---|---|
| [OpenAI 首页](https://openai.com/) | 品牌 / 营销 | 公开、未要求登录 | 首屏、导航、内容层级、视觉语言、语义结构 | 地区语言自动切换为中文 |
| [ChatGPT](https://chatgpt.com/) | AI 应用 | 已登录，Pro 账户 | 新建界面、Chat / Work、侧栏、输入区、模型菜单、插件菜单 | 功能可能受账户、地区和实验分组影响 |
| [Anthropic 首页](https://www.anthropic.com/) | 品牌 / 研究 | 公开、未要求登录 | 首屏、导航、内容层级、视觉语言、语义结构 | 英文页面 |
| [Claude 产品页](https://claude.com/product/overview) | 产品营销 | 公开、未要求登录 | 首屏、产品定位、输入入口、任务提示 | 动态页面的 DOM 文本不完整，结合可见页面核对 |
| [Claude](https://claude.ai/) | AI 应用 | 已登录，Free 账户 | 新建界面、侧栏、项目、产物、输入工具菜单、模型菜单 | 付费、组织与实验功能主要由官方帮助补充 |

【观察】本轮未发送实际 Prompt、未上传文件、未执行外部写操作，因此未直接记录两款产品逐 token 流式生成的视觉细节，也未触发真实审批或错误恢复流程。

【观察】连接的浏览器没有实际应用临时窄视口覆盖，因此无法完成可信的 390px 断点截图验证。移动端结论只采用官方跨端说明和已公开的移动端行为，不把桌面缩放推断为移动布局。

---

## 2. OpenAI / ChatGPT

## 2.1 品牌与营销网页

### 页面目标与叙事

【观察】OpenAI 首页的公开首屏不是传统的口号 + CTA，而是直接放置“有什么可以帮忙的？”输入框，并提供 ChatGPT Business、语音对话、研究、API 平台等快捷入口；下方才进入产品发布、客户案例、研究和企业内容流。[OpenAI 首页](https://openai.com/)

【推断】品牌网页在承担新闻门户的同时，也将产品的核心交互——自然语言输入——前置为体验入口。营销和产品试用之间的边界被刻意缩短。

【建议】AI 产品的营销页若核心价值需要通过互动才能理解，应提供低风险、低承诺的“能力采样”，但必须提前说明提交后会跳转、是否需要登录、输入是否被保存。

### 视觉语言

【观察】桌面首屏以白色背景、纯黑文本、OpenAI Sans、极大留白和低对比描边为基础；输入框位于视觉中心，内容流使用高饱和大图作为节奏变化，导航与操作控件保持克制。[OpenAI 首页](https://openai.com/)

【观察】页面提供“跳至主要内容”、具名主导航、具名搜索按钮、标题层级、图片替代文本和新窗口提示等语义信息。[OpenAI 首页](https://openai.com/)

【推断】其“高级感”主要来自信息密度控制、字体尺度、留白和黑白基线，而不是装饰性渐变或玻璃效果；大图承担品牌变化性，控件承担稳定性。

### 信息架构

【观察】主导航按 Research、Products、Business、Developers、Company、Foundation 组织；页脚进一步展开安全、产品、API、业务、开发者、支持与政策。[OpenAI 首页](https://openai.com/)

【推断】品牌 IA 以“机构能力域”组织，而首页内容流以“最新进展”组织。这允许稳定导航和高速变化的内容在同一体系中共存。

## 2.2 ChatGPT 应用：统一维度分析

### 1. 产品概念模型

【观察】登录态侧栏可见 New chat、Library、Projects、Scheduled、Plugins；新建页顶部提供 Chat 与 Work 切换。[ChatGPT](https://chatgpt.com/)

【观察】官方将 Work 描述为可加入文件与上下文、描述任务或交付物、查看进度、回答问题、改变方向和批准重要操作的工作方式；项目用于把聊天、文件和说明保持在一起，Work 还可通过 Scheduled Tasks 运行一次、重复或监控变化。[ChatGPT Work and Codex](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)

【推断】当前概念层级可理解为：

```text
账户 / 工作区
├─ Chat：以交流和即时回答为中心
├─ Work：以任务、过程和交付物为中心
├─ Project：长期主题的上下文容器
│  ├─ chats
│  ├─ files / sources
│  └─ project instructions
├─ Library：跨对话保存与复用的文件
├─ Scheduled：脱离当前前台会话持续运行的任务
└─ Plugins：连接能力、数据与工作流的扩展包
```

【建议】若自有 AI 产品同时支持“问答”和“办事”，必须在概念层明确区分：

- 消息是否只是输入，还是任务委托；
- 结果是否只是回复，还是可保存、交付、再次编辑的产物；
- 离开页面后是否继续；
- 什么状态算完成。

### 2. 信息架构

【观察】ChatGPT 把创建入口、跨会话资产和扩展入口放在侧栏；Chat / Work 放在当前工作区顶部；文件、模型、语音、项目与插件靠近输入框。[ChatGPT](https://chatgpt.com/)

【推断】这是三层 IA：

1. 全局层：历史、项目、文件、计划任务、插件；
2. 模式层：Chat / Work；
3. 本次请求层：输入、附件、项目、插件、模型、推理与速度。

【建议】AI 应用的 IA 应按“影响范围”布置控制项：跨账户设置远离输入框；跨项目设置放进项目；只影响下一次执行的控制项靠近发送按钮。

### 3. 导航

【观察】桌面登录态使用持久侧栏；侧栏支持展开/收起、搜索、最近聊天、置顶以及会话选项。主内容区域保持单一焦点。[ChatGPT](https://chatgpt.com/)

【观察】项目官方定义为长期工作空间，支持把既有聊天移动进项目，移动后会继承项目说明和文件上下文。[Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)

【推断】“最近聊天”仍是时间型导航，而 Projects、Library、Scheduled、Plugins 是对象型导航。两种导航共存会带来可发现性优势，也会增加用户判断“东西究竟保存在哪里”的负担。

【建议】全局导航中应明确区分：

- 时间入口：最近、历史、搜索；
- 容器入口：项目、空间、工作区；
- 资产入口：文件、产物、模板；
- 自动化入口：计划任务、监控；
- 能力入口：工具、插件、连接。

### 4. 输入与输出

【观察】Chat 模式以“问问 ChatGPT”为占位提示；Work 模式改为“处理任何事务”，并提供任务建议。两种模式共用类似的输入容器，但标题与辅助入口改变。[ChatGPT](https://chatgpt.com/)

【观察】ChatGPT FAQ 把 Prompt 描述为消息输入，并支持连续追问、文件或图片上传、图片创建、搜索和分享只读会话。[What is ChatGPT](https://help.openai.com/en/articles/12677804-what-is-chatgpt-faq)

【推断】同一视觉输入框在不同模式下代表不同承诺：Chat 更像消息，Work 更像任务说明。这种差异若只依赖顶部切换和文案，容易被忽略。

【建议】模式改变执行语义时，输入框应同步改变至少四项：占位文案、预计产出、持续时间、完成/中断说明。

### 5. 流式与长时执行状态

【观察】官方错误指南明确存在 Thinking、Generating、Working 等进行中状态，并提供 Stop generating、Regenerate、开启新聊天等恢复路径。[Troubleshooting ChatGPT Error Messages](https://help.openai.com/en/articles/7996703)

【观察】Deep research 会先提出研究计划，用户可在执行前修改；运行中可查看进度、随时中断并调整重点；结束后返回带引用的结构化报告。[Deep research in ChatGPT](https://help.openai.com/en/articles/10500283-deep-research-faq)

【推断】ChatGPT 至少存在三类不同的“生成中”：

- 短时回答流：可停止、重试；
- 有计划的研究流：可审计划、看进度、改变方向；
- Work / Scheduled：可能跨前台会话或跨时间完成。

【建议】不要用同一个 spinner 表示所有 AI 工作。状态组件至少要区分：

```text
queued → planning → awaiting_review → running
→ awaiting_user / awaiting_approval
→ partially_complete → completed
→ failed / cancelled / paused
```

### 6. 上下文与文件

【观察】Projects 将聊天、文件和项目说明组合成长期上下文；项目说明覆盖全局自定义说明。项目文件可以预览、下载或删除，项目还可以保存某条回答作为项目来源。[Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)

【观察】ChatGPT 支持常见文本、表格、演示文稿和文档文件；文件限制、保存期和不同套餐的视觉检索行为存在差异。[File Uploads FAQ](https://help.openai.com/en/articles/8555545-file-uploads-faq)

【观察】Memory 可从过去聊天、文件和连接应用中形成个性化上下文，用户能看到记忆摘要；回答下方的来源入口可显示用于个性化的过去聊天、记忆、自定义说明、文件或 Gmail，但官方说明这些来源可能并不展示所有影响因素。[Memory FAQ](https://help.openai.com/en/articles/8590148-memory-faq)

【推断】“上下文”不是单一上传区，而是由当前消息、会话历史、项目文件、项目说明、全局说明、记忆、连接应用与搜索结果组成的叠加系统。

【建议】在发送前和回答后分别提供 Context Receipt：

- 发送前：本次允许读取哪些来源；
- 回答后：实际使用了哪些来源；
- 用户可撤销哪一个来源；
- 来源的有效范围与保留期。

### 7. 模型与能力选择

【观察】研究日期当天的 Work 输入区显示当前模型、推理强度和速度；菜单使用“更快—更智能—更快消耗用量额度”解释能力投入的连续关系。[ChatGPT](https://chatgpt.com/)

【观察】Scheduled Tasks 不支持部分模型或工具，套餐也影响并发和数量上限。[Scheduled Tasks in ChatGPT](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt)

【推断】产品正从“选择技术型号”转向“选择资源与结果策略”，但模型名、强度、速度和用量仍可能给非专家造成复合决策负担。

【建议】默认展示面向任务的选择，如“快速答复 / 深入分析 / 完成交付物”，将具体模型和高级参数放入二级层；同时显示对耗时、限额和工具可用性的影响。

### 8. 工具与审批

【观察】Work 输入区的 Plugins 菜单显示已安装插件、搜索插件和连接插件入口；官方说明插件可以包含技能、应用和模板，应用可搜索数据、提供交互 UI、执行深度研究或外部动作。[Plugins in ChatGPT and Codex](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt-and-codex) [Apps in ChatGPT](https://help.openai.com/en/articles/11487775-connectors-in)

【观察】官方要求应用在执行外部写操作前请求确认，工作区管理员还可以限制动作能力。[Apps in ChatGPT](https://help.openai.com/en/articles/11487775-connectors-in)

【观察】官方对浏览型智能体描述了高影响操作确认、敏感登录时由用户接管、任务中断和恢复等安全控制；同时指出旧 Agent 模式已由 Work 与云浏览器等当前体验替代。[ChatGPT agent](https://help.openai.com/en/articles/11752874-chatgpt-agent/)

【推断】工具选择是能力授权，批准是状态转换；两者不应被设计成同一个“启用”开关。

【建议】批准卡应说明：

- 将调用哪个工具；
- 读取或发送哪些字段；
- 目标系统和账户；
- 操作是读取、创建、更新还是删除；
- 单次批准还是持续授权；
- 拒绝后是否有替代路径。

### 9. 产物

【观察】Canvas 是与主对话并列的右侧编辑窗口，用户可直接编辑、选区要求修改、使用快捷操作和恢复旧版本；React / HTML 可在沙箱中预览。[Canvas in ChatGPT](https://help.openai.com/en/articles/9930697-what-is-the-canvas-feature-in-chatgpt-and-how-do-i-use-it)

【观察】Work 可创建或编辑文档、表格、演示文稿、报告和分析，支持参考文件、模板、预览与细化；云端生成文件可在可用时保存到 Library。[Creating and editing files with ChatGPT Work](https://help.openai.com/en/articles/20001278-creating-and-editing-documents-spreadsheets-and-presentations-with-chatgpt-work)

【推断】ChatGPT 的“产物”存在多种载体：消息、Canvas、文件、原生第三方文档。用户需要知道哪个是权威版本、编辑发生在哪里、保存是否自动完成。

【建议】每个产物必须拥有明确的身份、版本、保存位置、导出状态和与对话的关系，避免把“聊天中的文件链接”当作完整资产管理。

### 10. 记忆

【观察】Memory 摘要可被查看、编辑、删除或关闭；彻底删除某项信息可能需要同时删除聊天、归档、文件、记忆摘要并断开相关应用。Temporary Chat 不写入历史、不使用或创建记忆，也不用于训练模型。[Memory FAQ](https://help.openai.com/en/articles/8590148-memory-faq) [What is ChatGPT](https://help.openai.com/en/articles/12677804-what-is-chatgpt-faq)

【推断】“删除聊天”与“让系统忘记”不是同一个动作。这是 AI 产品最容易违背用户既有心智模型的地方之一。

【建议】任何记忆功能都应把“来源—摘要—使用—修正—删除”做成可追踪链路，并避免用单一垃圾桶图标暗示已经完成所有层级的删除。

### 11. 历史与分支

【观察】真实侧栏提供最近会话、搜索、置顶和会话选项；项目允许移动已有聊天。历史中可存在显式“分支”命名的会话，但本轮未触发分支操作。[ChatGPT](https://chatgpt.com/) [Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)

【推断】聊天历史同时承担审计记录、继续工作的入口和草稿版本树，但线性列表不擅长表达分支与合并关系。

【建议】如果编辑旧消息会产生新方向，应显示“从哪一轮分支”、当前所在分支和返回原分支的入口，不要只靠重复标题区分。

### 12. 分享

【观察】消费者共享链接是对话的只读快照；全对话分享与单条回答分享范围不同。任何拿到链接的人都可查看，当前不提供细粒度权限或过期时间；链接可以撤销。[ChatGPT Shared Links FAQ](https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq)

【观察】项目内单个聊天的分享不会同时分享项目内其他聊天、文件和说明；共享项目则是持续上下文空间。[Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)

【推断】“分享”至少包含快照分享、对象分享和空间协作三种语义，不能使用一个通用 Share 按钮而不解释范围。

【建议】分享确认页应列出：包含消息范围、是否包含未来更新、文件与引用是否可访问、受众范围、身份显示、撤销方式和有效期。

### 13. 错误恢复

【观察】官方恢复路径包括 Stop generating、Regenerate、刷新、开启新聊天、缩短或拆分输入、减少文件、检查服务状态等；上传限额和模型访问也有单独错误类型。[Troubleshooting ChatGPT Error Messages](https://help.openai.com/en/articles/7996703) [File Uploads FAQ](https://help.openai.com/en/articles/8555545-file-uploads-faq)

【推断】“重试”可能重复调用外部工具或消耗限额，因此在工具型任务中不能沿用纯文本生成的无条件 Regenerate。

【建议】恢复操作必须绑定副作用级别：

- 纯推理失败：允许直接重试；
- 读取工具失败：重试前显示来源与范围；
- 写操作失败：先检查外部系统是否已部分成功；
- 长任务失败：从安全检查点继续，而不是从头执行。

### 14. 信任、引用与不确定性

【观察】OpenAI 明确提醒 ChatGPT 可能产生错误、虚构引用或过度自信，并建议核对可靠来源；Search、数据分析和 Deep research 可提高可验证性，但不能消除错误。[ChatGPT accuracy and limitations](https://help.openai.com/en/articles/8313428-chatgpt-accuracy-and-limitations)

【观察】Deep research 输出带引用或来源链接，并允许用户选择网页、上传文件和连接应用作为来源。[Deep research in ChatGPT](https://help.openai.com/en/articles/10500283-deep-research-daq)

【推断】引用是“可检查入口”，不是正确性徽章。系统还应展示检索范围、未覆盖来源和结论与证据之间的粒度关系。

### 15. 隐私

【观察】消费者服务内容是否用于模型训练取决于设置，用户可以关闭“Improve the model for everyone”；Business、Enterprise 和 API 内容默认不用于训练。Temporary Chat 不进入历史或记忆，也不用于训练。[How your data is used](https://help.openai.com/en/articles/5722486-chatgpt-privacy-policies)

【观察】共享链接可被任何持有者查看；文件的保留与相应聊天、项目或 GPT 对象绑定。[ChatGPT Shared Links FAQ](https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq) [File Uploads FAQ](https://help.openai.com/en/articles/8555545-file-uploads-faq)

【建议】隐私提示不应只存在于设置页。上传、连接、分享、开启记忆和执行外部动作时都应提供上下文内、与当前动作直接相关的说明。

### 16. 响应式

【观察】官方资料确认 ChatGPT 可在 Web、iOS、Android 与桌面应用使用；Projects、Scheduled Tasks 和多数核心能力具有跨端支持，但部分工具和页面能力存在端差异。[What is ChatGPT](https://help.openai.com/en/articles/12677804-what-is-chatgpt-faq) [Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) [Scheduled Tasks](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt)

【观察】官方发布记录曾说明移动端为节约输入区空间，将多个工具图标合并到统一工具菜单；这支持“能力数量增长时收拢到单一入口”的响应式策略。[ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)

【建议】移动端不应简单缩窄桌面三栏布局。优先保留输入、运行状态、停止与审批；历史、来源和产物面板可以变为互斥抽屉。

### 17. 无障碍

【观察】公开首页和登录后的 ChatGPT 都暴露跳转链接、navigation、banner、main、heading、radiogroup、radio、textbox、menu、menuitem、status 与 alert 等语义结构；Work 建议区还通过 status 宣布建议数量。[OpenAI 首页](https://openai.com/) [ChatGPT](https://chatgpt.com/)

【观察】模型能力滑杆的可访问文本说明当前项位置，并提示使用左右方向键调整；新建聊天在侧栏公开键盘快捷方式。[ChatGPT](https://chatgpt.com/)

【推断】语义覆盖较好，但本轮没有使用屏幕阅读器、缩放、强制色彩或完整键盘走查，不能据此宣称符合某一级 WCAG。

【建议】AI 流式界面尤其需要验证：

- status 更新是否过于频繁；
- Stop 是否始终可聚焦；
- 工具批准是否抢夺焦点；
- 新 token 是否造成读屏重复；
- 产物面板与聊天面板的阅读顺序；
- 错误与引用能否仅靠文本识别。

---

## 3. Anthropic / Claude

## 3.1 品牌与产品营销网页

### 品牌网站

【观察】Anthropic 首页以“AI research and products that put safety at the frontier”为主命题，首屏把 Research 与 Products 直接嵌入标题链接，右侧用简短段落说明公共利益公司与风险缓解；主导航为 Research、Policy、Commitments、Learn、News、Try Claude。[Anthropic 首页](https://www.anthropic.com/)

【观察】页面背景为暖米白，正文接近黑色；首屏使用 64px 粗体无衬线标题与衬线说明文字，后续使用大面积黑色区块与衬线标题，整体没有首屏产品截图。[Anthropic 首页](https://www.anthropic.com/)

【推断】Anthropic 品牌页首先建立机构立场和可信度，再导向产品。视觉上通过编辑出版感、强烈字体对比和极少色彩传达“严肃、研究驱动、长期主义”。

### Claude 产品网站

【观察】Claude 产品页首屏使用“Meet your thinking partner”，辅以“big, bold, bewildering challenge”；左侧直接提供自然语言输入，下面用 Write、Learn、Code 作为任务框架，右侧为手绘人物线条和 Claude 橙色点缀。[Claude product overview](https://claude.com/product/overview)

【推断】Anthropic 公司网站和 Claude 产品网站使用两套相邻但不同的叙事：前者是机构、安全与研究，后者是人格化协作、创造与问题解决。

【建议】当企业品牌与产品品牌承担不同信任任务时，可以使用共享排版气质和色彩家族，但不必强求相同的内容结构。重要的是从机构承诺到产品行为能够相互验证。

## 3.2 Claude 应用：统一维度分析

### 1. 产品概念模型

【观察】登录态 Claude 侧栏一级入口为 New chat、Chats、Projects、Artifacts、Code、Customize；输入区提供 Incognito、附件与连接、模型、Effort、录音与语音模式。[Claude](https://claude.ai/)

【观察】Artifacts 是独立于聊天的一级空间，可新建、搜索和回看。官方将其定义为从对话中分离出来、可编辑、迭代、复用和分享的独立内容或应用。[What are artifacts](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them)

【推断】Claude 当前概念层级可理解为：

```text
账户 / 组织
├─ Chat：与思考伙伴持续协作
├─ Project：知识、说明和多对话的主题容器
├─ Artifact：可独立存在、编辑、运行、复用或发布的产物
├─ Code：专门化的编码工作面
├─ Customize：偏好、能力和连接的配置层
└─ Connector / Skill / Plugin：输入区可组合的能力
```

【建议】Artifact 模型值得抽象为通用对象：当输出具有独立价值、可编辑、可运行、可复用或可分享时，应从消息流中“升格”为资产。

### 2. 信息架构

【观察】Claude 将 Chats、Projects 与 Artifacts 并列；输入框的“Add files, connectors, and more”菜单集中包含文件或图片、截图、加入项目、GitHub、Skills、Connector、Plugins 和 Web search。[Claude](https://claude.ai/)

【推断】Claude 的全局 IA 更强调“工作的对象形态”，输入菜单则强调“本轮上下文与能力组合”。相比 ChatGPT 的 Chat / Work 显式模式，Claude 更倾向于在同一聊天模型内通过工具、项目和产物改变工作形态。

### 3. 导航

【观察】Claude 使用可折叠侧栏；展开时显示具名链接，收起后保留图标轨道。Projects 页面提供搜索、排序与 New project，Artifacts 页面提供搜索与 New artifact。[Claude Projects](https://claude.ai/projects) [Claude Artifacts](https://claude.ai/artifacts)

【观察】官方说明 Projects 可创建、加入知识、设置项目说明、移动聊天、分享并设置 Can use / Can edit 权限。[Claude Projects help](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)

【推断】Claude 通过把 Projects 和 Artifacts 做成集合页，弱化“所有东西都必须从历史对话找回”的依赖。

### 4. 输入与输出

【观察】新建页使用人格化问候语和“How can I help you today?”；单一大输入框承载文本、附件、模型、强度、录音和语音入口。[Claude](https://claude.ai/)

【观察】官方建议像与同事或朋友交流一样自然地给 Claude Prompt，并通过迭代和追问推进复杂任务。[Get started with Claude](https://support.claude.com/en/articles/8114491-get-started-with-claude)

【推断】输入心智模型是“向协作者描述问题”，而非填写命令表单；但大量能力被收进加号菜单，首次用户可能无法预见项目、连接器和 Web search 对上下文的影响。

【建议】自然语言输入不能替代能力可发现性。可用动态提示展示“你可以添加的上下文”和“这个任务会如何执行”，但不应让首页堆满功能按钮。

### 5. 流式与长时执行状态

【观察】Extended thinking 开启后显示 Thinking 指示器、耗时计时器和可展开的 Thinking 摘要区域；官方将 Effort 与 Thinking 解释为不同设置。[Claude model, effort, and thinking](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)

【观察】Research 会进行多轮递进搜索并在数分钟内返回带引用的长报告；Web search、Extended thinking 和 Research 被分别用于即时检索、深度推理和多来源研究。[Use research on Claude](https://support.claude.com/en/articles/11088861-use-research-on-claude) [When to use search, thinking, and research](https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research)

【观察】长对话接近上下文限制时，可出现“organizing its thoughts”以表示自动上下文管理正在进行。[Claude usage and length limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)

【推断】Claude 用可见的“Thinking / Research / organizing”为不同内部过程建立状态语言，这比单一 loading 更利于预期管理，但状态含义仍需要避免被误解为完整可验证推理。

### 6. 上下文与文件

【观察】输入菜单可添加本地文件或照片、截图、项目和 GitHub；Web search 是带勾选状态的独立能力。[Claude](https://claude.ai/)

【观察】项目知识会在该项目的所有聊天中使用；官方明确指出，除非加入项目知识库，否则同一项目内不同聊天之间的上下文并不会自动共享。[Claude Projects help](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)

【观察】Claude 可创建和编辑 XLSX、PPTX、DOCX、PDF，并可处理多文件；项目文件可以进入其计算环境。[Create and edit files with Claude](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)

【推断】“同项目”不等于“所有聊天自动互知”是重要边界。项目 UI 应明确哪些内容是项目知识、哪些只是某个聊天的附件。

【建议】对每个上下文对象标注作用域：

- only this message；
- this chat；
- this project；
- account memory；
- connected service；
- organization policy。

### 7. 模型与能力选择

【观察】研究日期当天 Free 账户的模型菜单显示 Fable、Opus、Sonnet、Haiku，并使用“For your toughest challenges / For complex tasks / Most efficient for everyday tasks / Fastest for quick answers”等任务语言解释差异；菜单同时提供 Effort 和 More models。[Claude](https://claude.ai/)

【观察】官方说明模型菜单控制模型、Effort 和 Extended thinking；更高 Effort 更彻底，但更慢、更耗 token，也更快达到使用上限。[Claude model, effort, and thinking](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)

【推断】Claude 将技术型号与面向用户的用途说明同时呈现，降低了纯模型名的理解门槛；但型号、订阅、Effort、Thinking 和工具仍形成多维组合。

### 8. 工具与审批

【观察】输入菜单将 Skills、Connectors、Plugins 和 Web search 放在同一扩展入口；连接器可以读取数据或在外部服务中执行动作。[Claude](https://claude.ai/) [Claude connectors](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)

【观察】Team / Enterprise 管理员可对连接器或具体工具设置 Always allow、Needs approval、Blocked；个人权限不能突破组织策略和源系统权限。[Claude connectors](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)

【观察】自定义远程 MCP 连接器可能包含读取、创建、修改、删除与代用户执行的动作；官方提醒用户审查批准请求，并只对可信服务器和工具使用 Allow always。[Custom connectors using remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)

【推断】Anthropic 将权限设计成多层“上限”：源系统权限、组织政策、角色政策、个人偏好和单次批准共同决定一次调用能否发生。

【建议】自有产品也应使用“最严格者生效”的权限合成，不要让个人的“始终允许”覆盖组织的“每次询问”。

### 9. 产物

【观察】Artifact 可承载文档、代码、单页网站、SVG、图表和交互 React 组件；在聊天右侧独立显示，可原位编辑、选区请求修改、查看版本、下载、复制与切换多个 Artifact。[What are artifacts](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them)

【观察】Artifact 错误时提供“Try fixing with Claude”，将错误详情带入下一条消息；Artifact 还可接入 MCP、使用个人或共享持久存储，并在首次访问共享存储时显示确认。[What are artifacts](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them)

【观察】消费者可以公开发布 Artifact，组织账户可以内部分享；发布后的 Artifact 可嵌入外部网站，取消发布可能永久删除其持久存储。[Publish and share artifacts](https://support.claude.com/en/articles/9547008-publish-and-share-artifacts)

【推断】Claude 将“结果”推进为带运行时、版本、权限、存储、分享和错误恢复的微型应用对象。这是其最具方法论价值的前端模式。

【建议】Artifact 类对象应拥有自己的生命周期状态：

```text
draft → generating → previewable → editable
→ versioned → published/shared → revoked/archived
```

并与生成它的对话版本保持可追溯关系。

### 10. 记忆

【观察】Claude 支持搜索过去聊天；搜索作为可见工具调用出现。项目内搜索限制在对应项目。Incognito chat 不保存到聊天历史，也不会被过去聊天搜索使用。[Claude chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)

【观察】官方正在引入新的记忆体验，同时保留旧版说明。旧版中，非项目聊天和每个项目拥有分离的记忆摘要；用户可查看、编辑、暂停或重置记忆，过去聊天引用可跳回原聊天。[Claude chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)

【推断】Claude 通过“项目记忆隔离 + 过去聊天引用”降低跨主题污染，并让记忆具备来源追踪；但功能处于迁移期，不应把帮助页面中的所有行为假定为所有账户一致。

### 11. 历史与分支

【观察】侧栏提供 Chats 与最近会话；Projects 支持批量移动聊天。[Claude](https://claude.ai/) [Claude Projects help](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)

【观察】官方说明编辑早期消息会产生一个不同的会话版本以及相应的一组 Artifacts，从而允许探索不同方向且不丢失原版本。[What are artifacts](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them)

【推断】Claude 已具有分支语义，但该语义主要通过“编辑旧消息后产生不同版本”体现，而不是把完整树形结构放在一级导航中。

### 12. 分享

【观察】Claude 聊天默认私有；分享后生成当时消息和 Artifacts 的快照，之后的新消息默认不进入旧快照。附件文件本身和 MCP 原始工具数据不包含在共享快照中。[Share and unshare chats](https://support.claude.com/en/articles/10593882-share-and-unshare-chats)

【观察】Free / Pro / Max 可公开发布 Artifact，Team / Enterprise 仅能在组织内分享；若 Artifact 来自项目，查看者还需要项目权限。[Publish and share artifacts](https://support.claude.com/en/articles/9547008-publish-and-share-artifacts)

【推断】Claude 将“聊天快照”和“可交互 Artifact 发布”明确区分：前者是过程记录，后者是可消费、可运行的作品。

### 13. 错误恢复

【观察】Claude 对使用限额、长度限额、登录、容量和服务事故给出不同错误；长度错误建议减少文件、拆分内容或新建会话，服务事故建议检查状态页。[Troubleshoot Claude error messages](https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages)

【观察】Artifact 运行错误可通过“Try fixing with Claude”把机器错误转译为新一轮协作；长聊天还可自动总结早期内容以继续工作。[What are artifacts](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them) [Claude usage and length limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)

【推断】Claude 的恢复模式强调“把错误转成带上下文的新请求”，这是 AI 界面比传统静态错误页更有优势的地方。

### 14. 信任、引用与不确定性

【观察】Anthropic 明确指出 Claude 可能生成错误、误导信息或看似权威但无依据的引文；建议用户核对高风险建议和搜索引用的原始网页。[Claude incorrect or misleading responses](https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on)

【观察】Research 输出带可检查引用；过去聊天搜索也可显示回到原聊天的引用。[Use research on Claude](https://support.claude.com/en/articles/11088861-use-research-on-claude) [Claude chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)

【推断】Claude 的“来源”包含外部事实来源与内部记忆来源两类。两者应使用不同视觉语义，避免把“这是从你过去说过的内容得出”误认成公开事实证据。

### 15. 隐私

【观察】Incognito chat 不用于改进 Claude，即使用户开启 Model Improvement；组织账户中的 Incognito chat 仍可能受组织保留和导出政策约束。[Sensitive data and conversation visibility](https://support.claude.com/en/articles/8325621-i-would-like-to-input-sensitive-data-into-my-chats-with-claude-who-can-view-my-conversations) [Claude chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)

【观察】分享聊天时不包含附件本体与 MCP 原始数据；分享 Artifact 时，查看者可能获得创建对话中的附件访问权，官方要求用户分享前考虑敏感文件。[Share and unshare chats](https://support.claude.com/en/articles/10593882-share-and-unshare-chats) [Publish and share artifacts](https://support.claude.com/en/articles/9547008-publish-and-share-artifacts)

【推断】“同样是分享”，聊天和 Artifact 对附件的处理不同。若只显示一个通用分享图标，用户很容易形成错误预期。

### 16. 响应式

【观察】Claude 官方支持 Web、Desktop、iOS 与 Android；文件创建、Research 等能力也声明跨 Web、Desktop、Mobile 提供，但连接器安装仍以 Web 和 Desktop 为主要路径。[Get started with Claude](https://support.claude.com/en/articles/8114491-get-started-with-claude) [Create and edit files with Claude](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude) [Claude connectors](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)

【推断】跨端一致的应是对象和状态语义，而不是所有控件的位置。桌面双栏 Artifact、移动端全屏 Artifact 和语音入口可以不同，但版本、分享、来源与审批含义必须一致。

### 17. 无障碍

【观察】登录态 Claude 暴露具名 Sidebar、Home、New chat、Chats、Projects、Artifacts、Code、Customize、textbox、menu、menuitem、menuitemradio、status、dialog 和 Notifications region；模型选项包含用途描述，不只依赖型号。[Claude](https://claude.ai/)

【观察】附件菜单公开 Ctrl+U；通知区域标注 F8；Incognito、录音和语音入口具备可访问名称。[Claude](https://claude.ai/)

【推断】其基础语义结构较完整，但本轮没有完成全键盘、屏幕阅读器、对比度、缩放或动态更新测试，不能由 DOM 结构推断整体无障碍合规。

【建议】Artifact 双栏尤其应验证：

- 焦点在聊天与 Artifact 间如何移动；
- 版本切换是否宣布；
- 代码预览、运行结果与错误的阅读顺序；
- 选区“Edit with Claude”是否有键盘等价操作；
- 拖拽或悬停操作是否有非指针替代。

---

## 4. 跨产品比较矩阵

| 维度 | ChatGPT | Claude | 方法论含义 |
|---|---|---|---|
| 核心隐喻 | Chat 与 Work 双模式 | 思考伙伴 + 统一聊天工作台 | 先明确产品是“对话”还是“委托执行”，或显式支持二者 |
| 长期容器 | Projects | Projects | 项目必须定义文件、说明、聊天与记忆的作用域 |
| 跨会话文件 | Library | 主要通过项目、聊天和生成文件 | 文件是否为独立资产需显式说明 |
| 可编辑产物 | Canvas、文件、第三方原生文档 | Artifact、生成文件 | 输出升格为资产后需要身份、版本、保存、运行与分享 |
| 后台持续工作 | Scheduled、监控、Work | Research；其他主动工作因产品面而异 | 区分前台流式回答与可离开页面的后台任务 |
| 工具生态 | Plugins / apps / skills | Skills / Connectors / Plugins | “安装能力”“连接账户”“批准动作”是三个不同阶段 |
| 模型控制 | 模型 + 推理强度 + 速度 | 模型 + Effort + Thinking | 默认用任务语言解释，高级层再展示技术参数 |
| 记忆 | 摘要、来源、文件与连接应用 | 聊天搜索、记忆摘要、项目隔离、过去聊天引用 | 记忆必须可见、可修正、可溯源、可暂停或删除 |
| 分享聊天 | 只读快照，可按全聊或单条回答 | 消息与 Artifact 快照，附件和 MCP 原始数据不随聊天分享 | 分享前必须展示实际包含范围 |
| 分享产物 | 文件 / Canvas / 项目因对象而异 | Artifact 发布或组织内分享 | 产物分享和聊天分享不能共用模糊语义 |
| 视觉语言 | 中性系统感、白底、低对比线框、内容图像 | 暖米白、衬线与无衬线对比、Claude 橙、手绘感 | 视觉风格应服务产品人格，但交互状态需要跨风格保持清晰 |
| 信任 | 搜索、Deep research 引用、Memory sources、数据控制 | Research 引用、过去聊天引用、权限分层、Incognito | 外部事实、内部记忆、工具结果应使用不同来源类型 |

---

## 5. 可复用的 AI 应用心智模型

## 5.1 用户不是在使用“一个聊天框”

【推断】结合两款产品，可将 AI 应用的用户心智模型拆成八个可感知对象：

1. **会话 Conversation**：我和 AI 正在讨论什么。
2. **任务 Task**：我委托 AI 完成什么，以及是否已完成。
3. **空间 Workspace / Project**：哪些材料与规则长期属于同一主题。
4. **上下文 Context**：这一次 AI 实际能看到什么。
5. **能力 Capability**：模型、搜索、代码、技能、插件能做什么。
6. **授权 Permission**：AI 这一次可以读取或改变什么。
7. **产物 Artifact**：结果能否脱离聊天独立编辑、运行、保存和交付。
8. **记忆 Memory**：系统会跨会话保留什么，以及我如何纠正或删除。

【建议】设计评审时必须能用一句话回答每个对象的边界，否则用户会把系统行为解释成“AI 自己决定的”。

## 5.2 对象关系建议

```text
Account / Organization
├─ Global preferences
├─ Global memory
├─ Connections & permissions
├─ Projects
│  ├─ project instructions
│  ├─ project knowledge / files
│  ├─ project memory
│  ├─ conversations
│  │  ├─ messages
│  │  ├─ execution runs
│  │  ├─ tool calls / approvals
│  │  └─ artifacts
│  └─ scheduled tasks
└─ Standalone conversations
   ├─ temporary / incognito
   ├─ messages
   ├─ execution runs
   └─ artifacts
```

【建议】实际产品不一定要把整个树暴露给用户，但数据与交互必须遵守一致关系。尤其不要让同名“文件”“记忆”“分享”在不同页面拥有未经说明的不同语义。

## 5.3 用户的三次关键判断

【推断】一个 AI 请求从输入到完成，用户需要连续回答三类问题：

### 发送前：它会看到什么、做什么？

- 当前模式是聊天、研究还是执行任务？
- 使用哪些文件、项目、记忆和连接？
- 是否可能访问外部系统？
- 预计耗时、资源和结果形态是什么？

### 执行中：它现在在哪里、我还能控制什么？

- 正在排队、思考、搜索、运行代码、调用工具还是等待批准？
- 我能停止、修改方向、撤回权限还是让它后台继续？
- 已经产生了哪些外部副作用？

### 完成后：结果是什么、为什么可信、保存在哪里？

- 是消息、草稿、文件、Artifact，还是外部系统中的变更？
- 使用了哪些公开来源、内部文件、记忆或工具结果？
- 是否完整，存在哪些不确定性？
- 如何编辑、版本化、分享、撤销或再次运行？

---

## 6. AI 前端交互框架

## 6.1 Composer 不只是输入框

【建议】AI Composer 至少由以下可独立审查的区域组成：

```text
Mode / Intent
Context receipt
Natural-language input
Attachment & source controls
Capability / model policy
Execution policy
Send / stop
Privacy and persistence cue
```

【推断】ChatGPT 的 Chat / Work、项目与插件入口，以及 Claude 的附件 / 连接器 / Web search 和模型 Effort 菜单，都说明输入区已经成为“本次执行的控制台”。

## 6.2 Run 是一等对象

【建议】每次 AI 执行都应生成独立 Run：

```text
Run
├─ requested outcome
├─ context snapshot
├─ model / effort policy
├─ tool permission envelope
├─ progress events
├─ approvals
├─ outputs
├─ external side effects
└─ terminal state
```

这样才能安全支持重试、部分完成、后台继续、恢复检查点与审计。

## 6.3 状态必须面向用户命名

【建议】不要把底层技术日志原样显示，也不要只显示“AI 正在工作”。使用用户能判断下一步的状态：

| 状态 | 用户需要知道 | 必要操作 |
|---|---|---|
| Preparing | 正在理解目标和组织步骤 | 修改目标、取消 |
| Needs context | 缺少什么、为什么需要 | 添加、跳过、改目标 |
| Needs approval | 将在哪个系统做什么 | 允许一次、拒绝、修改范围 |
| Working | 正在执行哪一阶段 | 停止、后台继续 |
| Waiting for user | 需要哪个选择 | 回答、保存稍后 |
| Partially complete | 完成了什么、没完成什么 | 接续、导出已完成部分 |
| Completed | 交付物、来源、保存位置 | 审阅、编辑、分享 |
| Failed safely | 是否发生副作用、从哪里恢复 | 安全重试、回滚、求助 |

## 6.4 审批不是弹窗，而是决策界面

【建议】借鉴两家权限模型，审批应使用“能力 × 对象 × 动作 × 范围 × 时长”五元组：

```text
GitHub × repository A × create issue × this project × once
Calendar × work account × create event × selected calendar × this task
Drive × folder B × read files × matching query × until disconnected
```

拒绝必须是正常分支，不应被设计成错误。

## 6.5 产物应与聊天解耦但保持血缘

【建议】达到以下任一条件时，将输出升格为 Artifact：

- 用户会在聊天外继续使用；
- 需要直接编辑或运行；
- 存在多个版本；
- 需要单独分享或权限；
- 需要持久数据；
- 是任务的正式交付物。

Artifact 页面应保留“由哪次 Run、哪些上下文和哪些来源生成”的血缘信息。

---

## 7. 视觉框架启示

【观察】OpenAI 和 Anthropic 都没有把“AI 感”建立在通用紫色渐变、玻璃拟态和密集光效上。OpenAI 使用白、黑、低对比边框和图像内容；Anthropic 使用暖米白、黑、编辑式衬线、品牌橙和手绘图形。[OpenAI 首页](https://openai.com/) [Anthropic 首页](https://www.anthropic.com/) [Claude product overview](https://claude.com/product/overview)

【推断】高级感来自：

- 稳定而少量的设计规则；
- 明确的文字尺度和内容节奏；
- 高留白与低装饰密度；
- 核心动作周围的视觉安静；
- 用品牌资产表达差异，而不是用控件装饰表达差异。

【建议】AI 应用视觉系统应优先为以下信息建立语义，而非追求装饰：

- 用户输入与 AI 输出；
- 内部记忆来源与外部事实来源；
- 草稿与已保存产物；
- 只读动作与写入动作；
- 正常运行、等待批准、风险警告和失败；
- 临时 / Incognito 与持久会话；
- 当前项目上下文与全局上下文。

---

## 8. 反模式

### 8.1 把所有行为都叫“聊天”

【问题】后台任务、外部写操作和正式文件生成都被包在消息气泡中，用户无法判断执行边界。

【改进】把 Chat、Run、Task、Artifact 分成不同对象和状态。

### 8.2 把所有来源都叫“上下文”

【问题】当前附件、项目文件、历史、记忆、搜索和连接应用混在一起，用户无法回答“它为什么知道这个”。

【改进】显示来源类型、作用域、使用记录与删除路径。

### 8.3 用模型名替代结果预期

【问题】用户被迫理解技术型号，却仍不知道速度、深度、成本和工具能力。

【改进】先展示任务策略，再展示模型细节。

### 8.4 重试可能重复副作用

【问题】把工具失败当成文本失败，Regenerate 可能再次发送、创建或修改。

【改进】重试前检查外部系统状态，使用幂等键或恢复点，并明确提示已完成动作。

### 8.5 “删除聊天”被误认为“忘记”

【问题】聊天、记忆摘要、项目文件和连接数据的生命周期不同。

【改进】提供分层删除说明和完整忘记流程。

### 8.6 一个 Share 按钮隐藏多个范围

【问题】用户不知道分享的是消息快照、整个项目、附件、Artifact 运行时还是未来更新。

【改进】分享前生成内容清单与权限摘要。

---

## 9. 可直接进入方法论的质量门禁

### 心智模型门禁

- 用户能否区分对话、任务、项目和产物？
- 用户能否预测离开页面后任务是否继续？
- 用户能否说出结果保存在哪里？
- 用户能否理解“删除”和“忘记”的差异？

### 上下文门禁

- 发送前是否能检查可访问来源？
- 回答后是否能检查实际使用来源？
- 项目、会话、记忆和连接器作用域是否明确？
- 不同来源是否能独立移除？

### 执行门禁

- 长任务是否有阶段、进度和停止入口？
- 等待批准是否是明确状态？
- 失败后是否说明副作用和恢复点？
- 重试是否保证不重复外部动作？

### 产物门禁

- 产物是否有独立身份与版本？
- 是否能追溯生成它的 Run 与上下文？
- 保存、导出、发布和分享是否为不同动作？
- 运行错误是否可回到带上下文的修复流程？

### 信任门禁

- 引用是否可打开并对应具体声明？
- 内部记忆与外部事实是否视觉区分？
- 是否标注证据空缺与不确定性？
- 高风险动作是否显示目标、字段与权限范围？

### 无障碍门禁

- 流式更新是否避免读屏信息轰炸？
- Stop、Approve、Deny 是否始终可键盘访问？
- 状态是否不只依赖颜色和动画？
- 双栏产物是否有明确焦点顺序和跳转入口？

---

## 10. 证据缺口与后续研究

1. 【缺口】未提交真实 Prompt，因此没有直接测量首 token 时间、连续 token 更新、停止后的保留行为、重试是否产生分支以及语音交互。
2. 【缺口】未执行真实工具写操作，因此审批卡、拒绝路径、部分成功、幂等恢复主要依据官方资料。
3. 【缺口】Claude 为 Free 账户，ChatGPT 为 Pro 账户；套餐差异使部分对比不能视为严格同条件实验。
4. 【缺口】未进入企业工作区，组织分享、RBAC、审计和管理员限制主要来自官方文档。
5. 【缺口】未完成真实窄视口、iOS、Android 与桌面客户端的逐屏对比。
6. 【缺口】未使用 NVDA、JAWS、VoiceOver 等屏幕阅读器，也未做 200% / 400% 缩放、强制色彩、减少动态效果和完整键盘走查。
7. 【缺口】产品处于快速演进期，特别是 ChatGPT 的 Work / Plugins 和 Claude 的新 Memory / Artifacts 能力，应在正式发布方法论前再次复核。

【建议】下一轮验证使用同一组无敏感测试任务：

- 简短事实问答；
- 上传两个公开 PDF 并比较；
- 开启搜索并检查引用；
- 创建一个可编辑文档产物；
- 连接只读测试数据源；
- 触发一次需要批准的沙箱写操作；
- 中途停止长任务并恢复；
- 编辑早期消息并检查分支；
- 分享聊天与分享产物；
- 删除聊天后检查记忆与文件；
- 在 390px、768px、1280px、1920px 下截图；
- 使用键盘与屏幕阅读器重复核心流程。

---

## 11. 官方来源索引

### OpenAI

- [OpenAI 首页](https://openai.com/)
- [ChatGPT](https://chatgpt.com/)
- [What is ChatGPT](https://help.openai.com/en/articles/12677804-what-is-chatgpt-faq)
- [ChatGPT Work and Codex](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)
- [Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
- [Scheduled Tasks in ChatGPT](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt)
- [Apps in ChatGPT](https://help.openai.com/en/articles/11487775-connectors-in)
- [Plugins in ChatGPT and Codex](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt-and-codex)
- [Deep research in ChatGPT](https://help.openai.com/en/articles/10500283-deep-research-faq)
- [Memory FAQ](https://help.openai.com/en/articles/8590148-memory-faq)
- [Canvas in ChatGPT](https://help.openai.com/en/articles/9930697-what-is-the-canvas-feature-in-chatgpt-and-how-do-i-use-it)
- [Creating and editing files with ChatGPT Work](https://help.openai.com/en/articles/20001278-creating-and-editing-documents-spreadsheets-and-presentations-with-chatgpt-work)
- [File Uploads FAQ](https://help.openai.com/en/articles/8555545-file-uploads-faq)
- [ChatGPT Shared Links FAQ](https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq)
- [Troubleshooting ChatGPT Error Messages](https://help.openai.com/en/articles/7996703)
- [ChatGPT accuracy and limitations](https://help.openai.com/en/articles/8313428-chatgpt-accuracy-and-limitations)
- [How your data is used](https://help.openai.com/en/articles/5722486-chatgpt-privacy-policies)
- [ChatGPT agent](https://help.openai.com/en/articles/11752874-chatgpt-agent/)
- [ChatGPT Release Notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)

### Anthropic / Claude

- [Anthropic 首页](https://www.anthropic.com/)
- [Claude product overview](https://claude.com/product/overview)
- [Claude](https://claude.ai/)
- [Get started with Claude](https://support.claude.com/en/articles/8114491-get-started-with-claude)
- [Claude model, effort, and thinking](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)
- [Claude Projects help](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)
- [What are artifacts](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them)
- [Publish and share artifacts](https://support.claude.com/en/articles/9547008-publish-and-share-artifacts)
- [Share and unshare chats](https://support.claude.com/en/articles/10593882-share-and-unshare-chats)
- [Claude chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- [Claude connectors](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
- [Custom connectors using remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- [Use research on Claude](https://support.claude.com/en/articles/11088861-use-research-on-claude)
- [When to use search, thinking, and research](https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research)
- [Create and edit files with Claude](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)
- [Claude usage and length limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)
- [Troubleshoot Claude error messages](https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages)
- [Claude incorrect or misleading responses](https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on)
- [Sensitive data and conversation visibility](https://support.claude.com/en/articles/8325621-i-would-like-to-input-sensitive-data-into-my-chats-with-claude-who-can-view-my-conversations)
