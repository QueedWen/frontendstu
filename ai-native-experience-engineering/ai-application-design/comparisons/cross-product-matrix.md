# OpenAI、Anthropic、Gemini、Kimi 前端设计对照

> 基准日期：2026-07-29  
> 证据：真实公开页面、可访问应用界面、官方帮助资料与专项研究笔记。  
> 说明：矩阵是研究时间切片，不是产品排名；空缺表示本轮证据不足，不等于功能不存在。

## 1. 研究访问边界

| 产品 | 本轮直接观察 | 官方资料补充 | 主要缺口 |
|---|---|---|---|
| ChatGPT | 应用外壳、Chat / Work、侧栏、Composer、模型与插件入口、营销页 | Projects、Scheduled、Deep Research、Canvas、Apps、Memory、分享 | 未真实发送 Prompt、未触发写审批与故障 |
| Claude | 应用外壳、侧栏、Composer、模型 / Effort、产品与品牌页 | Projects、Artifacts、Connectors、Research、Memory、文件、分享 | 未真实运行 Artifact / 工具；企业与移动端有限 |
| Gemini | 未登录应用、Composer、模型 / 工具入口、产品页 | Canvas、Deep Research、Connected Apps、Memory、分享、Agent | 登录后灰度 UI、真实运行与审批有限 |
| Kimi | 未登录应用、侧栏能力目录、Composer、窄屏布局、功能页 | Agent、Research、Projects、Memory、Websites、Plugins、Scheduled | 高风险操作审批、Chat 分支与完整无障碍有限 |

详细证据：

- [ChatGPT / Claude 研究笔记](../research-notes/openai-anthropic.md)
- [Gemini / Kimi 研究笔记](../research-notes/gemini-kimi.md)

## 2. 战略层对照

| 维度 | ChatGPT | Claude | Gemini | Kimi |
|---|---|---|---|---|
| 【推断】主角色 | 助手 + 执行工作空间 | 思考与创作伙伴 | 统一、多模态助手 | 多交付物 AI 工作台 |
| 复杂性策略 | Chat / Work 显式分流 | 对话统一，Artifact 升格 | 初始极简、渐进披露 | 能力和交付物主动外显 |
| 主要开始方式 | 选择 Chat / Work 后描述目标 | 在统一 Composer 中描述目标 | 单一 Composer | Composer + 能力快捷入口 |
| 长期组织 | Projects、Library、Scheduled | Projects、Artifacts | Gems / Chat / Activity 等 | Projects、Tasks、Artifacts |
| 主要交付模型 | 回答、Canvas、文件、工作任务 | 回答、Artifact、文件 | 回答、Canvas、Research | 回答、报告、Docs、Sheets、Slides、Websites |
| 品牌人格 | 中性、系统化、通用平台 | 温暖、编辑式、思考伙伴 | 流体、感知型、环境智能 | 克制、高效、生产力工具 |

### 结论

【推断】四者最大的差异不在圆角、颜色或动效，而在“复杂性何时出现”：

- ChatGPT 先让用户区分聊天与工作；
- Claude 让对话持续主导，再把结果升格为 Artifact；
- Gemini 尽量让意图先行，能力随后出现；
- Kimi 让明确交付物和专业能力更早可见。

【建议】产品必须先选择主策略，不能同时把“完全统一输入”和“所有能力一级展开”都做到极致。

## 3. 概念对象

