# AI 应用交互状态机

> 本文属于【建议】层：它把公开产品中的可观察模式与工程约束综合为通用状态契约，不代表任何被研究产品的内部实现。

## 1. 为什么不能只有 `isLoading`

传统请求界面常把一次提交压缩成“空闲 / 加载 / 成功 / 失败”。AI 应用同时存在输入、上传、排队、流式生成、工具调用、审批、后台运行、产物保存和外部副作用，单一 `isLoading` 会造成以下错误：

- 已经生成文字，却仍未完成任务；
- 用户点击停止，但外部工具仍在执行；
- 工具成功返回，但最终事务尚未提交；
- 页面断线后，前端把仍在运行的任务误报为失败；
- 产物已经显示，但尚未持久化；
- 重试重复发送邮件、创建日程或扣款；
- 一个失败步骤把之前已完成的结果全部隐藏。

【建议】前端应分别建模“用户输入、运行、步骤、工具、审批、产物和持久化”，再由派生状态决定界面表现。

## 2. 最小完整交互链

```mermaid
flowchart LR
    A["意图 Intent"] --> B["上下文 Context"]
    B --> C["能力 Capability"]
    C --> D["计划 Plan"]
    D --> E["授权 Authority"]
    E --> F["执行 Execution"]
    F --> G["产物 Artifact"]
    G --> H["核验 Verification"]
    H --> I["版本 / 分享 / 恢复"]
```

不是每个简单请求都要显式经过所有步骤。简单问答可以把“能力、计划、授权”折叠，但任何被折叠的步骤都不能因此获得额外权限。

## 3. 分层状态模型

| 层 | 核心对象 | 要回答的问题 | 不能由其他层代替 |
|---|---|---|---|
| 输入层 | Draft / Attachment | 用户准备提交什么？ | 运行状态 |
| 上下文层 | Context Manifest | AI 本轮可以看见什么？ | 附件图标 |
| 回合层 | Turn | 哪次用户提交触发了这些活动？ | 单条消息 |
| 任务层 | Task / Run | 工作是否被接受、运行或结束？ | 流式文字 |
| 步骤层 | Step | 当前可核验阶段是什么？ | 拟人化思考文案 |
| 工具层 | Tool Call | 调用了什么能力，结果如何？ | 最终回复 |
| 授权层 | Approval | 哪个动作在等待谁确认？ | 通用弹窗 |
| 产物层 | Artifact / Version | 哪个结果可继续编辑和交付？ | 消息 Markdown |
| 持久化层 | Sync / Save | 当前内容是否已经安全保存？ | “已完成”动画 |
| 计划层 | Schedule / Monitor | 将来何时再次运行？ | 当前 Run |

## 4. 输入与上下文状态

### 4.1 草稿状态

```text
empty → composing → validating → ready → submitting → submitted
                     └────────→ invalid
submitting ────────────────→ submit_failed → ready
```

关键规则：

- `Enter` 只在 `ready` 时提交；输入法组合态不得误提交；
- 提交后保留本地草稿，直到服务端确认创建 Turn；
- 多窗口编辑需要检测版本冲突，不能静默覆盖；
- 切换项目或模式时，明确提示草稿和附件是否随之移动；
- 失败后恢复原输入、附件和配置。

### 4.2 附件状态

```text
selected → validating → uploading → processing → ready
              │             │            │
              └─────────────┴────────────┴──→ failed
ready → removing → removed
```

附件卡至少显示：

- 名称、类型和大小；
- 上传与处理是两个不同阶段；
- 是否已可供模型使用；
- 失败原因与重试；
- 删除会从“本轮上下文”还是“项目知识”移除。

【建议】在全部必需附件达到 `ready` 前，不应把提交按钮伪装成可执行状态。若允许“边上传边提交”，需要明确说明任务会在上传完成后开始。

### 4.3 上下文清单状态

上下文不是布尔值。每个 `ContextItem` 应记录：

```ts
type ContextItemState =
  | "referenced"
  | "resolving"
  | "available"
  | "unavailable"
  | "permission_required"
  | "excluded"
  | "used";
```

用户在提交前看到“计划使用的上下文”，执行后看到“实际使用的上下文”。两者不同属于正常情况，但差异必须可检查。

## 5. Turn、Task 与 Run

### 5.1 对象关系

