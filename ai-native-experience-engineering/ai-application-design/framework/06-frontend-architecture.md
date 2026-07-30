# AI 应用前端架构

> 本文是【建议】架构。实现证据来自 [8 个代表性公开源码样本](../research-notes/open-source.md)，但下面的模型不是复制任何单一项目，也不构成技术栈或许可证建议。

## 1. 架构目标

AI 前端需要在概率性、流式、长时间和有副作用的系统上建立确定的交互边界。架构必须支持：

- 文本、多模态、工具和产物的类型化流；
- 同一个任务在刷新、断线、跨设备后恢复；
- 消息历史与执行历史分离；
- 工具审批、拒绝、过期与全局待办；
- 停止前端消费和停止服务端 Run 的不同语义；
- 产物的流式预览、保存、版本、冲突和安全运行；
- 分支、重试、部分完成与检查点；
- 上下文、来源、记忆和权限可追踪；
- 动态界面的键盘与屏幕阅读器可用性；
- 隐私、安全、遥测和审计边界。

## 2. 六层架构

```mermaid
flowchart TB
    A["产品表面 Product Surfaces"] --> B["交互原语 Interaction Primitives"]
    B --> C["运行时 Runtime"]
    C --> D["协议 Protocol"]
    D --> E["领域模型 Domain"]
    A --> F["信任与质量 Trust & Quality"]
    B --> F
    C --> F
    D --> F
    E --> F
```

| 层 | 职责 | 示例 |
|---|---|---|
| Domain | 定义稳定业务对象与不变量 | Thread、Run、ToolCall、Approval、Artifact |
| Protocol | 传输类型化事件并恢复 | SSE / WebSocket、游标、序号、幂等 |
| Runtime | 把模型 / Provider 差异映射为统一动作 | send、stop、approve、resume、patch |
| Primitives | 无品牌的状态与行为契约 | Composer、Message、Tool、Approval |
| Product Surfaces | 按任务组合完整工作面 | Chat、Research、Artifact、Task Center |
| Trust & Quality | 横切安全、来源、无障碍、遥测 | Context Receipt、审计、沙箱、live region |

依赖方向保持向内：视觉组件可以依赖领域语义，领域模型不依赖某个 React 组件或模型 SDK。

## 3. 领域对象

### 3.1 标识与通用字段

```ts
type Id<T extends string> = string & { readonly __brand: T };
type ISODateTime = string;

type EntityMeta = {
  createdAt: ISODateTime;
  updatedAt: ISODateTime;
  version: number;
};
```

使用稳定 ID 关联对象，不使用数组下标、DOM 顺序或显示名称作为身份。

### 3.2 Workspace 与 Project

```ts
type Workspace = EntityMeta & {
  id: Id<"Workspace">;
  name: string;
  memberRole: "owner" | "admin" | "member" | "viewer";
  policySetId: Id<"PolicySet">;
};

type Project = EntityMeta & {
  id: Id<"Project">;
  workspaceId: Id<"Workspace">;
  name: string;
  instructionRef?: Id<"Instruction">;
  knowledgeScopeId?: Id<"KnowledgeScope">;
  memoryMode: "isolated" | "workspace" | "disabled";
  sharing: SharingPolicy;
};
```

Project 是上下文和权限作用域，不只是显示文件夹。

### 3.3 Thread、MessageNode 与 Branch

```ts
type Thread = EntityMeta & {
  id: Id<"Thread">;
  projectId?: Id<"Project">;
  title: string;
  mode: "ask" | "research" | "create" | "act" | "monitor";
  currentLeafId?: Id<"Message">;
  persistence: "standard" | "temporary" | "incognito";
};

type MessageNode = EntityMeta & {
  id: Id<"Message">;
  threadId: Id<"Thread">;
  parentId?: Id<"Message">;
  childIds: Id<"Message">[];
  role: "user" | "assistant" | "system-event";
  blocks: MessageBlock[];
  sourceTurnId?: Id<"Turn">;
  sourceRunId?: Id<"Run">;
};
```

消息使用树或不可变事件史：