| 对象 | ChatGPT | Claude | Gemini | Kimi | 通用要求 |
|---|---|---|---|---|---|
| Conversation | Chat | Chat | Chat | Chat | 保留历史、分支和 Run 关系 |
| Task / Run | Work、Deep Research、Scheduled | Research 与工具运行 | Deep Research、Agent | Agent、Research、Scheduled | 独立状态、后台、恢复 |
| Project | Projects | Projects | Gem / 长期定制对象承担部分作用 | Projects | 定义上下文、记忆和权限范围 |
| Context | 文件、项目、记忆、应用、搜索 | 文件、项目、GitHub、连接器、记忆、搜索 | 文件、应用、Chat、记忆、Instructions | 文件、Project、插件、记忆、网页 | 发送前计划、执行后回执 |
| Capability | 模型、Plugins、Apps、Canvas | 模型、Skills、Connectors、Plugins | 模型、Tools、Apps、Canvas | 模型、思考强度、Plugins、专业入口 | 与模式和权限分离 |
| Approval | 外部写动作确认 | 分层连接器权限 / 工具策略 | Agent 高风险动作确认 | 安装 / OAuth 可确认；动作级证据有限 | 动作时、具体参数、可拒绝 |
| Artifact | Canvas、生成文件、外部文档 | Artifact、生成文件 | Canvas、研究报告 | Docs、Sheets、Slides、Websites、报告 | ID、版本、保存、分享、血缘 |
| Memory | 记忆摘要、过去聊天、文件与连接来源 | 记忆摘要、聊天搜索、项目隔离 | 过去聊天个性化、Instructions、Activity | Memory Space、Project Context | 来源、作用域、修改与删除 |
| Share | 消息 / 对话快照、项目 | 消息 / Chat / Artifact | Chat / Canvas 快照与副本 | Chat / 报告 / 部署网站 | 内容清单、受众、持续性 |

## 4. 信息架构

| 维度 | ChatGPT | Claude | Gemini | Kimi |
|---|---|---|---|---|
| 全局导航 | 时间历史 + Projects / Library / Scheduled / Plugins | Chats / Projects / Artifacts / Code / Customize | 复杂能力多在 Composer 与折叠导航 | Plugins / Tasks / PPT / Research / Docs / Websites / Sheets / Projects / Chats |
| IA 优势 | 平台对象丰富，可持续工作 | 对象分类清晰，Artifact 独立 | 初始决策成本低 | 能力发现与专业任务直达 |
| IA 风险 | 时间、容器、资产、能力混合 | 统一输入菜单持续变复杂 | 隐藏能力与作用域难以预测 | 任务、能力、产品名同级重叠 |
| 适用阶段 | 能力体系广、跨任务平台 | 创作 / 知识工作核心明确 | 早期或消费级高频入口 | 稳定能力族与专业用户 |

### 设计判定

【建议】导航应按影响范围分层：

```text
全局：Projects / Tasks / Artifacts / Tools / Settings
任务：当前 Thread / Run / Artifact / Context
本轮：Mode / Model policy / Attachments / Tool scope
```

不要让每个新模型或功能都自动成为一级导航。

## 5. Composer

| 维度 | ChatGPT | Claude | Gemini | Kimi |
|---|---|---|---|---|
| 核心输入 | Chat / Work 共用容器 | 统一输入 | 单一、低密度输入 | 大型任务配置器 |
| 周边控制 | 文件、项目、插件、模型、推理 / 速度 | 文件、项目、GitHub、Skills、Connectors、Plugins、Web、模型 / Effort | 文件 / Apps、Tools、模型 / Thinking、语音 | 文件、插件 / 技能、模型、思考强度、模式 |
| 优点 | 模式明确，能力组合丰富 | 对话入口连续 | 首次使用最简单 | 专业能力可发现 |
| 风险 | 同外观承载不同承诺 | 菜单层级快速膨胀 | 当前模式与上下文可能隐形 | 发送前配置负担高 |

【建议】Composer 的通用结构：

```text
意图
→ 显式上下文
→ 当前模式与执行策略
→ 工具 / 高级能力
→ 发送或停止
→ 持久化 / 隐私提示
```

## 6. 模型、模式与投入程度

| 产品 | 当前表达方式 | 认知含义 |
|---|---|---|
| ChatGPT | 模型 + 推理强度 + 速度 / 用量 | 技术型号与资源投入并存 |
| Claude | 模型 + Effort + Extended Thinking | 模型、投入和推理能力分层 |
| Gemini | Flash-Lite / Flash / Pro + Thinking 等 | 速度、质量、配额和能力组合 |
| Kimi | 快速 / K3 / 集群 + 思考强度 | 模型路线与计算投入双轴 |