```text
Turn（一次用户提交）
└── Task（需要完成的目标，可选）
    ├── Run 1（首次执行）
    ├── Run 2（重试）
    └── Run 3（从检查点恢复）
```

- 简单问答可以只有 Turn 和 Run；
- 一个 Turn 可以创建多个 Task，但界面要给每个任务独立状态；
- 重试创建新 Run，不覆盖旧 Run；
- 分支创建新的上下文路径，不修改原历史；
- Task 完成与否取决于完成标准，不取决于是否输出了文字。

### 5.2 Run 状态

```mermaid
stateDiagram-v2
    [*] --> created
    created --> queued: 服务端已接受
    queued --> running: 获得执行资源
    running --> awaiting_input: 需要补充信息
    running --> awaiting_approval: 需要动作授权
    awaiting_input --> running: 用户补充
    awaiting_approval --> running: 用户允许
    awaiting_approval --> partial: 用户拒绝且保留已有结果
    running --> finalizing: 主步骤完成
    finalizing --> succeeded: 结果与持久化确认
    running --> cancel_requested: 用户请求取消
    queued --> cancel_requested: 用户请求取消
    cancel_requested --> cancelled: 执行端确认停止
    cancel_requested --> partial: 已产生不可回滚结果
    running --> partial: 部分步骤失败
    running --> failed: 无可用结果
    finalizing --> failed: 最终保存或校验失败
    queued --> expired: 超过有效期
    succeeded --> [*]
    partial --> [*]
    failed --> [*]
    cancelled --> [*]
    expired --> [*]
```

### 5.3 每个状态的界面契约

| Run 状态 | 用户可见信息 | 主操作 | 禁止误导 |
|---|---|---|---|
| `created` | 正在提交 | 防重复提交 | 不显示“已开始” |
| `queued` | 已接受、正在排队、可离开与否 | 取消、转后台 | 不用无限旋转图标代替队列 |
| `running` | 当前阶段、已完成事实、耗时 | 停止、查看活动 | 不显示虚构思维链 |
| `awaiting_input` | 缺少什么、为何需要 | 补充、跳过、取消 | 不让任务看起来仍在运行 |
| `awaiting_approval` | 动作、目标、范围、风险 | 允许、拒绝、编辑 | 不在动作完成后补确认 |
| `finalizing` | 正在校验、保存或导出 | 等待、必要时取消 | 不提前显示完成 |
| `succeeded` | 结果、完成标准、来源 | 检查、继续、导出 | 不把“有输出”当作完成 |
| `partial` | 已完成与未完成的明确边界 | 恢复、重试失败部分 | 不丢弃成功部分 |
| `failed` | 失败阶段、保留内容、重试影响 | 安全重试、修改输入 | 不只显示“出错了” |
| `cancel_requested` | 停止请求已发送、仍可能有进行中动作 | 查看活动 | 不立即显示“已停止” |
| `cancelled` | 停止范围、已完成动作 | 从检查点继续 | 不暗示已撤销 |
| `expired` | 过期原因、上下文是否仍可用 | 新建 Run | 不静默消失 |

## 6. 流式输出状态

流式回答至少区分：

```text
waiting_first_event
→ receiving_content
→ receiving_tool_activity
→ content_complete
→ verifying_and_persisting
→ committed
```

设计要求：

- 收到第一个 token 只是 `receiving_content`，不是完成；
- 结构化内容用稳定块逐步提交，避免整页跳动；
- 用户主动滚动后停止强制自动滚到底部，并提供“回到最新”；
- 工具活动和回答文字可以交错，但必须属于同一 Run；
- 断线后按事件序号恢复，不把重复片段追加两次；
- Markdown、代码和引用在流式阶段使用容错解析；
- 完成标志以服务端终止事件为准，而不是连接关闭；
- 停止后保留已生成内容并标记为“未完整”。

## 7. Step 与 Tool Call

### 7.1 Step 状态

```text
pending → active → completed
              ├→ blocked
              ├→ failed
              ├→ skipped
              └→ cancelled
```

Step 文案描述可核验事实，例如：

- “正在读取 4 个指定网页”；
- “已从日历中找到 7 个候选时间”；
- “等待你确认发送给 3 位收件人”。

避免：

- “正在进行深层思考”；
- “我突然意识到……”；
- 无法与真实事件绑定的循环进度文案。