- 编辑旧消息创建兄弟节点；
- 重试创建新的 Assistant 分支；
- 当前路径由 `currentLeafId` 决定；
- 删除是显式操作，不是 Retry 的副作用；
- 分支导航显示 `1 / n`、来源节点与返回入口。

### 3.4 Turn、Task 与 Run

```ts
type Turn = EntityMeta & {
  id: Id<"Turn">;
  threadId: Id<"Thread">;
  userMessageId: Id<"Message">;
  requestedOutcome: string;
  contextSnapshotId: Id<"ContextManifest">;
  executionPolicyId: Id<"ExecutionPolicy">;
};

type TaskStatus =
  | "open"
  | "active"
  | "waiting_for_user"
  | "completed"
  | "partial"
  | "failed"
  | "cancelled"
  | "expired";

type Task = EntityMeta & {
  id: Id<"Task">;
  turnId: Id<"Turn">;
  projectId?: Id<"Project">;
  goal: string;
  completionCriteria: CompletionCriterion[];
  status: TaskStatus;
  runIds: Id<"Run">[];
  scheduleId?: Id<"Schedule">;
};

type RunStatus =
  | "created"
  | "queued"
  | "running"
  | "awaiting_input"
  | "awaiting_approval"
  | "finalizing"
  | "cancel_requested"
  | "succeeded"
  | "partial"
  | "failed"
  | "cancelled"
  | "expired";

type Run = EntityMeta & {
  id: Id<"Run">;
  taskId?: Id<"Task">;
  turnId: Id<"Turn">;
  attempt: number;
  parentRunId?: Id<"Run">;
  resumedFromCheckpointId?: Id<"Checkpoint">;
  status: RunStatus;
  contextSnapshotId: Id<"ContextManifest">;
  executionPolicyId: Id<"ExecutionPolicy">;
  lastEventSeq: number;
  terminalSummary?: RunTerminalSummary;
};
```

不变量：

- 一个 Turn 可以有多个 Run；
- Retry 产生新 Run；
- Run 终态不由消息是否有文字推导；
- Task 依据完成标准聚合 Run；
- `partial` 是一等终态；
- 外部动作通过 ToolCall 和 Transaction 记录。

### 3.5 Step、ToolCall 与 Transaction

```ts
type StepStatus =
  | "pending"
  | "active"
  | "blocked"
  | "completed"
  | "failed"
  | "skipped"
  | "cancelled";

type Step = EntityMeta & {
  id: Id<"Step">;
  runId: Id<"Run">;
  label: string;
  status: StepStatus;
  progress?: { completed: number; total?: number; unit: string };
  publicDetail?: string;
};

type ToolCallStatus =
  | "proposed"
  | "permission_check"
  | "approval_required"
  | "ready"
  | "executing"
  | "returned"
  | "validating"
  | "committed"
  | "denied"
  | "failed"
  | "cancellation_requested"
  | "cancelled";

type ToolCall = EntityMeta & {
  id: Id<"ToolCall">;
  runId: Id<"Run">;
  stepId?: Id<"Step">;
  toolId: Id<"Tool">;
  provider: string;
  operation: "read" | "create" | "update" | "send" | "publish" | "delete";
  target: StructuredTarget;
  publicInput: unknown;
  sensitiveInputRef?: Id<"SecretEnvelope">;
  status: ToolCallStatus;
  approvalId?: Id<"Approval">;
  transactionId?: Id<"Transaction">;
};

type Transaction = EntityMeta & {
  id: Id<"Transaction">;
  toolCallId: Id<"ToolCall">;
  providerTransactionId?: string;
  status: "pending" | "committed" | "partial" | "failed" | "unknown";
  affectedObjects: AffectedObject[];
  compensation?: CompensationAction;
};
```

`ToolCall.returned` 只代表工具返回；只有 `Transaction.committed` 才能把外部动作显示为“已发送 / 已创建 / 已发布”。

### 3.6 Approval 与权限策略