【推断】四者都在从“选模型名”转向“选任务结果策略”，但技术名仍然会给普通用户造成复合决策。

【建议】默认层使用：

- 快速回答；
- 深入分析；
- 完成交付物；
- 允许后台执行。

高级层再显示模型、推理强度、上下文、成本和兼容能力。自动路由后提供实际执行回执。

## 7. 即时生成与长任务

| 维度 | ChatGPT | Claude | Gemini | Kimi |
|---|---|---|---|---|
| 即时生成 | Thinking / Generating / Stop / Regenerate | 流式回答、Thinking / Research | 流式回答与回答版本 | Chat 流式回答 |
| 研究计划 | Deep Research 可先改计划 | Research 有多步搜索与引用 | Deep Research 可编辑 Plan | Deep Research 澄清范围并展示过程 |
| 后台 | Work / Scheduled / Deep Research | Research；其他随产品能力 | Deep Research / Agent | Agent / Research / Scheduled |
| 用户控制 | 停止、改变方向、批准 | 停止、工具权限、结果继续 | 修改计划、通知、停止 | 计划、进度、停止、后台 |
| 核心风险 | 多时间模型共用聊天外观 | 长任务与普通聊天边界 | 复杂流程被极简外壳隐藏 | 多种 Agent / Task 入口状态不一致 |

【建议】统一 Run 状态：

```text
queued → planning → awaiting_review → running
→ awaiting_input / awaiting_approval
→ finalizing
→ succeeded / partial / failed / cancelled
```

同时把 Transport、Run、ToolCall 与 Artifact 状态分开。

## 8. 工具与权限

| 阶段 | ChatGPT | Claude | Gemini | Kimi |
|---|---|---|---|---|
| 发现 / 安装 | Plugins / Apps | Skills / Connectors / Plugins | Connected Apps / Tools | Plugins / Skills |
| 连接账户 | 应用 OAuth / Workspace policy | Connector / MCP connection | Google / 第三方应用连接 | OAuth / 插件连接 |
| 本轮调用 | Composer / 运行活动 | Composer / Tool activity | Tools / Agent | Composer / Agent 过程 |
| 动作批准 | 官方要求外部写动作确认 | Always allow / Needs approval / Blocked 等 | 高风险动作确认 | 操作级公开证据仍不足 |
| 管理范围 | 用户 + Workspace | 个人 + 组织政策 | 账户与 Agent 授权 | 插件与账号设置 |

【建议】权限流程严格分成：

```text
能力可见
→ 安装
→ 连接账户
→ 本轮选择
→ 动作参数形成
→ 风险策略判断
→ 动作时批准
→ 事务确认
→ 审计 / 撤销
```

“已连接”永远不等于“可代表用户执行任何动作”。

## 9. Artifact

| 维度 | ChatGPT | Claude | Gemini | Kimi |
|---|---|---|---|---|
| 主要载体 | Canvas、文档 / 表格 / 演示、外部原生文档 | Artifact、生成文件 | Canvas、研究报告、外部生产力对象 | Docs / Sheets / Slides / Websites / 报告 |
| 与 Chat 关系 | 右侧 Canvas 或文件结果 | 对话旁独立 Artifact | Canvas 从对话升格 | 多个专用工作台和产物入口 |
| 编辑 | 直接编辑、选区修改 | 直接编辑 / 迭代 | Canvas 编辑 | 专用类型编辑与生成 |
| 版本 | Canvas 恢复旧版本 | Artifact 版本 / 发布 | 版本能力随对象变化 | Websites 明确版本 / 回滚 |
| 运行 / 预览 | React / HTML 沙箱 | 可运行交互 Artifact | Canvas / 外部对象 | Website Code / Preview |
| 发布 / 分享 | 文件、Canvas、项目语义不同 | Artifact 发布与组织分享 | Chat / Canvas 快照 | Website 发布与访问控制 |

【推断】Claude 的强项是把 Artifact 作为对话协作的自然延伸；Kimi 的强项是让多种交付物具有专用生命周期；ChatGPT 偏向把产物纳入通用工作执行；Gemini 保持统一助手并按需打开 Canvas。