### 7.2 Tool Call 状态

```text
proposed → permission_check → ready → executing
executing → returned → validated → committed
executing → failed
permission_check → denied
executing → cancellation_requested → cancelled | returned
```

`returned` 与 `committed` 必须分开：

- 搜索结果返回通常是只读结果；
- 生成一个邮件草稿可以返回草稿，但尚未发送；
- 支付 API 返回预授权并不等于付款结算；
- 文件 API 返回上传地址不等于文件保存完成。

### 7.3 工具活动账本

每个 Tool Call 应可展开查看：

- 工具名称与提供方；
- 调用目的；
- 读取范围；
- 写入或外部影响；
- 发起时间、结束时间和状态；
- 返回摘要；
- 错误与重试；
- 关联的 Approval；
- 关联产物或外部对象；
- 可用于审计的操作标识。

默认视图可以简洁，但这些信息不能只存在于调试日志。

## 8. 审批状态机

```mermaid
stateDiagram-v2
    [*] --> proposed
    proposed --> pending
    pending --> editing: 用户修改参数
    editing --> pending: 返回确认
    pending --> approved: 允许本次
    pending --> denied: 拒绝
    pending --> expired: 超时或上下文变化
    approved --> executing
    executing --> committed
    executing --> failed
    approved --> revoked: 执行前撤回
```

审批卡不是通用的“允许 / 取消”弹窗。它至少包含：

1. 谁将执行；
2. 执行什么动作；
3. 作用于哪些具体对象；
4. 将发送或写入什么内容；
5. 是否公开、付费、不可逆或重复发生；
6. 当前使用的账户；
7. 允许本次、编辑、拒绝；
8. 执行后如何确认和恢复。

若目标、内容、账户或范围在批准后变化，原审批失效，必须重新确认。

## 9. 停止、取消、撤销与删除

这四个词不能互换。

| 操作 | 作用对象 | 语义 |
|---|---|---|
| 停止生成 | 当前模型输出 | 不再继续生成 token，保留已有内容 |
| 取消 Run | 本次执行 | 请求停止尚未完成的步骤，不自动逆转已完成动作 |
| 取消 Task | 目标级工作 | 不再继续后续 Run，保留历史和产物 |
| 暂停计划 | Schedule | 未来不再触发，当前 Run 需单独处理 |
| 撤销动作 | 已提交外部动作 | 执行一个补偿动作，只有支持时才提供 |
| 删除对象 | 对话、任务、产物或外部对象 | 移除指定对象，并说明保留与恢复政策 |

【建议】按钮直接写出范围，如“停止生成”“取消研究任务”“暂停每周监测”，不要只写“停止”。

## 10. 后台任务与重新进入

### 10.1 前台转后台

满足任一条件时应考虑后台化：

- 预计超过用户可接受的停留时长；
- 涉及多个独立步骤或外部等待；
- 用户可在任务进行时完成其他工作；
- 浏览器关闭后仍应继续；
- 任务需要等待审批或定时触发。

转后台时说明：

- 任务已被哪个服务接受；
- 关闭页面后是否继续；
- 完成或阻塞时如何通知；
- 在哪里重新找到；
- 当前可取消范围。

### 10.2 任务中心状态

```text
active
├── running
├── waiting_for_you
├── scheduled
└── paused

history
├── completed
├── partial
├── failed
├── cancelled
└── expired
```

排序优先级建议：

1. 等待用户处理；
2. 正在运行；
3. 即将触发；
4. 最近失败或部分完成；
5. 最近完成。

### 10.3 重新进入摘要

用户返回时首先看到：

- 离开期间完成了什么；
- 是否发生外部动作；
- 哪些决策仍待处理；
- 当前结果或产物；
- 是否存在失败、版本冲突或来源变化；
- 建议的下一步。

## 11. 定时与持续任务

Schedule 与每次 Run 分离：

```text
Schedule
├── trigger（时间或事件）
├── scope（项目、来源、账户）
├── instruction
├── allowed actions
├── notification policy
├── next occurrence
└── Run history
```

计划状态：

```text
draft → enabled → triggered → enabled
enabled → paused → enabled
enabled | paused → disabled
triggered → awaiting_approval | running | skipped | failed
```

编辑计划时需要说明：