```ts
type ApprovalDecision =
  | "allow_once"
  | "allow_for_scope"
  | "deny"
  | "edit"
  | "expired"
  | "revoked";

type Approval = EntityMeta & {
  id: Id<"Approval">;
  runId: Id<"Run">;
  toolCallId: Id<"ToolCall">;
  subject: ActorRef;
  account: AccountRef;
  action: string;
  target: StructuredTarget;
  publicParameters: unknown;
  risk: RiskAssessment;
  scope: PermissionScope;
  status: "proposed" | "pending" | "decided" | "executing" | "resolved";
  decision?: ApprovalDecision;
  parameterDigest: string;
  expiresAt?: ISODateTime;
};
```

`parameterDigest` 绑定审批时看到的关键参数。执行前摘要不同则审批失效。

### 3.7 Context、Memory 与 Citation

```ts
type ContextKind =
  | "file"
  | "url"
  | "selected_text"
  | "thread"
  | "project_knowledge"
  | "memory"
  | "connected_object"
  | "tool_result";

type ContextRef = EntityMeta & {
  id: Id<"ContextRef">;
  kind: ContextKind;
  title: string;
  origin: "explicit" | "inherited" | "remembered" | "retrieved";
  scope: "turn" | "thread" | "project" | "workspace" | "account";
  status:
    | "referenced"
    | "resolving"
    | "available"
    | "permission_required"
    | "unavailable"
    | "excluded"
    | "used";
  provenance: Provenance;
  sensitivity?: "public" | "internal" | "confidential" | "restricted";
};

type ContextManifest = EntityMeta & {
  id: Id<"ContextManifest">;
  planned: Id<"ContextRef">[];
  actuallyUsed: Id<"ContextRef">[];
  excluded: { refId: Id<"ContextRef">; reason: string }[];
  limitations: string[];
  snapshotHash: string;
};

type Citation = EntityMeta & {
  id: Id<"Citation">;
  runId: Id<"Run">;
  claimId: Id<"Claim">;
  contextRefId: Id<"ContextRef">;
  locator?: SourceLocator;
  relationship: "supports" | "contradicts" | "background" | "posthoc_check";
  retrievedAt: ISODateTime;
};

type Memory = EntityMeta & {
  id: Id<"Memory">;
  content: string;
  source: "user_explicit" | "system_inferred" | "imported";
  scope: "project" | "workspace" | "account";
  status: "active" | "paused" | "deleted";
  lastUsedAt?: ISODateTime;
};
```

相似度分数属于检索信号，不属于 Citation 的真实性或结论可信度。

### 3.8 Artifact 与 Version

```ts
type ArtifactKind =
  | "document"
  | "code"
  | "sheet"
  | "slides"
  | "image"
  | "website"
  | "diagram"
  | "dataset";

type Artifact = EntityMeta & {
  id: Id<"Artifact">;
  projectId?: Id<"Project">;
  sourceRunId: Id<"Run">;
  kind: ArtifactKind;
  title: string;
  currentVersionId?: Id<"ArtifactVersion">;
  status:
    | "generating"
    | "ready"
    | "dirty"
    | "saving"
    | "conflict"
    | "error"
    | "archived";
  sharing: SharingPolicy;
};

type ArtifactVersion = EntityMeta & {
  id: Id<"ArtifactVersion">;
  artifactId: Id<"Artifact">;
  parentVersionId?: Id<"ArtifactVersion">;
  sourceRunId?: Id<"Run">;
  author: ActorRef;
  contentRef: Id<"Blob">;
  contentHash: string;
  changeSummary?: string;
  saveStatus: "pending" | "saved" | "failed";
};
```

前端至少区分：

- 生成流中的临时缓冲；
- 用户可见但未保存的内容；
- 已保存版本；
- 已导出副本；
- 已发布或共享对象。

## 4. 类型化消息块

不要把一条 AI 回复存为单个 HTML 字符串。

```ts
type MessageBlock =
  | { type: "text"; id: string; markdown: string; status: BlockStatus }
  | { type: "reasoning_summary"; id: string; text: string; status: BlockStatus }
  | { type: "citation_group"; id: string; citationIds: Id<"Citation">[] }
  | { type: "tool_call"; id: string; toolCallId: Id<"ToolCall"> }
  | { type: "approval"; id: string; approvalId: Id<"Approval"> }
  | { type: "artifact_ref"; id: string; artifactId: Id<"Artifact"> }
  | { type: "file_ref"; id: string; contextRefId: Id<"ContextRef"> }
  | { type: "error"; id: string; error: PublicError }
  | { type: "status"; id: string; status: PublicRunStatus };

type BlockStatus = "streaming" | "stable" | "incomplete" | "error";
```

