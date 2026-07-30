# AI 应用前端代表性公开源码研究

> 所属研究：AI 原生体验工程（AIXE）/ AI 应用前端设计框架  
> 研究基准日期与访问日期：2026-07-29  
> 证据范围：GitHub 官方仓库、许可证原文、截至访问日的默认分支源码快照  
> 重要说明：本文中的“公开源码样本”不等于全部属于 OSI 意义上的开源软件；许可证边界见各项目条目。

## 1. 结论摘要

当前大模型应用的前端已经不宜被建模为“输入框 + 消息列表”。在被检查的代表性实现中，较完整的产品至少同时包含以下系统：

1. 对话树或事件历史，而不是可随意覆盖的线性文本；
2. 生成、工具、审批、任务、产物各自独立但可关联的状态；
3. 客户端流、服务端任务和已持久化事实三个不同层次；
4. 模型、文件、工具、权限和上下文共同组成的执行配置；
5. 从回答到文档、代码、图表或应用的独立工作表面；
6. 停止、恢复、重试、分支、拒绝和人工接管等控制；
7. 来源、执行过程、权限影响和错误边界等信任证据。

本轮筛选得到八个具有互补价值的项目：

- **Vercel Chatbot**：适合研究类型化流事件、tool approval 与 artifacts；
- **LibreChat**：适合研究完整聊天产品、可恢复流、批量审批、消息分支和文件；
- **assistant-ui**：适合研究 headless 组件契约、runtime 与可组合交互原语；
- **Open WebUI**：适合研究多模型、消息树、附件、引用和沙箱化产物预览；
- **LobeHub**：适合研究跨会话代理审批、审批策略、权限和模型能力表达；
- **AnythingLLM**：适合研究 workspace、RAG、引用、向量库和澄清问题；
- **Dify**：适合研究 AI 工作流画布、运行态、停止和日志；
- **Hugging Face Chat UI**：适合研究分支、可重连生成、精确停止和流式 artifact 协议。

没有一个仓库可被直接视作“最佳实践全集”。最稳妥的使用方式是：抽取状态模型与组件契约，验证其适用条件，再以本项目的用户任务、风险和技术约束重新设计。

---

## 2. 研究方法与证据纪律

### 2.1 选择标准

候选项目需要满足以下大部分条件：

- 仓库、默认分支、近期提交和许可证可以核验；
- 前端源码足以检查真实状态和事件处理，而不只有截图或 README；
- 能覆盖至少一种 AI 特有交互：streaming、cancel、retry、tool approval、RAG、artifact、agent 或 model switching；
- 截至 2026-07-29 未归档，且仍有近期提交或持续维护证据；
- 项目之间在产品类型和架构取舍上互补；
- 可以识别实现限制，不将下载量或星标数当作体验质量证据。

本轮没有把“视觉精致”设为首要门槛。原因是仓库更适合证明对象、状态、事件和组件边界，而不是证明线上产品的完整视觉质量。

### 2.2 检查方式

- 使用 GitHub API / CLI 核验仓库元数据、默认分支、归档状态和许可证；
- 对八个仓库进行浅克隆，以固定提交快照检查真实目录和组件；
- 对 Vercel Chatbot、LibreChat、assistant-ui、Open WebUI、LobeHub 进行重点深查；
- 对 AnythingLLM、Dify、Hugging Face Chat UI 检查其最具代表性的实现路径；
- 结论以三种标签区分：
  - **【代码观察】**：可由指定提交中的代码直接确认；
  - **【推断】**：由一个或多个观察形成的解释，不代表项目团队公开动机；
  - **【可借鉴建议】**：转化为本方法论时的设计建议，不等于原项目实践。

### 2.3 活跃度与质量的边界

“近期提交”只说明仓库仍在变化，不能证明：

- 功能已稳定；
- 可访问性已完整测试；
- 交互在所有模型、浏览器和网络条件下成立；
- 项目适合某一组织的安全、合规或规模要求；
- 其当前设计一定优于更简单的实现。

---

## 3. 样本总览