【建议】共同底线：

- Artifact 有稳定 ID；
- 版本与消息分支可追踪；
- `rendered ≠ saved ≠ exported ≠ published`；
- 用户编辑不被 AI 静默覆盖；
- 可运行内容采用安全沙箱；
- 分享不默认携带全部对话上下文。

## 10. 上下文与记忆

| 问题 | ChatGPT | Claude | Gemini | Kimi |
|---|---|---|---|---|
| 当前对话 | 是 | 是 | 是 | 是 |
| 项目知识 | Projects | Projects | Gem / 相关长期对象 | Projects |
| 跨会话记忆 | Memory | Memory / chat search | Past-chat personalization | Memory Space |
| 长期说明 | Global / Project instructions | Project / Customize | Instructions | Project instructions |
| 外部应用 | Apps / Plugins | Connectors / MCP | Connected Apps | Plugins |
| 临时模式 | Temporary Chat | Incognito | Temporary chat 等 | 公开资料需按功能核验 |

### 通用风险

【推断】用户不会自然理解“聊天记录、项目知识、指令、记忆、Activity、连接数据”的工程差异。

【建议】统一显示四个作用域：

1. 本轮；
2. 当前 Thread / Task；
3. Project / Gem；
4. Workspace / Account / 外部应用。

删除界面逐项说明聊天、记忆、文件、分享副本与外部原始数据的影响。

## 11. 来源与信任

| 维度 | ChatGPT | Claude | Gemini | Kimi |
|---|---|---|---|---|
| Web / Research 引用 | 搜索与 Deep Research | Research 与 Web search | Sources | Deep Research / 引用 |
| 内部上下文提示 | Memory sources 等 | 过去聊天 / 项目 / 连接器 | 个性化与应用来源 | Project / Memory / Plugin 活动 |
| 额外核验 | 来源与研究报告 | 来源与研究过程 | Double-check 与 Sources 分离 | 权威标记、过程与预览 |
| 信任强项 | 多种来源与工作流入口 | 思考伙伴 + Artifact 可检查 | 来源与事后核验有机会区分 | 过程日志 + Artifact 预览 / 回滚 |
| 风险 | 所有来源入口可能被用户视作等价 | 分享对象对附件边界不同 | Sources / Double-check / 相关链接混淆 | 过程可见可能被误当结果正确 |

【建议】区分：

- 本次实际使用来源；
- 用户提供材料；
- 项目知识；
- 事后验证；
- 相关链接；
- AI 推断；
- 已执行外部事务。

信任不是“显示更多过程”，而是“显示可检查的事实”。

## 12. 历史、分支、版本与分享

| 对象 | 要解决的问题 |
|---|---|
| Message branch | 编辑旧 Prompt / Regenerate 后如何保留旧路径 |
| Run history | 同一目标多次执行如何比较和审计 |
| Artifact version | 正式产物如何保存、差异和恢复 |
| Share snapshot | 分享的是当时快照还是持续更新 |
| Project collaboration | 共享的是单个结果还是长期上下文空间 |

【观察】四款产品都以不同形式提供历史、重新生成、分享或产物版本，但范围和生命周期不同。

【建议】不要用一个“历史”或“分享”对象覆盖上述五种关系。

## 13. 视觉系统对照

| 产品 | 【观察】主要公开视觉特征 | 【推断】表达的角色 |
|---|---|---|
| OpenAI / ChatGPT | 白 / 黑、中性字体、低对比线框、大留白、内容图像 | 通用、系统化、平台 |
| Anthropic / Claude | 暖米白、衬线与无衬线、品牌橙、编辑式 / 手绘感 | 人文、思考、协作 |
| Gemini | 明亮或沉浸背景、蓝色环境光、流体动态、多模态画面 | 感知、动态、无处不在 |
| Kimi | 低饱和黑白工作台、点阵品牌、能力卡与高密度导航 | 效率、交付、生产力 |

### 共同结论