优点：

- 流式增量只更新相关块；
- Tool 和 Approval 由真实对象驱动；
- Artifact 只在消息中保留引用；
- 错误可落在具体块；
- 读屏播报可以按稳定语义块节流；
- 渲染策略按内容风险隔离。

## 5. 事件协议

### 5.1 Event Envelope

```ts
type EventEnvelope<TType extends string, TPayload> = {
  eventId: string;
  schemaVersion: 1;
  type: TType;
  workspaceId: Id<"Workspace">;
  threadId: Id<"Thread">;
  runId: Id<"Run">;
  seq: number;
  occurredAt: ISODateTime;
  payload: TPayload;
};
```

### 5.2 事件族

```ts
type RunEvent =
  | EventEnvelope<"run.accepted", { status: "queued" }>
  | EventEnvelope<"run.started", { modelReceipt: ModelReceipt }>
  | EventEnvelope<"step.started", { step: Step }>
  | EventEnvelope<"message.block.created", { messageId: string; block: MessageBlock }>
  | EventEnvelope<"message.text.delta", { blockId: string; delta: string }>
  | EventEnvelope<"tool.call.proposed", { toolCall: ToolCall }>
  | EventEnvelope<"approval.required", { approval: Approval }>
  | EventEnvelope<"approval.resolved", { approvalId: string; decision: ApprovalDecision }>
  | EventEnvelope<"tool.call.committed", { toolCallId: string; transaction: Transaction }>
  | EventEnvelope<"artifact.patch", ArtifactPatch>
  | EventEnvelope<"artifact.version.saved", { artifactId: string; versionId: string }>
  | EventEnvelope<"run.waiting", { reason: "input" | "approval" | "resource" }>
  | EventEnvelope<"run.partial", RunTerminalSummary>
  | EventEnvelope<"run.completed", RunTerminalSummary>
  | EventEnvelope<"run.failed", PublicError>
  | EventEnvelope<"run.cancelled", { stoppedAtSeq: number }>;
```

### 5.3 协议不变量

- `seq` 在 Run 内单调递增；
- `eventId` 全局唯一，重复到达只应用一次；
- 服务端保存可恢复的事件游标或等价快照；
- 终止事件前冲刷已接受的内容 delta；
- 客户端未知事件可忽略显示，但不得误判终态；
- 事件 schema 显式版本化；
- 断线恢复携带 `runId + lastSeq`；
- stop 携带 `runId + clientSeenSeq`，服务端幂等；
- 敏感参数使用引用或脱敏表示；
- 权限过滤在服务端完成，不能只隐藏前端字段。

## 6. Transport、Run 与视图状态分离

```ts
type TransportState =
  | "idle"
  | "connecting"
  | "open"
  | "reconnecting"
  | "detached"
  | "closed"
  | "error";
```

组合示例：

| Transport | Run | 正确解释 |
|---|---|---|
| `error` | `running` | 连接中断，任务可能仍在后台运行 |
| `detached` | `running` | 用户离开，任务继续 |
| `open` | `awaiting_approval` | 连接正常，但等待用户 |
| `closed` | `succeeded` | 已完成，连接正常结束 |
| `closed` | 未知 | 必须查询状态，不能直接显示失败 |

`AbortController.abort()` 只改变 Transport，不自动改变 Run。

## 7. Runtime 接口

```ts
interface AIRuntime {
  submit(input: SubmitTurnInput): Promise<{ turnId: string; runId: string }>;
  attach(runId: string, afterSeq?: number): AsyncIterable<RunEvent>;
  detach(runId: string): void;
  stopRun(runId: string, clientSeenSeq: number): Promise<StopReceipt>;
  resumeRun(runId: string, checkpointId?: string): Promise<{ runId: string }>;
  approve(approvalId: string, decision: ApprovalDecisionInput): Promise<ApprovalReceipt>;
  retry(input: RetryInput): Promise<{ runId: string }>;
  fork(input: ForkInput): Promise<{ threadId: string; messageId: string }>;
  saveArtifact(input: SaveArtifactInput): Promise<ArtifactVersion>;
}
```