- 修改是否影响已在运行的 Run；
- 时区与夏令时；
- 错过触发后的处理方式；
- 凭据失效时的行为；
- 自动动作是否每次仍需审批；
- 连续失败后的暂停策略。

## 12. 产物状态机

```mermaid
stateDiagram-v2
    [*] --> generating
    generating --> draft
    generating --> generation_failed
    draft --> editing
    editing --> saving
    saving --> saved
    saving --> save_failed
    saved --> editing
    saved --> exporting
    exporting --> exported
    exporting --> export_failed
    saved --> sharing
    sharing --> shared
    shared --> access_changed
    saved --> conflict
    conflict --> editing
    saved --> archived
```

关键规则：

- `generating`、`rendered`、`saved`、`exported` 是不同事实；
- 每个持久版本记录来源 Run、父版本和保存时间；
- AI 改写与用户直接编辑必须能区分；
- 版本冲突不得使用“最后写入者获胜”静默覆盖；
- 关闭产物面板不会删除产物；
- 分享链接必须显示访问范围和所包含的数据；
- 导出失败不应改变已保存版本。

## 13. 错误与部分完成

错误界面使用“发生了什么—保留了什么—下一步会怎样”的结构。

示例：

> 研究完成了 4/6 个来源。两个需要登录的页面未能访问。已生成的笔记和引用已保存。你可以连接账户后只重试失败来源，也可以基于现有证据生成报告。

### 重试类型

| 重试 | 适用场景 | 要求 |
|---|---|---|
| 传输重试 | 网络断线、超时 | 使用幂等键，不重复外部动作 |
| 步骤重试 | 单个工具或来源失败 | 保留成功步骤 |
| Run 重试 | 策略或模型失败 | 创建新 Run，可比较 |
| 从检查点恢复 | 长任务中断 | 明确恢复点和上下文版本 |
| 修改后重试 | 参数、权限或输入错误 | 展示改动差异 |

## 14. 前端事件合同

推荐以前端可重放的事件驱动状态为基础：

```ts
type RunEvent =
  | { type: "run.accepted"; runId: string; seq: number }
  | { type: "run.started"; runId: string; seq: number; at: string }
  | { type: "step.started"; stepId: string; label: string; seq: number }
  | { type: "content.delta"; blockId: string; delta: string; seq: number }
  | { type: "tool.proposed"; toolCallId: string; seq: number }
  | { type: "approval.required"; approvalId: string; seq: number }
  | { type: "artifact.versioned"; artifactId: string; versionId: string; seq: number }
  | { type: "run.partial"; completed: string[]; pending: string[]; seq: number }
  | { type: "run.completed"; seq: number; at: string }
  | { type: "run.failed"; code: string; recoverable: boolean; seq: number };
```

合同约束：

- 事件有稳定 ID、Run ID、单调序号和时间；
- 重连按游标恢复；
- 同一事件重复到达不会重复应用；
- 服务端是外部事实与最终状态的来源；
- 前端可以派生展示状态，但不能发明完成状态；
- 未知事件版本应安全降级并记录遥测；
- 敏感输入不进入普通分析日志。

## 15. 状态测试清单

每个 AI 流程至少验证：

- 首 token 前等待；
- 流式中断和恢复；
- 用户滚动后继续流式；
- 附件一部分成功、一部分失败；
- 工具只读成功；
- 工具返回但事务提交失败；
- 审批前参数变化；
- 审批过期或被拒绝；
- 用户停止时已有外部动作；
- 后台任务在页面关闭后完成；
- 两个标签页同时编辑；
- 产物生成成功但保存失败；
- 只重试失败步骤；
- 移动端键盘打开时仍能审批和停止；
- 屏幕阅读器能获知关键状态变化；
- 减少动态效果时仍能理解进度；
- 断网、重新登录、权限过期和配额耗尽。

## 16. 验收判定

只有当以下条件都满足，状态设计才算完整：

1. 所有可见状态都有真实后端事实；
2. 所有终止状态都有下一步；
3. 所有副作用都有提交确认；
4. 所有重试都定义幂等或重复风险；
5. 所有后台任务都能重新找到；
6. 所有部分完成都保留成功结果；
7. 所有“停止”都说明边界；
8. 所有产物都区分显示、保存和分享；
9. 所有审批都绑定具体参数与身份；
10. 核心状态不依赖颜色、动画或悬停才能理解。