【观察】四者并未共同采用一种所谓“AI 标准风格”。

【推断】高级感更多来自：

- 稳定的排版与间距；
- 清晰的信息层级；
- 核心输入附近的视觉安静；
- 有节制的品牌资产；
- 状态与任务角色一致；
- 长时间使用下的低干扰。

【建议】先用品牌表达角色，再用语义颜色、排版、边界和动效表达状态。不要用紫色渐变或玻璃效果冒充 AI 能力。

## 14. 响应式与无障碍

### 可确认范围

【观察】四款产品均公开支持或展示跨端能力；本轮只有 Kimi 的未登录页面完成窄视口直接观察，其余大量结论仍依赖官方资料或桌面语义结构。

【未知】无法据此断言任何一款产品已经完整满足 WCAG、真实读屏、400% 缩放或所有移动端任务。

### 通用要求

- 移动端一次只显示一个主要工作面；
- 对话、Artifact、来源、活动之间有稳定返回；
- 审批、停止、保存状态不能因窄屏消失；
- 流式内容按语义块播报；
- 视图切换后焦点可预测；
- 图标操作具名；
- 自动滚动尊重用户阅读位置；
- 动效支持减少；
- 模式和风险不只依赖颜色。

## 15. 不应做的“最佳产品排名”

不能从本研究推出：

- 哪一款整体用户体验最好；
- 哪一款转化、留存或满意度最高；
- 某个界面选择来自哪项内部用户研究；
- 当前套餐、地区或实验中所有用户看到相同页面；
- 某个商业产品模式可以无条件复制到另一个任务。

能推出的是：这些产品公开证明了多种可行的对象和交互策略，并暴露了共同的设计难题。

## 16. 按产品条件选择策略

| 产品条件 | 推荐起点 | 参考方向 |
|---|---|---|
| 只有一个高频问答任务 | 单一 Composer + 渐进披露 | Gemini |
| 即时问答与委托执行都重要 | 显式模式分流 | ChatGPT |
| 创作与编辑是核心价值 | Chat + Artifact 双工作面 | Claude |
| 用户按交付物选择工作 | 任务 / 产物入口工作台 | Kimi |
| 有外部写动作 | 动作时审批 + Tool ledger | ChatGPT / Claude 的公开权限模式 |
| 有长研究任务 | 计划预览 + 后台任务 + 来源 | 四者 Research 模式共同启示 |
| 有可运行内容 | 沙箱预览 + 版本 + 发布状态 | Claude / Kimi；源码样本补充实现 |
| 有长期个性化 | 可见记忆 + 作用域 + 删除 | 四者共同启示 |

## 17. 四产品共同最小框架

```mermaid
flowchart LR
    A["Intent 意图"] --> B["Context 上下文"]
    B --> C["Capability 能力"]
    C --> D["Plan 计划"]
    D --> E["Authority 授权"]
    E --> F["Execution 执行"]
    F --> G["Artifact 产物"]
    G --> H["Verification 核验"]
    H --> I["Version / Share / Recovery"]
```

小任务可以折叠步骤，但不能删除语义：

- 没有外部动作时，Authority 可以是自动通过的低风险策略；
- 没有正式产物时，Artifact 可以是已完成的回答；
- 没有 Web 来源时，Verification 仍包括上下文、限制和用户检查；
- 没有后台任务时，Execution 仍需要 Stop 和错误恢复。

## 18. 设计评审的十二问

1. 用户是在聊天，还是委托一项任务？
2. 这次会使用哪些上下文和作用域？
3. 当前模型、模式和工具为什么适合？
4. 系统现在是生成、搜索、调用工具还是等待审批？
5. 关闭页面后是否继续？
6. 外部世界中已经发生了什么？
7. 停止、取消、撤销和删除分别作用于什么？
8. 结果是消息、草稿、预览、产物还是已发布对象？
9. 哪些来源支持哪些主张？
10. 失败后保留什么，重试会不会重复副作用？
11. 什么进入历史、记忆、项目或分享？
12. 移动端、键盘和读屏能否完成同样的关键任务？