Provider 适配层负责：

- 把各模型的 token / part / tool 事件映射为统一事件；
- 把模型终止原因映射为公共状态；
- 记录实际模型、能力、用量和降级；
- 隔离 Provider 特有字段；
- 处理不可恢复的能力差异；
- 不向 UI 暴露原始私密推理链。

## 8. 状态管理

### 8.1 规范化 Store

```ts
type DomainStore = {
  threads: Record<string, Thread>;
  messages: Record<string, MessageNode>;
  runs: Record<string, Run>;
  steps: Record<string, Step>;
  toolCalls: Record<string, ToolCall>;
  approvals: Record<string, Approval>;
  artifacts: Record<string, Artifact>;
  artifactVersions: Record<string, ArtifactVersion>;
  contextRefs: Record<string, ContextRef>;
};
```

不要把整个对话存为一个深层嵌套、反复替换的对象。规范化结构让：

- Run 瞬时状态不被会话列表快照覆盖；
- ToolCall 更新不重渲染全文；
- 多标签页可以按实体合并；
- 事件重放和调试更可靠；
- 权限过滤粒度更清晰。

### 8.2 状态归属

| 状态 | 权威来源 |
|---|---|
| 输入草稿、当前选区、面板开关 | 客户端 |
| 上传传输进度 | 上传客户端 / 服务 |
| 文件处理与索引 | 服务端 |
| Run 与 ToolCall | 服务端 |
| Approval 决策 | 服务端 |
| 外部事务 | 目标系统 / 服务端 |
| Artifact 本地脏状态 | 客户端 |
| Artifact 已保存版本 | 服务端 |
| 当前阅读位置 | 客户端 |

### 8.3 派生而非复制

按钮状态使用 selector 推导：

```ts
const canStop = run.status === "running" || run.status === "queued";
const needsAttention = run.status === "awaiting_input"
  || run.status === "awaiting_approval";
const canRetry = ["failed", "partial", "cancelled", "expired"].includes(run.status);
```

不要让多个组件分别写 `isLoading`、`canStop`、`showSpinner`，否则很快互相矛盾。

## 9. 提交与幂等

一次提交包含：

```ts
type SubmitTurnInput = {
  clientRequestId: string;
  threadId: string;
  parentMessageId?: string;
  draftVersion: number;
  content: UserContent[];
  contextManifestId: string;
  executionPolicyId: string;
};
```

规则：

- `clientRequestId` 在重传中保持不变；
- 服务端对同一 ID 返回同一 Turn / Run；
- 前端在确认前保留草稿；
- 连点发送不创建重复任务；
- 上传未准备好时提交策略明确；
- 请求失败先查询 `clientRequestId` 状态，再决定重试；
- 外部 ToolCall 拥有独立幂等键。

## 10. Stop、Detach 与恢复

### 10.1 Stop 协议

```text
用户点击停止
→ UI 冻结已见游标并显示 stopping
→ POST /runs/{runId}/stop（幂等）
→ 服务端请求 Provider / Tool 停止
→ 已接受的事件冲刷并记录边界
→ 返回 cancelled 或 partial
→ UI 显示已完成动作与未完整内容
```

### 10.2 离开页面

- 关闭订阅或降级为后台订阅；
- Run 继续；
- 会话列表和任务中心显示运行状态；
- 返回时从最后事件游标 reattach；
- 不在组件卸载时自动调用 stop。

### 10.3 多实例

不能依赖内存中的单个 AbortController：

- Run ID 定位实际执行；
- 停止标记存于共享存储或任务系统；
- Worker / Pod 观察停止；
- 事件日志定义最终文本边界；
- 外部工具尽可能使用可取消或幂等协议；
- 无法取消的动作明确显示 `cancel_requested` 与最终结果。

## 11. 审批架构

审批是一条可恢复业务流程：

