# 公开源码实现参考地图

> 基准日期：2026-07-29。完整代码证据、固定提交和文件链接见 [公开源码研究](../research-notes/open-source.md)。  
> “公开源码”不自动等于 OSI 开源或可自由商用；使用前必须针对目标版本重新核验许可证。

## 1. 八个样本的角色

| 项目 | 最适合研究 | 不应直接推定 | 许可证快照 |
|---|---|---|---|
| [Vercel Chatbot](https://github.com/vercel/chatbot) | typed stream、tool approval、Artifact channel | 完整企业 IA 与长期任务治理 | Apache-2.0 |
| [LibreChat](https://github.com/danny-avila/LibreChat) | 可恢复 SSE、消息树、审批、文件、多模型 | 局部组件可脱离复杂兼容层直接复制 | MIT |
| [assistant-ui](https://github.com/assistant-ui/assistant-ui) | headless primitives、runtime、auto-scroll、branch | 使用组件库就自动获得完整 UX / a11y | MIT |
| [Open WebUI](https://github.com/open-webui/open-webui) | 多模型、上下文引用、消息树、Artifact 沙箱 | 完整动作审批；自由去品牌 / 商用分发 | 自定义许可，含品牌限制 |
| [LobeHub](https://github.com/lobehub/lobehub) | 全局审批队列、自治策略、模型能力与权限 | 可按标准 Apache 任意衍生或分发 | Community License，含额外条件 |
| [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) | Workspace、RAG、引用、澄清状态 | Retry 模式天然适合版本化产品 | MIT |
| [Dify](https://github.com/langgenius/dify) | Workflow / Node Run、暂停、部分成功、日志 | 修改版许可等于标准 Apache-2.0 | 修改版 Apache，含额外条件 |
| [Hugging Face Chat UI](https://github.com/huggingface/chat-ui) | 分布式 Stop、reattach、消息树、Artifact protocol | 已有完整 Tool Approval 与任务级 a11y | Apache-2.0 |

## 2. 按设计问题选择参考

| 设计问题 | 第一参考 | 交叉验证 | 需要吸收的语义 |
|---|---|---|---|
| 类型化流 | Vercel Chatbot | assistant-ui | 文本、工具、审批、Artifact、终态是不同事件 |
| 消息分支 | LibreChat | Open WebUI、HF Chat UI | 编辑 / Retry 创建 sibling，不覆盖旧历史 |
| Stop 与恢复 | HF Chat UI | LibreChat | Detach、Cancel transport、Stop run 分离 |
| Tool Approval | LibreChat | assistant-ui、LobeHub、Vercel | 参数、策略、过期、批量、全局待办 |
| Artifact | Vercel Chatbot | HF Chat UI、Open WebUI | ID、版本、dirty、patch、沙箱 |
| RAG 与引用 | AnythingLLM | LibreChat、Open WebUI | Workspace、摄取状态、片段来源 |
| 模型选择 | LobeHub | LibreChat、Open WebUI、HF Chat UI | capability、policy、作用域、可选性 |
| 工作流运行 | Dify | LobeHub | Definition、Run、NodeRun、partial success |
| 基础原语 | assistant-ui | 完整产品样本 | 状态 / 行为与视觉分离 |
| 多模型对照 | Open WebUI | LibreChat | 并发候选、停止范围、成本与分组 |

## 3. 最值得复用的不是 CSS

优先级：

```text
状态语义与安全边界
→ 领域对象与事件协议
→ Headless 交互原语
→ 产品信息架构
→ 视觉表达
→ 具体代码
```

### 3.1 状态语义

优先研究：

- Run 与 Transport 分离；
- ToolCall 和 Transaction 分离；
- Approval 正常终态；
- Artifact `streaming / dirty / saving / conflict`；
- Message branch；
- Partial success；
- File `uploaded / processing / indexed`。

### 3.2 协议

优先研究：

- run ID；
- 单调事件序号；
- typed event；
- 恢复游标；
- 幂等 submit / stop / external action；
- 事件冲刷；
- 多实例停止；
- 服务端终态。

### 3.3 原语

可以抽象为：

```text
Thread
Message
BranchPicker
Composer
Attachment
RunControl
Step
ToolCall
Approval
Artifact
Citation
Viewport
```

原语只负责状态和行为，不应把某个参考项目的品牌视觉或信息架构一并复制。

## 4. 固定提交使用原则

研究笔记固定到下列快照：

| 项目 | 固定短 SHA |
|---|---|
| Vercel Chatbot | `c2f8235e` |
| LibreChat | `f7bc50ae` |
| assistant-ui | `936c52c4` |
| Open WebUI | `01f4282f` |
| LobeHub | `4edba1b7` |
| AnythingLLM | `024acdb7` |
| Dify | `e604fad6` |
| Hugging Face Chat UI | `a472271b` |

使用固定提交的原因：

- 默认分支会变化；
- 当前代码和研究结论需要对应；
- 许可证可能变化；
- 文件路径和 API 会重构；
- 便于复现和审计。

真正采用时：

1. 确认目标依赖版本；
2. 阅读该版本 LICENSE 和 NOTICE；
3. 检查许可证是否传递到子包；
4. 记录复制、修改或仅参考；
5. 检查依赖和资源的单独许可；
6. 进行安全和维护评估；
7. 不以本文替代法律意见。

## 5. 许可分类

### 宽松许可样本

- Vercel Chatbot：Apache-2.0；
- LibreChat：MIT；
- assistant-ui：MIT；
- AnythingLLM：MIT；
- Hugging Face Chat UI：Apache-2.0。

仍需遵守版权声明、NOTICE、专利条款和依赖许可。

### 带额外限制的公开源码样本

- Open WebUI：自定义许可证，含品牌限制；
- LobeHub：Community License，衍生开发 / 分发存在额外商业条件；
- Dify：修改版 Apache-2.0，多租户、品牌或其他场景有额外条件。

【建议】文档中称其为“公开源码”或“source-available 样本”，不要未经法务判断统一称为宽松开源。

## 6. 参考链

### 最小聊天内核

1. assistant-ui：交互原语；
2. Vercel Chatbot：事件与 Artifact；
3. LibreChat：真实产品复杂度；
4. HF Chat UI：分布式 Stop 与恢复。

### RAG 产品

在最小内核上增加：

1. AnythingLLM：Workspace 和 Citation；
2. LibreChat：文件与向量状态；
3. Open WebUI：多类型 ContextRef。

### Agent 产品

在最小内核上增加：

1. LobeHub：全局审批和自治策略；
2. LibreChat：审批卡与批量状态；
3. Dify：长 Run、节点与日志；
4. Vercel Chatbot：ToolCall 类型化事件。

### Artifact 产品

在最小内核上增加：

1. Vercel Chatbot：Artifact registry 与状态；
2. HF Chat UI：流式版本协议；
3. Open WebUI：不可信预览；
4. 商业产品案例：验证真实信息架构与用户语言。

## 7. 代码借鉴清单

借鉴前逐项回答：

- 这段代码解决的用户问题是什么？
- 所依赖的 Domain / Runtime / Provider 是什么？
- 状态是否完整，还是 Demo 路径？
- 错误、权限和恢复是否存在？
- 是否有服务端配套？
- 是否支持多标签页和多实例？
- 是否通过真实无障碍测试？
- 是否安全渲染不可信内容？
- 当前许可证允许目标用法吗？
- 将来升级和维护由谁负责？

## 8. 常见错误

- 复制漂亮的 Message 组件，却没有 Run；
- 复制 Stop 按钮，只调用 AbortController；
- 复制 Approval 卡，服务端没有参数绑定和策略；
- 复制 Artifact 面板，内容没有 ID 和版本；
- 复制模型选择器，发送端不做能力校验；
- 复制 Citation 样式，却没有 Claim 与 Source 关系；
- 复制 RAG 上传，上传完成却没有索引状态；
- 复制自动滚动，用户上滚仍被拉回；
- 复制源码却忽略品牌、商用或多租户限制；
- 把仓库星标和活跃提交当作体验质量证明。

## 9. 推荐的本地抽象

不要让业务直接依赖任一参考项目的消息结构。建立自己的接口：

```ts
interface AIExperienceAdapter {
  submit(input: SubmitTurnInput): Promise<RunReceipt>;
  attach(runId: string, afterSeq?: number): AsyncIterable<RunEvent>;
  stop(runId: string, atSeq: number): Promise<StopReceipt>;
  decide(approvalId: string, decision: ApprovalDecision): Promise<void>;
  saveArtifact(input: SaveArtifactInput): Promise<ArtifactVersion>;
}
```

在适配器之外，页面只消费本方法论中的 Domain 对象和状态。这让团队能够：

- 更换模型 SDK；
- 同时支持多个 Provider；
- 独立测试 UI；
- 保留一致的权限与恢复；
- 控制升级和许可证影响。

## 10. 采用判定

只有在以下条件成立后，参考实现才可以进入生产方案：

- 目标任务与参考模式相符；
- 状态和失败路径经过实际运行；
- 服务端协议可支持；
- 安全边界经过评审；
- 无障碍完成任务级验证；
- 性能在目标数据量下成立；
- 许可证与依赖已核验；
- 团队有能力维护；
- 已记录与原项目的差异；
- 不把参考截图当作用户验证。