| 项目 | 仓库与固定快照 | 主要参考价值 | 许可证核验 | 维护快照 |
|---|---|---|---|---|
| Vercel Chatbot | [vercel/chatbot](https://github.com/vercel/chatbot) · `c2f8235e` | typed stream、工具审批、artifact/canvas、模型切换 | Apache-2.0，仓库 API 未正确识别，已核验 LICENSE | 默认分支 `main`；最后提交 2026-07-08 |
| LibreChat | [danny-avila/LibreChat](https://github.com/danny-avila/LibreChat) · `f7bc50ae` | 完整聊天产品、可恢复 SSE、审批、分支、文件与模型 | MIT | `main`；最后提交 2026-07-28 |
| assistant-ui | [assistant-ui/assistant-ui](https://github.com/assistant-ui/assistant-ui) · `936c52c4` | headless primitives、runtime、branch、approval、auto-scroll | MIT | `main`；最后提交 2026-07-29 |
| Open WebUI | [open-webui/open-webui](https://github.com/open-webui/open-webui) · `01f4282f` | 多模型、消息树、附件、引用、artifact 沙箱 | 自定义 Open WebUI License，含品牌限制 | `main`；最后提交 2026-07-27 |
| LobeHub | [lobehub/lobehub](https://github.com/lobehub/lobehub) · `4edba1b7` | 全局审批队列、审批模式、权限、模型能力 | LobeHub Community License；衍生开发/分发存在商业授权限制 | `canary`；最后提交 2026-07-29 |
| AnythingLLM | [Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) · `024acdb7` | workspace、RAG、引用、向量库、agent session | MIT | `master`；最后提交 2026-07-28 |
| Dify | [langgenius/dify](https://github.com/langgenius/dify) · `e604fad6` | 工作流画布、节点状态、任务停止、日志与调试 | 修改版 Apache-2.0；多租户与品牌使用有额外条件 | `main`；最后提交 2026-07-29 |
| Hugging Face Chat UI | [huggingface/chat-ui](https://github.com/huggingface/chat-ui) · `a472271b` | 消息树、重连生成、精确停止、流式 artifact | Apache-2.0 | `main`；最后提交 2026-07-28 |

### 3.1 模式覆盖矩阵

“强”表示源码中存在较完整的对象和状态处理；“有”表示有明确实现但并非该项目的主要强项；“弱/未见”表示本轮检查未找到足够证据，不代表绝对不存在。

| 项目 | 聊天/分支 | RAG/文件 | tool approval | artifact/canvas | 模型切换 | streaming / stop / retry | 无障碍或设计系统 |
|---|---|---|---|---|---|---|---|
| Vercel Chatbot | 有 | 有 | 强 | 强 | 有 | 强 | 有 |
| LibreChat | 强 | 强 | 强 | 有 | 强 | 强 | 有 |
| assistant-ui | 强 | 组件级 | 强 | 组件级 | runtime 级 | 强 | 强，但依赖使用者 |
| Open WebUI | 强 | 强 | 弱/未见 | 强 | 强 | 强 | 有 |
| LobeHub | 强 | 有 | 强 | 有 | 强 | 强 | 有 |
| AnythingLLM | 有 | 强 | 弱/未见 | 弱 | 有 | 有 | 有限 |
| Dify | 弱 | 强 | 流程级 | 强：工作流画布 | 有 | 强：任务运行 | 有 |
| Hugging Face Chat UI | 强 | 文件有 | 弱/未见 | 强 | 强 | 强 | 有，但有缺口 |

### 3.2 如何使用这张矩阵

矩阵不是排名。它适合做“设计参考路由”：

- 设计工具审批：先看 LibreChat、assistant-ui、LobeHub，再看 Vercel Chatbot 的服务端状态合并；
- 设计产物工作区：先看 Vercel Chatbot、Hugging Face Chat UI 和 Open WebUI；
- 设计 RAG：先看 AnythingLLM 与 LibreChat，再补 Open WebUI 的多类型附件；
- 设计长任务与工作流：先看 Dify，再看 LobeHub 的跨会话审批；
- 设计基础交互原语：先看 assistant-ui，再用完整产品验证原语组合后的真实复杂度；
- 设计停止与恢复：对照 LibreChat 和 Hugging Face Chat UI，避免只取消浏览器请求。

---

## 4. 深入检查

### 4.1 Vercel Chatbot：把对话、工具与产物连接成类型化事件系统

仓库：[vercel/chatbot](https://github.com/vercel/chatbot)  
固定提交：[`c2f8235e`](https://github.com/vercel/chatbot/tree/c2f8235e1f3ea903ad8b7f61447c4f74164b5c58)  
许可证：[Apache-2.0](https://github.com/vercel/chatbot/blob/c2f8235e1f3ea903ad8b7f61447c4f74164b5c58/LICENSE)

重点文件：

- [artifact.tsx](https://github.com/vercel/chatbot/blob/c2f8235e1f3ea903ad8b7f61447c4f74164b5c58/components/chat/artifact.tsx)
- [data-stream-handler.tsx](https://github.com/vercel/chatbot/blob/c2f8235e1f3ea903ad8b7f61447c4f74164b5c58/components/chat/data-stream-handler.tsx)
- [use-artifact.ts](https://github.com/vercel/chatbot/blob/c2f8235e1f3ea903ad8b7f61447c4f74164b5c58/hooks/use-artifact.ts)
- [use-active-chat.tsx](https://github.com/vercel/chatbot/blob/c2f8235e1f3ea903ad8b7f61447c4f74164b5c58/hooks/use-active-chat.tsx)
- [artifact-messages.tsx](https://github.com/vercel/chatbot/blob/c2f8235e1f3ea903ad8b7f61447c4f74164b5c58/components/chat/artifact-messages.tsx)
- [tool.tsx](https://github.com/vercel/chatbot/blob/c2f8235e1f3ea903ad8b7f61447c4f74164b5c58/components/ai-elements/tool.tsx)
- [chat API route](https://github.com/vercel/chatbot/blob/c2f8235e1f3ea903ad8b7f61447c4f74164b5c58/app/%28chat%29/api/chat/route.ts)
- [create-document.ts](https://github.com/vercel/chatbot/blob/c2f8235e1f3ea903ad8b7f61447c4f74164b5c58/lib/ai/tools/create-document.ts)

**【代码观察】**

- Artifact 注册表包含 text、code、sheet、image 等不同产物类型；共享状态至少包括 `documentId`、`status`、`isVisible`、内容、版本和脏状态。
- 客户端 `data-stream-handler` 按类型消费流事件，并把数据分发给对应 artifact definition 的 `onStreamPart`；服务端工具写入与产物生命周期对应的数据片段，并以明确的 finish 事件收口。
- 工具调用不是一个布尔 loading。界面和服务端可区分 `approval-requested`、`approval-responded` 与 `output-denied`，批准结果按 `toolCallId` 回填。
- 活跃聊天 hook 区分 `submitted`、`streaming`、`ready`、`error`，模型选择通过请求体传给服务端，并在服务端可用模型集合中校验。
- Artifact 对话提示约束“聊天说明”与“产物内容”不要重复，代码层面也为右侧产物面板和对话消息保留不同职责。

**【推断】**

- 类型化数据流使“文字 token、工具状态、产物内容和完成信号”可以共享传输通道，同时避免在视图层靠字符串猜测事件语义。
- 把 artifact 作为独立工作表面，有助于用户形成“对话用于协商、产物用于编辑和交付”的双对象心智模型。
- Approval 被纳入工具调用生命周期后，用户拒绝不再等于系统错误，而是一个可解释的正常终态。

**【可借鉴建议】**

- 为流式协议定义可判别联合类型，例如 `text.delta`、`tool.input`、`tool.approval_required`、`artifact.patch`、`run.finish`，不要让组件解析无类型字符串。
- Artifact 必须有稳定 ID、类型、版本、流式状态、脏状态与来源消息；聊天气泡只呈现摘要和入口。
- 审批响应应以 tool call 为粒度，并在服务端成为事实，避免“按钮点击成功但任务状态未更新”。
- 模型 ID 仍需服务端校验。前端模型选择器不是授权边界。

局限：

- 这是 reference app，产品信息架构、复杂权限和长期任务不是其完整目标；
- 组件精致不代表协议适用于所有推理后端；
- 需要额外验证多标签页、断线恢复和真实企业审批策略。

### 4.2 LibreChat：把聊天做成可恢复、可分支、可审批的完整产品

仓库：[danny-avila/LibreChat](https://github.com/danny-avila/LibreChat)  
固定提交：[`f7bc50ae`](https://github.com/danny-avila/LibreChat/tree/f7bc50ae5b752e50fab7f97ee00531ca1264ea05)  
许可证：[MIT](https://github.com/danny-avila/LibreChat/blob/f7bc50ae5b752e50fab7f97ee00531ca1264ea05/LICENSE)

重点文件：

- [ToolApproval.tsx](https://github.com/danny-avila/LibreChat/blob/f7bc50ae5b752e50fab7f97ee00531ca1264ea05/client/src/components/Chat/Messages/Content/ToolApproval.tsx)
- [ToolCall.tsx](https://github.com/danny-avila/LibreChat/blob/f7bc50ae5b752e50fab7f97ee00531ca1264ea05/client/src/components/Chat/Messages/Content/ToolCall.tsx)
- [SiblingSwitch.tsx](https://github.com/danny-avila/LibreChat/blob/f7bc50ae5b752e50fab7f97ee00531ca1264ea05/client/src/components/Chat/Messages/SiblingSwitch.tsx)
- [useChatFunctions.ts](https://github.com/danny-avila/LibreChat/blob/f7bc50ae5b752e50fab7f97ee00531ca1264ea05/client/src/hooks/Chat/useChatFunctions.ts)
- [useAdaptiveSSE.ts](https://github.com/danny-avila/LibreChat/blob/f7bc50ae5b752e50fab7f97ee00531ca1264ea05/client/src/hooks/SSE/useAdaptiveSSE.ts)
- [useResumableSSE.ts](https://github.com/danny-avila/LibreChat/blob/f7bc50ae5b752e50fab7f97ee00531ca1264ea05/client/src/hooks/SSE/useResumableSSE.ts)
- [Artifact.tsx](https://github.com/danny-avila/LibreChat/blob/f7bc50ae5b752e50fab7f97ee00531ca1264ea05/client/src/components/Artifacts/Artifact.tsx)
- [ModelSelector.tsx](https://github.com/danny-avila/LibreChat/blob/f7bc50ae5b752e50fab7f97ee00531ca1264ea05/client/src/components/Chat/Menus/Endpoints/ModelSelector.tsx)

**【代码观察】**

- 工具审批可由服务端声明决策集合，覆盖 approve、reject、edit arguments、respond；编辑参数必须通过 JSON 解析且为普通对象。
- 批量审批上下文会注册多个 tool call，只由 lead card 呈现一次提交入口；审批状态包括 submitting、submitted、expired、error，并为过期或失败显示独立提示。
- `ToolCall` 区分 running、completed、cancelled、error、auth-required，并针对 MCP / 外部认证提供单独呈现；组件使用 `aria-live="polite"` 和 `aria-atomic` 通知状态更新。
- 消息被建模为树。重新生成会移除目标 assistant 的子树，但保留无关兄弟分支，减少视觉折叠和滚动跳变；分支切换提供前一项、后一项和 `1 / n` 状态。
- 可恢复 SSE 默认用于部分对话类型。代码注释明确区分：导航离开只关闭当前 SSE 消费，不会中止后台任务；只有停止按钮调用后端 abort。
- 终止前会先冲刷已排队的 delta，避免 stopped/error 状态丢掉末尾已经接收的 token。
- 模型选择器支持 endpoint / model spec / custom group 分组、搜索和已选状态；文件体系包含上传、向量存储和从数据库/当前会话合并附件状态。

**【推断】**

- 项目把“离开页面”与“停止任务”分离，说明生成任务的所有权不应绑定在某个 React 组件的生命周期上。
- 批量审批只保留一个提交入口，可以减少同一运行中重复确认和状态竞争。
- 消息树使“编辑”和“重新生成”成为版本分支，而不是破坏原始历史。

**【可借鉴建议】**

- 明确定义三种取消：停止渲染、断开传输、终止服务端任务。用户点击“停止”通常应触发第三种，并保留已产生内容。
- 终态到达时，先消费完本地缓冲，再标记终态；否则会出现界面与服务端持久化文本不一致。
- 工具审批需要过期态、认证态、参数编辑校验和批量策略，不应只有“允许/拒绝”两个按钮。
- Retry 应生成可回看的替代分支。编辑用户消息时，保留旧分支并清晰显示当前位置。
- 只有在任务类型和后端支持时才提供 resumable stream；“可恢复”必须有游标、run ID 或服务端事件日志支撑。

局限：

- 仓库体量大，交互与 provider、endpoint、MCP、agent 等大量配置耦合；
- 代码存在历史兼容路径，不能简单复制局部组件；
- 本轮未运行所有后端与认证组合，无法证明每条状态路径都可达。

### 4.3 assistant-ui：以 headless primitives 定义 AI 交互契约

仓库：[assistant-ui/assistant-ui](https://github.com/assistant-ui/assistant-ui)  
固定提交：[`936c52c4`](https://github.com/assistant-ui/assistant-ui/tree/936c52c4301b89242572d9890c870050f63cbe93)  
许可证：[MIT](https://github.com/assistant-ui/assistant-ui/blob/936c52c4301b89242572d9890c870050f63cbe93/LICENSE)

重点文件：

- [ComposerCancel.ts](https://github.com/assistant-ui/assistant-ui/blob/936c52c4301b89242572d9890c870050f63cbe93/packages/react/src/primitives/composer/ComposerCancel.ts)
- [BranchPickerRoot.tsx](https://github.com/assistant-ui/assistant-ui/blob/936c52c4301b89242572d9890c870050f63cbe93/packages/react/src/primitives/branchPicker/BranchPickerRoot.tsx)
- [ThreadViewport.tsx](https://github.com/assistant-ui/assistant-ui/blob/936c52c4301b89242572d9890c870050f63cbe93/packages/react/src/primitives/thread/ThreadViewport.tsx)
- [useThreadViewportAutoScroll.ts](https://github.com/assistant-ui/assistant-ui/blob/936c52c4301b89242572d9890c870050f63cbe93/packages/react/src/primitives/thread/useThreadViewportAutoScroll.ts)
- [useAISDKRuntime.ts](https://github.com/assistant-ui/assistant-ui/blob/936c52c4301b89242572d9890c870050f63cbe93/packages/react-ai-sdk/src/ui/use-chat/useAISDKRuntime.ts)
- [tool-fallback.tsx](https://github.com/assistant-ui/assistant-ui/blob/936c52c4301b89242572d9890c870050f63cbe93/templates/minimal/components/assistant-ui/tool-fallback.tsx)
- [attachment.tsx](https://github.com/assistant-ui/assistant-ui/blob/936c52c4301b89242572d9890c870050f63cbe93/templates/minimal/components/assistant-ui/attachment.tsx)

**【代码观察】**

- Composer、Message、Thread、BranchPicker 等被拆成 headless primitives，状态/行为与视觉样式分离；操作不可用时，primitive 可以返回 null 或 disabled。
- BranchPicker 提供 previous、next、count，并可在只有一个分支时隐藏。runtime 的 reload 会回到父节点后 regenerate；edit 以分支头处理。
- AI SDK runtime 能桥接多模态内容、tool result、显式 tool error 和 approval response。
- 模板中的 tool fallback 区分 running、complete、incomplete、requires-action，并展示 duration、arguments、result 和 error。
- 审批选项可表达 `allow-once`、`allow-always`、`reject-once`、`reject-always`；自定义选项在确认步骤显示 description 与 grants，而且拒绝入口仍被保留。
- Thread viewport 的 auto-scroll 支持 top/bottom anchoring，并分别处理 run start、初始化和 thread switch；对过高用户消息采用顶部锚定策略。
- 模板中可见 aria label、attachment preview dialog 和 reduced motion 处理。

**【推断】**

- Headless primitive 适合把 AI 特有行为固化成可复用契约，同时允许产品建立自己的视觉语言。
- 自动滚动不是简单的 `scrollTo(bottom)`，而是受生成开始、用户位置、消息高度和会话切换共同影响的状态机。
- “总是允许”属于策略授权，不只是当前动作确认，因此必须显示授权范围。

**【可借鉴建议】**

- 先定义 interaction primitives，再组合业务页面：`Thread`、`Message`、`Composer`、`RunControl`、`ToolCall`、`Approval`、`BranchPicker`、`Attachment`。
- primitive 应暴露 `can*`、`is*` 和 action，而不是让样式组件自行推导业务权限。
- 审批 UI 必须始终保留拒绝路径，并在持久授权前解释 grant 的对象、范围、期限和撤销方式。
- 自动滚动需允许用户脱离；用户向上阅读时不要强制拉回底部，并提供“回到最新”控制。

局限：

- Headless 库只提供能力，不保证使用方最终页面的可访问性、信息架构或错误文案；
- 模板是示范组合，不等于所有 primitive 都已在复杂产品环境验证；
- 如果团队直接复制样式模板，可能错过其真正价值——行为契约和 runtime 抽象。

### 4.4 Open WebUI：多模型工作台中的消息树、附件与沙箱产物

仓库：[open-webui/open-webui](https://github.com/open-webui/open-webui)  
固定提交：[`01f4282f`](https://github.com/open-webui/open-webui/tree/01f4282f1ffe0d6212f58d3afbeae21fffd0c4be)  
许可证：[Open WebUI License](https://github.com/open-webui/open-webui/blob/01f4282f1ffe0d6212f58d3afbeae21fffd0c4be/LICENSE)

重点文件：

- [Chat.svelte](https://github.com/open-webui/open-webui/blob/01f4282f1ffe0d6212f58d3afbeae21fffd0c4be/src/lib/components/chat/Chat.svelte)
- [Messages.svelte](https://github.com/open-webui/open-webui/blob/01f4282f1ffe0d6212f58d3afbeae21fffd0c4be/src/lib/components/chat/Messages.svelte)
- [ResponseMessage.svelte](https://github.com/open-webui/open-webui/blob/01f4282f1ffe0d6212f58d3afbeae21fffd0c4be/src/lib/components/chat/Messages/ResponseMessage.svelte)
- [MessageInput.svelte](https://github.com/open-webui/open-webui/blob/01f4282f1ffe0d6212f58d3afbeae21fffd0c4be/src/lib/components/chat/MessageInput.svelte)
- [ModelSelector.svelte](https://github.com/open-webui/open-webui/blob/01f4282f1ffe0d6212f58d3afbeae21fffd0c4be/src/lib/components/chat/ModelSelector.svelte)
- [Artifacts.svelte](https://github.com/open-webui/open-webui/blob/01f4282f1ffe0d6212f58d3afbeae21fffd0c4be/src/lib/components/chat/Artifacts.svelte)
- [Citations.svelte](https://github.com/open-webui/open-webui/blob/01f4282f1ffe0d6212f58d3afbeae21fffd0c4be/src/lib/components/chat/Messages/Citations.svelte)

**【代码观察】**

- 历史状态由 message map、`parentId`、`childrenIds` 和 `currentId` 组成；当前路径会沿选择的子节点继续到最深叶节点。
- 编辑用户消息并提交会创建兄弟分支；assistant response 也可保存为新的响应分支。删除节点时存在重挂子节点和更新树的逻辑。
- 模型选择器支持多模型对照，是否可多选受权限控制，并支持默认模型和 pin。
- 文件采用 optimistic 状态：先加入 `uploading`，再转为完成、错误或移除；同时检查最大数量、大小、视觉/文件能力和权限。
- 附件对象不只代表上传文件，还可代表 chat、folder、note，并可进入 full-context 模式。
- 停止响应会调用服务端 task stop，清理未完成兄弟响应，并取消本地 generation controller。
- Response message 同时承载 status history、attachments、embeds、正文、错误、citations 和 code executions。
- Artifact 面板支持版本、复制、下载和全屏；HTML 预览使用 sandbox iframe、注入 CSP，并拦截外部导航。
- 本轮在聊天组件和类型中未找到足以证明完整 tool approval UI 的代码。

**【推断】**

- 多模型同时运行会把“一条回答”扩展为同一用户消息下的多个并行候选，因此消息树比线性数组更自然。
- 将 chat、folder、note 都视作上下文附件，体现了“附件是上下文引用”而非“附件必然是二进制文件”的对象模型。
- Artifact 预览属于执行不可信内容，必须和普通 markdown 渲染采用不同安全边界。

**【可借鉴建议】**

- 将 ContextRef 抽象为统一对象，包含 `kind`、`id`、`scope`、`status`、`capabilities` 和 provenance，文件只是其中一种。
- 多模型输出应明确分组、状态、停止范围和成本，不要把多个回答伪装成普通连续消息。
- 产物预览默认使用最小 sandbox 权限和严格 CSP；按产物能力逐项放开 forms、same-origin、downloads 等权限。
- 没有代码证据的功能标为未知，不因为产品定位是 agent/workbench 就推定其存在审批能力。

许可限制：

- 该许可证包含品牌显示限制和例外条件，不能把“源码可见”理解为可以任意去品牌或商用分发；
- 复用前应由法务核验当前许可证原文和适用规模；本文不构成法律意见。

### 4.5 LobeHub：长运行代理需要跨会话的审批控制面

仓库：[lobehub/lobehub](https://github.com/lobehub/lobehub)  
固定提交：[`4edba1b7`](https://github.com/lobehub/lobehub/tree/4edba1b75a97b91c28ad48cd1cc90528defa17ad)  
许可证：[LobeHub Community License](https://github.com/lobehub/lobehub/blob/4edba1b75a97b91c28ad48cd1cc90528defa17ad/LICENSE)

重点文件：

- [useGlobalPendingApprovals.ts](https://github.com/lobehub/lobehub/blob/4edba1b75a97b91c28ad48cd1cc90528defa17ad/src/features/GlobalApprovalNotification/useGlobalPendingApprovals.ts)
- [ApprovalCard.tsx](https://github.com/lobehub/lobehub/blob/4edba1b75a97b91c28ad48cd1cc90528defa17ad/src/features/GlobalApprovalNotification/ApprovalCard.tsx)
- [GlobalApprovalNotification](https://github.com/lobehub/lobehub/blob/4edba1b75a97b91c28ad48cd1cc90528defa17ad/src/features/GlobalApprovalNotification/index.tsx)
- [ApprovalMode.tsx](https://github.com/lobehub/lobehub/blob/4edba1b75a97b91c28ad48cd1cc90528defa17ad/src/features/ChatInput/ControlBar/ApprovalMode.tsx)
- [toolIntervention selectors](https://github.com/lobehub/lobehub/blob/4edba1b75a97b91c28ad48cd1cc90528defa17ad/src/store/user/slices/settings/selectors/toolIntervention.ts)
- [SendButton.tsx](https://github.com/lobehub/lobehub/blob/4edba1b75a97b91c28ad48cd1cc90528defa17ad/src/features/ChatInput/SendArea/SendButton.tsx)
- [useAgentModelSelection.ts](https://github.com/lobehub/lobehub/blob/4edba1b75a97b91c28ad48cd1cc90528defa17ad/src/features/ChatInput/hooks/useAgentModelSelection.ts)

**【代码观察】**

- 用户可选择 `auto-run`、`allow-list`、`manual` 三种工具审批模式；后端 headless 状态会被过滤为前端的 auto-run 语义。
- 对 view-only 或资源权限不足的情况，审批模式选择器保持可见但禁用，并通过 tooltip 解释原因。
- 全局 pending approvals 会扫描不同会话的消息桶，排除当前会话，重建 agent/topic/user request 等上下文，并汇总待处理 intervention。
- 全局通知一次只显示一个 actionable card。源码注释说明审批快捷键是 window-level，若同时渲染多个卡片，一次 Enter 可能批准全部；其余审批以数量排队。
- 审批卡可显示 agent、topic、原始请求、多个 intervention tab，并复用批准、拒绝、编辑等内容；同时提供返回原会话的入口。
- Send button 将“正在生成时停止”与创建内容/资源访问权限组合，禁用状态附带解释。
- 模型选择区分 `canDisplay` 与 `canSelect`，还区分共享 agent 配置和用户级 workspace member override；模型能力标签包含 files、vision、image/video/audio output、function calling、context window。

**【推断】**

- 一旦代理能在多个会话后台运行，审批就不再只是消息气泡里的局部组件，而是全局任务收件箱。
- 审批模式实际上是“执行自治策略”，应与具体工具风险、工作区权限和用户角色共同决定。
- 模型选择不是纯粹的偏好；在多人 workspace 中，它可能是共享配置、个人覆盖和权限策略的叠加。

**【可借鉴建议】**

- 为长任务建立全局 Run / Approval center，审批条目必须携带“谁、在哪个任务、为何、将做什么、影响什么”。
- 全局快捷键要有唯一焦点和作用域；不能让多个 pending action 同时监听同一个确认键。
- 审批模式应明确：
  - manual：每个高影响动作确认；
  - allow-list：只对已授权工具/范围自动执行；
  - auto-run：仍需保留高风险硬阻断和审计。
- 模型能力应由机器可读 capability schema 驱动；UI 分别表达“可见”“可选”“本次选中”“由策略锁定”。

许可限制：

- LobeHub Community License 基于 Apache-2.0 但增加了商业使用条件；尤其衍生开发和分发不能按标准 Apache-2.0 推定；
- 可研究其架构，但复制代码或品牌表达前需要单独核验授权。

### 4.6 AnythingLLM：RAG 的核心心智对象是 workspace 和来源，而不只是聊天

仓库：[Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm)  
固定提交：[`024acdb7`](https://github.com/Mintplex-Labs/anything-llm/tree/024acdb727e0c5e21ba91ff78b977e46480361de)  
许可证：[MIT](https://github.com/Mintplex-Labs/anything-llm/blob/024acdb727e0c5e21ba91ff78b977e46480361de/LICENSE)

重点文件：

- [ChatContainer](https://github.com/Mintplex-Labs/anything-llm/blob/024acdb727e0c5e21ba91ff78b977e46480361de/frontend/src/components/WorkspaceChat/ChatContainer/index.jsx)
- [WorkspaceModelPicker](https://github.com/Mintplex-Labs/anything-llm/blob/024acdb727e0c5e21ba91ff78b977e46480361de/frontend/src/components/WorkspaceChat/ChatContainer/WorkspaceModelPicker/index.jsx)
- [StopGenerationButton](https://github.com/Mintplex-Labs/anything-llm/blob/024acdb727e0c5e21ba91ff78b977e46480361de/frontend/src/components/WorkspaceChat/ChatContainer/PromptInput/StopGenerationButton/index.jsx)
- [Citation](https://github.com/Mintplex-Labs/anything-llm/blob/024acdb727e0c5e21ba91ff78b977e46480361de/frontend/src/components/WorkspaceChat/ChatContainer/ChatHistory/Citation/index.jsx)
- [VectorDatabase settings](https://github.com/Mintplex-Labs/anything-llm/tree/024acdb727e0c5e21ba91ff78b977e46480361de/frontend/src/pages/WorkspaceSettings/VectorDatabase)

**【代码观察】**

- Workspace 是连接文档、对话、模型、设置、成员和 agent 的顶层对象。
- 普通聊天通过 multiplex stream，agent session 通过 WebSocket；两类运行有不同连接与停止路径。
- Stop 使用全局 abort event；agent 会关闭 socket 并重置 session。agent 等待用户输入时，停止按钮会切换为相应输入控制。
- Retry 会删除既有 chat response，再从之前历史重新发送，并不保留替代分支。
- Workspace model picker 在桌面和管理员权限下显示，模型配置具有 workspace 范围。
- Citation 会合并同标题 chunk，显示来源类型、详情和 similarity score；来源可在侧栏或移动端 modal 查看。
- 澄清问题把 timed-out、skipped、answers 等作为可持久化状态。

**【推断】**

- 对知识库产品，用户真正管理的是“某个工作空间允许 AI 使用哪些知识和配置”，而不是每次从零开始的一段对话。
- 把相似度分数暴露给用户能增加可检查性，但不等于来源可靠或答案正确。
- 破坏式 retry 实现更简单，却让用户失去历史比较和恢复能力。

**【可借鉴建议】**

- RAG 界面至少同时表达：知识范围、当前引用、检索片段、来源元数据、失败/缺失和更新时间。
- 相似度应被描述为“检索匹配信号”，不要命名成“可信度”或“正确率”。
- Workspace / Project 应成为上下文和权限容器；模型、知识库、工具与成员授权都需要明确作用域。
- 将 AnythingLLM 的 retry 作为反例：除非用户明确选择覆盖，否则重试默认创建分支或版本。

局限：

- 本轮未验证所有 vector provider、agent flow 和移动端行为；
- 其信息架构偏知识库与自托管场景，不应直接套用到轻量消费级聊天。

### 4.7 Dify：工作流前端的核心不是消息，而是运行图和可观察状态

仓库：[langgenius/dify](https://github.com/langgenius/dify)  
固定提交：[`e604fad6`](https://github.com/langgenius/dify/tree/e604fad630fa3b02802319d884270a6f26fbd5f2)  
许可证：[Dify Open Source License](https://github.com/langgenius/dify/blob/e604fad630fa3b02802319d884270a6f26fbd5f2/LICENSE)

重点文件：

- [workflow types.ts](https://github.com/langgenius/dify/blob/e604fad630fa3b02802319d884270a6f26fbd5f2/web/app/components/workflow/types.ts)
- [use-workflow-run.ts](https://github.com/langgenius/dify/blob/e604fad630fa3b02802319d884270a6f26fbd5f2/web/app/components/workflow-app/hooks/use-workflow-run.ts)
- [use-workflow-run-utils.ts](https://github.com/langgenius/dify/blob/e604fad630fa3b02802319d884270a6f26fbd5f2/web/app/components/workflow-app/hooks/use-workflow-run-utils.ts)
- [run-mode.tsx](https://github.com/langgenius/dify/blob/e604fad630fa3b02802319d884270a6f26fbd5f2/web/app/components/workflow/header/run-mode.tsx)
- [workflow-preview.tsx](https://github.com/langgenius/dify/blob/e604fad630fa3b02802319d884270a6f26fbd5f2/web/app/components/workflow/panel/workflow-preview.tsx)
- [workflow log](https://github.com/langgenius/dify/tree/e604fad630fa3b02802319d884270a6f26fbd5f2/web/app/components/app/workflow-log)

**【代码观察】**

- 编辑/调试侧的 `WorkflowRunningStatus` 覆盖 waiting、running、succeeded、failed、stopped、paused；运行结果和日志组件另外支持 `partial-succeeded`；node 状态还包含 listening、retry、exception 等更细粒度状态。
- 运行 hook 保存 AbortController。存在 `taskId` 时，停止操作调用服务端 workflow task stop endpoint 并立即应用 stopped UI；没有 `taskId` 的调试路径则取消 webhook、plugin、schedule、all-trigger 等控制器和本地 request controller。
- Run mode 在执行前进行 checklist / validation，运行中切换为 stop；preview 会根据 paused、succeeded、failed、reasoning / streaming 事件切换内容。
- Workflow log 可按成功、失败、停止、部分成功等终态过滤并查看详情。

**【推断】**

- 工作流产品的用户心智模型是“图定义一次，运行产生多次实例”；节点定义、运行实例和日志不能混成一个对象。
- Partial succeeded 和 paused 对长链路很重要：用户需要知道已完成什么、停在哪里、是否可以继续。
- 对可视化工作流，画布只是编辑表面；可信度来自运行态覆盖、节点输入输出和可追溯日志。

**【可借鉴建议】**

- 前端数据模型至少区分 `WorkflowDefinition`、`WorkflowVersion`、`Run`、`NodeRun`、`Event` 和 `Artifact`。
- 顶层 run 状态不得简单由“所有节点颜色”临时推导；服务端应提供权威 run status。
- 停止按钮应明确影响范围：停止整个 run、当前节点、并行分支还是仅调试订阅。
- 为 partial success 提供可操作的恢复建议：从失败节点重试、使用已有输出继续、返回编辑定义。

许可限制：

- Dify 使用带额外条件的修改版 Apache-2.0，涉及多租户服务、品牌和其他约束；
- “源码公开”不足以证明可以按标准 Apache-2.0 方式嵌入商用产品。

### 4.8 Hugging Face Chat UI：消息树与分布式停止语义的工程样本

仓库：[huggingface/chat-ui](https://github.com/huggingface/chat-ui)  
固定提交：[`a472271b`](https://github.com/huggingface/chat-ui/tree/a472271ba63fb8f978a18d087d72d857500eab47)  
许可证：[Apache-2.0](https://github.com/huggingface/chat-ui/blob/a472271ba63fb8f978a18d087d72d857500eab47/LICENSE)

重点文件：

- [conversation page](https://github.com/huggingface/chat-ui/blob/a472271ba63fb8f978a18d087d72d857500eab47/src/routes/conversation/%5Bid%5D/+page.svelte)
- [conversation server](https://github.com/huggingface/chat-ui/blob/a472271ba63fb8f978a18d087d72d857500eab47/src/routes/conversation/%5Bid%5D/+server.ts)
- [Alternatives.svelte](https://github.com/huggingface/chat-ui/blob/a472271ba63fb8f978a18d087d72d857500eab47/src/lib/components/chat/Alternatives.svelte)
- [ModelSwitch.svelte](https://github.com/huggingface/chat-ui/blob/a472271ba63fb8f978a18d087d72d857500eab47/src/lib/components/chat/ModelSwitch.svelte)
- [artifacts.ts](https://github.com/huggingface/chat-ui/blob/a472271ba63fb8f978a18d087d72d857500eab47/src/lib/utils/artifacts.ts)
- [ArtifactPanel.svelte](https://github.com/huggingface/chat-ui/blob/a472271ba63fb8f978a18d087d72d857500eab47/src/lib/components/chat/ArtifactPanel.svelte)
- [activeGenerations store](https://github.com/huggingface/chat-ui/blob/a472271ba63fb8f978a18d087d72d857500eab47/src/lib/stores/activeGenerations.svelte.ts)

**【代码观察】**

- 客户端使用 ancestors / children 构建当前消息路径；编辑用户消息或重试 assistant response 都创建 sibling，而不是覆盖原节点。
- active generations 独立于 sidebar conversation store，代码注释解释这是为了避免会话列表整表替换时丢掉 generating 标记。
- 停止时先记录当前 generation ID 和 stop point，再取消本地流与 reattach，并向服务端发送停止请求；失败时有重试/退避。
- 服务端以 stop marker 和 generation ID 匹配运行，在多 pod 场景观察 marker 后取消 provider 请求，并把最终持久化文本 clamp 到用户点击停止时的位置。
- 导航时只停止消费；生成仍可在服务端继续，并允许当前或其他客户端 reattach。
- Artifact 协议把消息切分为 text 和 artifact segment，支持 create/rewrite 与精确字符串 update；未闭合标签也可在 streaming 中形成 `closed: false` 版本。
- Artifact kind 包含 html、svg、code、markdown、react、mermaid，每次操作创建版本。
- 模型类型显式携带 multimodal、supportsTools、supportsReasoning、supportsArtifacts 等能力。

**【推断】**

- Stop 是分布式一致性问题：UI 停下来的时刻、provider 真正停止的时刻和数据库最终内容可能不同。
- 独立的 active-generation store 表明瞬时运行态不应被低频的会话摘要快照覆盖。
- 从模型输出中解析自定义 artifact 标签具有兼容性价值，但也暴露模型格式漂移和解析容错成本。

**【可借鉴建议】**

- 每次 run 使用稳定 `runId`；停止请求携带 runId 与客户端已见游标/字符位置，服务端保证幂等。
- 把“离开页面继续运行”和“明确停止”设计为两种不同动作，并在会话列表显示后台运行。
- 若采用模型生成标记协议，必须支持半包、格式偏差、重复标签和版本冲突；更理想的是 provider/tool 产生结构化事件。
- Branch navigation 的图标按钮需要显式 accessible name。该项目的 `Alternatives.svelte` 在本次快照中只有图标和计数，未见按钮 aria-label，可作为无障碍审查缺口。

局限：

- 本轮未找到完整 tool approval UI 的证据；
- 自定义 artifact 标签解析并非所有产品都适用；
- 源码对 stop race 做了较多处理，但仍需在实际部署拓扑下进行故障注入测试。

---

## 5. 跨项目设计框架

### 5.1 对象模型：从“消息列表”升级为可追溯工作记录

八个项目共同提示，AI 应用需要显式对象，而不能只保存渲染后的字符串：

```text
Workspace / Project
├── Conversation / Thread
│   ├── MessageNode / Branch
│   ├── Run
│   │   ├── StreamEvent
│   │   ├── ToolCall
│   │   ├── Approval
│   │   └── NodeRun
│   ├── ContextRef / File / KnowledgeSource
│   └── Artifact / Version
└── Policy / ModelConfig / Permission
```

**【可借鉴建议】**

- Message 是内容和作者事实；Run 是一次执行；二者不要合并为同一 loading 对象。
- 编辑和重试默认产生分支，保留旧事实；只有明确的删除动作才销毁历史。
- ToolCall、Approval 与 Artifact 使用稳定 ID 关联 run，避免靠消息数组位置关联。
- Workspace / Project 是上下文、配置和权限的作用域；Thread 是一次协作轨迹。

### 5.2 运行状态：不要用一个 `isLoading`

综合源码观察，可采用以下基础状态：

```text
draft
  → submitted
  → queued
  → connecting
  → streaming / reasoning / executing
  → waiting_for_approval / waiting_for_user / paused
  → resuming
  → succeeded / partially_succeeded / failed / cancelled / expired
```

状态还需分层：

| 层次 | 示例 | 权威来源 |
|---|---|---|
| Composer | draft、uploading、invalid | 客户端与上传服务 |
| Transport | connecting、streaming、reconnecting、detached | 客户端 |
| Run | queued、running、waiting、completed、failed、cancelled | 服务端 |
| Tool call | input-streaming、approval-required、executing、denied、output | 服务端事件 |
| Artifact | creating、streaming、ready、dirty、saving、conflict | 客户端 + 服务端 |
| Workflow node | pending、running、retry、paused、exception、succeeded | 服务端 |

**【可借鉴建议】**

- 视图状态可以乐观，但 run 终态应由服务端确认；
- cancelled、denied、expired、partial success 都是正常业务终态，不应统一显示“发生错误”；
- 用 event log 推导局部 UI，比让多个组件竞争写一个大对象更容易恢复；
- 每个状态都要定义：进入条件、退出条件、可用操作、持久化位置和用户文案。

### 5.3 Stop / Cancel / Detach：三个动作，三种语义

来自 LibreChat 与 Hugging Face Chat UI 的最重要工程结论：

| 动作 | 用户含义 | 前端行为 | 服务端行为 |
|---|---|---|---|
| Detach | 我先离开，但任务可继续 | 关闭当前订阅 | run 继续 |
| Cancel transport | 当前连接不要再消费 | abort fetch/SSE/WS | 不保证 run 停止 |
| Stop run | 终止这次执行 | 冻结已见内容、显示 stopping | 幂等停止指定 run |

**【可借鉴建议】**

- “停止生成”按钮不应只调用 `AbortController.abort()`；
- Stop 请求携带 runId；多标签页和多实例部署中禁止只按 conversationId 停止；
- 保留已生成内容，并说明“已停止”，不要让用户误以为这是完整回答；
- 终态前冲刷客户端缓冲，服务端处理停止时的 race 和持久化边界；
- 后台任务允许 reattach，并在导航/会话列表显示运行状态。

### 5.4 Tool approval：从确认弹窗升级为自治策略

较成熟的审批模型包含：

```text
ToolCall
  → input_ready
  → approval_required
  → approved_once / approved_by_policy / denied / expired
  → executing
  → output / error / cancelled
```

审批界面至少需要：

- 工具与代理身份；
- 当前任务、触发原因和用户原始意图；
- 即将执行的动作、目标对象和参数；
- 影响范围、是否可逆、外部副作用；
- allow once / allow for scope / deny / edit 等可用决策；
- 授权期限和撤销入口；
- 执行后的结果与审计记录。

**【可借鉴建议】**

- 高影响操作采用“临界点确认”：在执行外部副作用前确认，不在任务开始时笼统确认；
- “总是允许”必须说明 scope 和 grant，且保留拒绝路径；
- 过期审批不应复用旧按钮，应重新验证上下文；
- 长任务提供全局 approval inbox，但同一快捷键只绑定一个当前 action；
- 批量批准只能用于相同风险与范围的动作，并显示批量边界。

### 5.5 Artifact / Canvas：对话协商，工作表面承载产物

一个可持续的 artifact 模型至少包含：

```ts
type Artifact = {
  id: string
  kind: 'document' | 'code' | 'sheet' | 'image' | 'html' | 'diagram'
  title: string
  sourceRunId: string
  versions: ArtifactVersion[]
  currentVersionId: string
  status: 'streaming' | 'ready' | 'dirty' | 'saving' | 'conflict' | 'error'
  permissions: ArtifactPermissions
}
```

**【可借鉴建议】**

- 对话只显示 artifact 摘要、变更说明和入口，避免复制整份内容；
- 产物支持版本、对比、回退、直接编辑、保存、导出和分享；
- 模型增量修改应使用结构化 patch，并处理基线版本冲突；
- HTML / React / SVG / Mermaid 预览必须按不可信代码隔离；
- “已在流式预览中出现”不等于“已保存”或“可发布”，分别显示状态。

### 5.6 RAG 与文件：把上下文范围和来源证据变成一等对象

AnythingLLM、LibreChat 和 Open WebUI 展示了三种互补视角：

- Workspace 规定长期知识与权限范围；
- 文件/向量库管理摄取和索引状态；
- 消息引用解释本次答案实际使用了什么。

**【可借鉴建议】**

- ContextRef 区分 uploaded、processing、indexed、failed、stale、excluded；
- 在发送前显示本次上下文范围，而不是只在答案后给引用；
- 引用至少携带来源、定位信息、片段和打开原文入口；
- 检索相似度不能冒充答案可信度；
- 大文件、超额、模型不支持和权限不足必须在发送前反馈；
- 用户应能移除某个来源并重新运行，比较结果变化。

### 5.7 Model selector：它选择的是能力与策略，不只是名称

模型选择器至少需要回答：

- 这个模型能否处理当前附件和工具？
- 是否支持 vision、reasoning、artifact、function calling 或长上下文？
- 选择作用于本次请求、当前会话、agent 还是 workspace？
- 是用户自由选择、管理员策略、路由器自动选择还是回退结果？
- 切换是否会影响已有上下文、成本、速度和数据边界？

**【可借鉴建议】**

- 使用 capability schema 驱动可选状态，发送前再次校验；
- 不可选项保留可见并解释原因，优于无声消失；
- 把“自动路由”作为独立选项，并允许用户查看最终实际模型；
- 模型不可用时提供兼容候选和影响说明，不要静默替换；
- 多模型比较要表达并发范围、停止范围和资源成本。

### 5.8 可访问性：组件库不能替代任务级验证

本轮看到的积极信号包括 aria-live、aria-label、disabled 语义、dialog、reduced motion、键盘提示和滚动策略；也看到了仅图标分支按钮缺少显式 accessible name 的缺口。

**【可借鉴建议】**

- 流式 token 不要逐 token 触发 screen reader；以句段或状态节点节流播报；
- tool 状态、审批请求和错误使用适当 live region，但避免重复朗读；
- 图标按钮必须有可读名称，分支计数也应能被辅助技术理解；
- focus 在打开 approval、artifact、source panel 和关闭后可预测地移动/返回；
- 自动滚动尊重用户阅读位置与 reduced motion；
- 颜色之外还需文本/图标区分 running、success、warning、error；
- 以完整任务流程进行键盘和 screen reader 测试，而不是只检查组件 props。

---

## 6. 推荐的前端实现分层

结合上述实现，可把 AI 应用前端划分为六层：

| 层 | 职责 | 可参考项目 |
|---|---|---|
| Domain | Thread、Run、ToolCall、Approval、Artifact、ContextRef | LibreChat、Dify、LobeHub |
| Protocol | typed event、游标、runId、重连、幂等 stop | Vercel Chatbot、LibreChat、HF Chat UI |
| Runtime | 将 provider / SDK 映射为统一 domain action | assistant-ui、Vercel Chatbot |
| Primitives | Composer、Message、Branch、Tool、Approval、Viewport | assistant-ui |
| Product surfaces | Chat、Workspace、Artifact、Workflow、Approval inbox | Open WebUI、AnythingLLM、LobeHub、Dify |
| Trust & quality | 来源、权限、日志、无障碍、安全预览 | AnythingLLM、LibreChat、Open WebUI |

建议的事件格式示意：

```ts
type RunEvent =
  | { type: 'run.created'; runId: string; threadId: string }
  | { type: 'message.delta'; runId: string; messageId: string; seq: number; text: string }
  | { type: 'tool.input.ready'; runId: string; callId: string; tool: string; input: unknown }
  | { type: 'tool.approval.required'; runId: string; callId: string; policy: ApprovalPolicy }
  | { type: 'tool.completed'; runId: string; callId: string; output: unknown }
  | { type: 'artifact.patch'; runId: string; artifactId: string; baseVersion: string; patch: unknown }
  | { type: 'run.waiting'; runId: string; reason: 'approval' | 'user' | 'resource' }
  | { type: 'run.completed'; runId: string }
  | { type: 'run.failed'; runId: string; error: PublicError }
  | { type: 'run.cancelled'; runId: string; atSeq?: number }
```

这只是建议模型，不是从某个仓库复制的标准。真正协议还需定义排序、重复事件、断线游标、事件版本、权限过滤和敏感字段脱敏。

---

## 7. 反模式与检查问题

### 7.1 反模式

- 用一个 `isLoading` 同时表示上传、排队、流式、工具执行和保存；
- Stop 只取消浏览器请求，后台仍执行外部动作；
- Retry 删除原回复，用户无法比较或恢复；
- 审批只显示工具名，不显示目标、参数、影响和授权范围；
- 用“工具输出已显示”暗示外部动作一定成功；
- 模型选择器允许选择与附件/工具不兼容的模型，再在请求后报错；
- 产物预览直接运行不可信 HTML / JavaScript；
- 把检索相似度命名为可信度；
- 自动滚动持续抢夺用户阅读位置；
- 只因为仓库热门或页面精致，就把其实现视作最佳实践；
- 忽略自定义许可证，把公开源码当作 MIT/Apache 任意复用。

### 7.2 设计评审问题

1. 用户能否区分“AI 正在生成”“工具正在执行”“任务在后台继续”？
2. 停止动作是否真正到达服务端，并绑定准确 run？
3. 编辑、retry、continue 和 fork 分别如何改变历史？
4. 批准一个工具时，用户知道授权对象、范围、期限和后果吗？
5. 断线、刷新和跨设备后能否恢复同一个 run？
6. 文件上传完成是否等于知识已索引？界面有没有混淆？
7. 引用能否定位到实际片段，而不只是文档首页？
8. Artifact 的流式内容、已保存版本和用户手工修改是否可区分？
9. 模型选择的作用域、能力和策略来源是否可解释？
10. 屏幕阅读器会不会逐 token 被淹没？键盘能否完成审批和分支切换？
11. 错误是否保留部分成果，并给出局部重试/恢复路径？
12. 所引用代码是否允许当前计划中的修改、分发、托管和去品牌？

---

## 8. 证据缺口与局限

- 本轮主要是源码静态检查，没有在八套完整后端、模型和认证环境中逐条运行；
- 没有对所有页面进行视觉回归、移动端、键盘、screen reader 和高延迟故障注入；
- 未登录、企业权限、付费 provider、组织策略和灰度功能可能无法从默认源码路径完整复现；
- GitHub 提交日期与仓库活跃不等于某项前端功能成熟；
- 代码中存在的 aria 属性不等于通过 WCAG，也不等于完整任务可访问；
- 仓库许可证可能变化，且 API 的 SPDX 识别并不总是可靠；使用时必须再次阅读目标提交或版本的 LICENSE；
- 本文对许可证的分类仅用于研究边界提示，不构成法律意见；
- Open WebUI、LobeHub 与 Dify 应称为“公开源码/源代码可用样本”，不应在没有进一步法务判断时统称为宽松开源；
- 公开源码证明“这种实现存在”，不能证明其来自充分用户研究，也不能反推出项目团队的设计动机；
- OpenAI、Gemini、Claude、Kimi 的商业产品体验仍应以其当前产品界面和官方文档单独研究；这些仓库只能补充实现证据，不能替代商业产品案例。

---

## 9. 最终取舍建议

如果只建立一条最小而可靠的参考链：

1. 用 **assistant-ui** 建立 headless primitive 和 runtime 思维；
2. 用 **Vercel Chatbot** 学习 typed stream、tool approval 和 artifact channel；
3. 用 **LibreChat** 校验完整产品中的恢复、分支、文件和审批复杂度；
4. 用 **Hugging Face Chat UI** 校验 stop race、reattach 与消息树；
5. 用 **AnythingLLM** 补足 RAG/workspace/引用；
6. 用 **LobeHub** 补足跨会话 agent approval 与 policy；
7. 用 **Dify** 补足 workflow run / node run / log；
8. 用 **Open WebUI** 补足多模型、上下文附件和不可信产物预览。

真正值得复用的优先顺序应是：

> 状态语义与安全边界 → 领域对象与事件契约 → headless 交互原语 → 产品信息架构 → 视觉表达 → 具体代码。

这能避免把某个热门项目的局部界面当作普遍答案，也能让设计、交互、心智模型和前端工程落在同一套可验证结构中。