```text
Policy Engine
├── allowed automatically
├── blocked
└── approval required
    ├── in-thread card
    ├── task center
    └── global approval inbox
```

### 前端契约

- 卡片只渲染服务端签发的 Approval；
- 决策提交后进入 `submitting`，禁止重复操作；
- 决策回执包含参数摘要；
- 过期、权限变化和其他设备已处理有独立状态；
- 全局队列一次只有一个键盘默认目标；
- 批量操作只合并同风险、同作用域项；
- View-only 用户能看见原因但不能审批；
- “总是允许”写入独立 Policy，并提供管理和撤销入口。

## 12. Artifact 架构

### 12.1 数据通道

优先使用结构化事件：

```ts
type ArtifactPatch = {
  artifactId: Id<"Artifact">;
  baseVersionId?: Id<"ArtifactVersion">;
  operation:
    | { kind: "append"; blockId: string; content: string }
    | { kind: "replace"; blockId: string; content: string }
    | { kind: "json_patch"; patch: unknown[] }
    | { kind: "binary_ref"; blobId: Id<"Blob"> };
};
```

从模型文字解析自定义标签可以兼容旧系统，但必须处理：

- 半包；
- 未闭合标签；
- 重复 ID；
- 越界替换；
- 版本基线变化；
- 恶意或异常嵌套；
- 流中重启。

### 12.2 编辑冲突

- AI patch 绑定 `baseVersionId`；
- 用户本地编辑产生 dirty buffer；
- 基线变化时暂停自动应用；
- 提供差异、接受、拒绝、合并或另存；
- 不静默覆盖用户修改；
- 保存成功后由服务端返回新版本。

### 12.3 安全预览

HTML、SVG、React、Mermaid 和代码均视为不可信：

- 独立 origin 或 sandbox iframe；
- 最小 `sandbox` capability；
- 严格 CSP；
- 禁止默认访问宿主 cookie、storage 和凭据；
- 拦截外部导航；
- 网络请求使用 allowlist / 代理；
- 下载经过类型和文件名校验；
- 执行日志与错误可检查；
- 发布进入独立权限流程。

## 13. Context 与 RAG

### 13.1 摄取状态

```text
selected → uploaded → processing → indexed → available
                        ├→ failed
                        └→ stale
available → excluded
```

“上传成功”不等于“可检索”。在发送前校验：

- 文件是否可用；
- 模型是否支持；
- 是否超出大小 / 数量 / 上下文限制；
- 用户是否有读取权限；
- 索引是否过期；
- 本轮是否实际选择。

### 13.2 来源数据

每个检索片段记录：

- 原始对象 ID；
- 文档版本；
- 页码、段落、时间码或单元格；
- 检索时间；
- 匹配信号；
- 访问权限；
- 被哪些 Claim 使用。

在结果中只把“实际支持主张”的关系显示为 Citation。

## 14. Model 与 Capability Schema

```ts
type ModelCapabilities = {
  input: {
    text: boolean;
    image: boolean;
    audio: boolean;
    fileTypes: string[];
    contextWindow?: number;
  };
  output: {
    text: boolean;
    image: boolean;
    audio: boolean;
    artifacts: ArtifactKind[];
  };
  tools: {
    functionCalling: boolean;
    parallelCalls: boolean;
    structuredOutput: boolean;
  };
  execution: {
    reasoningLevels: string[];
    resumable: boolean;
    background: boolean;
  };
  policy: {
    available: boolean;
    lockedReason?: string;
    dataBoundary?: string;
  };
};
```

选择器规则：

- 能力驱动可选性；
- 不可选项可见并解释；
- 发送时服务端再次校验；
- 自动路由显示最终实际模型；
- 静默降级禁止改变隐私或工具能力；
- 选择作用域明确：本轮、会话、Agent 或 Workspace；
- 模型技术名位于高级层，默认用任务、速度和资源语言。

## 15. 组件原语

建议的 headless 原语：

```text
Thread
├── ThreadViewport
├── Message
│   ├── MessageContent
│   ├── BranchPicker
│   ├── Citation
│   └── MessageActions
├── RunStatus
├── StepList
├── ToolCall
├── Approval
├── ArtifactReference
└── Composer
    ├── ContextList
    ├── Input
    ├── Attachment
    ├── ModePolicy
    └── SendOrStop
```

每个原语暴露：

- 状态；
- `can*` 权限；
- 可执行 action；
- 语义标签；
- 可访问状态；
- slots / render props；
- 不包含产品品牌和业务分类。

视觉组件不能通过检查文字内容或 CSS 类名推导业务状态。

## 16. 自动滚动与焦点

自动滚动是状态机：

```text
following_latest
→ user_browsing_history（用户向上滚动）
→ new_content_available
→ following_latest（点击“回到最新”）
```

规则：

- Run 开始时若用户位于底部，保持跟随；
- 用户上滚立即停止强制跟随；
- 显示“有新内容 / 回到最新”；
- 过高用户消息可顶部锚定；
- 切换 Thread 恢复各自阅读位置；
- 打开 Artifact 或 Approval 后焦点位置明确；
- 关闭面板将焦点返回触发控件；
- 流式 token 不逐个写入 live region。

## 17. 本地持久化与多标签页

本地可保存：

- 草稿；
- 光标和选区；
- 面板状态；
- 阅读位置；
- 待上传文件句柄的安全引用；
- 最后事件游标。

不应明文保存：

- 凭据；
- 高敏附件内容；
- 完整审批参数；
- 组织策略隐藏字段；
- 无保留必要的完整提示和回答。

多标签页使用 BroadcastChannel 或等价机制同步：

- Run 状态；
- Approval 已被处理；
- Artifact 新版本；
- 草稿版本冲突；
- 登出和权限撤销。

不能假设只有一个浏览器上下文。

## 18. 性能

### 18.1 关键指标

- Composer 可交互时间；
- 提交确认延迟；
- 首个真实状态事件；
- 首个内容块；
- 流式帧稳定性；
- 大对话滚动响应；
- Artifact 打开与保存；
- 审批决策到回执；
- 断线重连与恢复；
- 后台任务状态新鲜度。

### 18.2 技术策略

- 消息窗口化，但保持辅助技术可访问策略；
- 内容块局部更新；
- Markdown 解析按稳定块缓存；
- 代码高亮延迟到块稳定或按可见区域；
- 大附件直传对象存储；
- 来源和日志按需加载；
- 实体 Store 精确订阅；
- 流事件批量到动画帧或语义段；
- 产物预览与主应用隔离进程 / origin；
- 服务端渲染只用于稳定外壳，不伪造运行状态。

不要为了降低重渲染而丢失实时停止、审批或错误反馈。

## 19. 可访问性架构

### 19.1 Live Region

分为：

- `status`：连接、开始、阶段变化、完成；
- `polite`：稳定回答段、工具结果；
- `alert`：需要立即处理的安全错误，谨慎使用；
- Approval 到达时提示“有一个动作等待批准”，然后把用户引导到完整卡片。

### 19.2 焦点合同

每个 Dialog、Drawer、Artifact、Source Panel、Approval 定义：

- 打开前触发点；
- 初始焦点；
- Tab 顺序；
- Escape 语义；
- 关闭后的返回；
- 状态更新是否移动焦点。

### 19.3 自动测试之外

必须完成：

- 纯键盘完整任务；
- NVDA / VoiceOver 至少一套；
- 200% 与 400% 缩放；
- 高对比 / 强制色彩；
- 减少动态效果；
- 输入法组合；
- 移动屏幕阅读器；
- 长任务与流式内容的实际播报。

## 20. 安全架构

- Markdown / HTML 使用 allowlist sanitizer；
- 禁止 `javascript:`、危险 data URL 和未授权 iframe；
- Tool 参数在服务端以 schema 校验；
- 权限策略在服务端执行；
- CSRF、重放与双击审批防护；
- 外部事务使用幂等键；
- 用户内容与系统指令分层；
- 外部上下文标记不可信；
- Artifact 沙箱最小权限；
- URL 获取防 SSRF；
- 日志脱敏；
- 文件扫描与 MIME 检查；
- 分享对象重新做权限过滤；
- 前端错误不泄露 Provider 内部或敏感参数。

## 21. 遥测与审计

### 产品遥测

记录行为而非敏感内容：

```text
turn_submitted
run_first_event
run_first_content
run_stopped
run_reattached
approval_shown
approval_decided
artifact_opened
artifact_saved
recovery_started
recovery_succeeded
source_opened
```

必要维度：

- 模式；
- 设备与可访问设置；
- Run 状态；
- 时延；
- 错误代码；
- 是否恢复；
- 用户是否找到审批 / 产物。

不把完整 Prompt、回答、联系人、文件内容或工具秘密发送到通用分析平台。

### 审计

高影响动作单独记录 Actor、Run、Approval、ToolCall、Transaction、参数摘要、策略版本和外部对象。

## 22. 测试金字塔

| 层 | 测试 |
|---|---|
| Domain | 状态转换、不变量、权限规则 |
| Protocol | 重复、乱序、丢包、重连、版本兼容 |
| Runtime | Provider 映射、停止、审批、降级 |
| Primitive | 键盘、ARIA、可用动作、边界态 |
| Integration | 上传→Run→Tool→Approval→Artifact |
| E2E | 刷新、跨标签页、移动端、部分失败 |
| Fault injection | 慢网、断网、Worker 重启、事务未知 |
| Security | Prompt injection、XSS、SSRF、重放、权限提升 |
| Accessibility | 真实读屏、缩放、强制色彩、输入法 |

### 必测事件序列

1. 重复 `message.text.delta`；
2. `run.completed` 先于迟到 delta；
3. 审批在另一设备完成；
4. Stop 与 Tool committed 同时发生；
5. Artifact patch 基线过期；
6. Transport 断开但 Run 继续；
7. 服务端重连返回完整快照；
8. 模型被策略禁用；
9. 文件上传完成但索引失败；
10. Transaction 状态未知后重新查询。

## 23. 实施顺序

### Phase 0：任务与风险

- 明确 Ask / Research / Create / Act / Monitor；
- 定义对象、完成标准和风险；
- 决定哪些 Run 可以后台化。

### Phase 1：领域与协议

- 建立 Thread / Turn / Run / ToolCall / Approval / Artifact；
- 定义事件 schema、序号、幂等和恢复；
- 编写状态转换测试。

### Phase 2：最小垂直切片

- Composer；
- 单 Run 流式回答；
- 服务端 Stop；
- 断线恢复；
- 错误保留内容；
- 基础无障碍。

### Phase 3：上下文与工具

- Context Manifest；
- 文件处理状态；
- Tool ledger；
- 动作时审批；
- 外部事务确认。

### Phase 4：产物与长任务

- Artifact 版本和冲突；
- 安全预览；
- 后台任务中心；
- 全局审批；
- 通知和重新进入摘要。

### Phase 5：验证与治理

- 故障注入；
- 安全评审；
- 无障碍实测；
- 遥测和完成指标；
- 许可证与第三方依赖审计。

## 24. 架构决策记录模板

每个关键取舍记录：

```markdown
# ADR-XXX：决策标题

## 场景
涉及哪些用户任务、对象和风险？

## 决策
采用什么状态、协议或组件边界？

## 证据
用户研究、产品观察、源码或实验是什么？

## 被放弃的方案
为什么不适合当前约束？

## 后果
带来什么复杂度、迁移和测试要求？

## 失效条件
什么变化发生时应重新评审？
```

## 25. 架构完成判定

- 状态不依赖单一 `isLoading`；
- Thread、Message、Run、Task 和 Artifact 是不同对象；
- 事件可重放、去重和恢复；
- Stop 到达服务端并绑定准确 Run；
- 审批绑定参数摘要、身份、范围和策略；
- 外部成功由 Transaction 确认；
- Retry 不破坏原历史或重复副作用；
- Artifact 有 ID、版本、脏状态、冲突和沙箱；
- Context 与 Citation 有来源和作用域；
- 模型选择由能力与策略驱动；
- 动态交互具备焦点和播报合同；
- 敏感数据不进入普通遥测；
- 源码参考的许可证已针对目标版本重新核验。
