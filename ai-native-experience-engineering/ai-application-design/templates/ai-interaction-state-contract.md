# AI 交互状态契约模板

> 为每条核心任务复制一份。此文档连接设计稿、领域类型、后端事件、组件、文案、遥测和测试。

## 0. 基本信息

| 字段 | 内容 |
|---|---|
| 任务 | `[填写]` |
| 模式 | `Ask / Research / Create / Act / Monitor` |
| Owner | `[填写]` |
| 状态 | `Draft / Approved / Implemented / Validated` |
| 相关规格 | `[链接]` |
| 风险等级 | `R0 / R1 / R2 / R3 / R4` |

## 1. 触发与完成

```text
触发：
用户目标：
前置条件：
完成标准：
终止条件：
超时：
是否后台：
```

## 2. 对象

| 对象 | ID | 何时创建 | 权威来源 | 何时终止 |
|---|---|---|---|---|
| Turn | `[填写]` | `[填写]` | Server | `[填写]` |
| Task | `[填写]` | `[填写]` | Server | `[填写]` |
| Run | `[填写]` | `[填写]` | Server | `[填写]` |
| ToolCall | `[填写]` | `[填写]` | Server | `[填写]` |
| Approval | `[填写]` | `[填写]` | Server | `[填写]` |
| Artifact | `[填写]` | `[填写]` | Server | `[填写]` |

## 3. 顶层状态图

```mermaid
stateDiagram-v2
    [*] --> created
    created --> queued
    queued --> running
    running --> awaiting_input
    running --> awaiting_approval
    awaiting_input --> running
    awaiting_approval --> running
    running --> finalizing
    finalizing --> succeeded
    running --> partial
    running --> failed
    running --> cancel_requested
    cancel_requested --> cancelled
```

按实际任务修改，不要保留不可达状态。

## 4. Run 状态表

| 状态 | 进入事件 | 服务端事实 | UI 文案 | 主要操作 | 次要操作 | 退出事件 | 持久化 | Live Region |
|---|---|---|---|---|---|---|---|---|
| `created` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` |
| `queued` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` |
| `running` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` |
| `awaiting_input` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` |
| `awaiting_approval` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` |
| `finalizing` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` |
| `succeeded` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | N/A | 是 | `[填写]` |
| `partial` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | 恢复 | 是 | `[填写]` |
| `failed` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | 重试 | 是 | `[填写]` |
| `cancel_requested` | `[填写]` | `[填写]` | `[填写]` | 查看活动 | `[填写]` | `[填写]` | 是 | `[填写]` |
| `cancelled` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | 恢复 | 是 | `[填写]` |

## 5. 并行状态

### 5.1 Composer

```text
empty → composing → validating → ready → submitting → submitted
                     └────────→ invalid
submitting → submit_failed → ready
```

项目差异：

```text
[填写]
```

### 5.2 Attachment

```text
selected → validating → uploading → processing → ready
              └─────────────→ failed
ready → removing → removed
```

项目差异：

```text
[填写]
```

### 5.3 Transport

| Transport | Run | UI |
|---|---|---|
| connecting | queued / running | `[填写]` |
| open | running | `[填写]` |
| reconnecting | running / unknown | `[填写]` |
| detached | running | `[填写]` |
| closed | terminal | `[填写]` |
| error | unknown | `[填写]` |

### 5.4 Artifact

```text
generating → ready → dirty → saving → saved
                         └→ conflict / save_failed
```

项目差异：

```text
[填写]
```

## 6. Step

| Step | 用户可见标签 | 可核验完成事实 | 失败 | 可跳过 | 恢复 |
|---|---|---|---|---|---|
| `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[是/否]` | `[填写]` |

禁止显示的私密 / 不可核验信息：

- `[填写]`

## 7. ToolCall

| ToolCall | 操作 | 目标 | 读 / 写 | 状态 | Approval | Transaction |
|---|---|---|---|---|---|---|
| `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` |

### 状态

```text
proposed
→ permission_check
→ approval_required / ready
→ executing
→ returned
→ validated
→ committed
```

失败 / 拒绝 / 取消路径：

```text
[填写]
```

## 8. Approval

```text
主体：
账户：
动作：
目标：
参数：
风险：
允许选项：
拒绝：
编辑：
参数摘要：
过期条件：
执行确认：
```

### 竞态

- `[ ]` 另一设备已决定；
- `[ ]` 账户改变；
- `[ ]` 参数改变；
- `[ ]` 权限撤销；
- `[ ]` Approval 过期；
- `[ ]` 双击 / 重放；
- `[ ]` Run 已停止；
- `[ ]` Tool 已因其他策略执行。

每种处理：

```text
[填写]
```

## 9. Stop 语义

| 动作 | 前端 | 服务端 | 已生成内容 | 已执行动作 | 最终状态 |
|---|---|---|---|---|---|
| Detach | `[填写]` | Run 继续 | 保留 | 继续 / 按策略 | running |
| Cancel transport | `[填写]` | 不保证停止 | 保留 | 可能继续 | unknown |
| Stop Run | `[填写]` | 幂等停止 | 标记不完整 | 不自动撤销 | cancelled / partial |

### Stop 协议

```text
endpoint：
runId：
clientSeenSeq：
幂等键：
超时：
状态查询：
无法取消工具：
最终文本边界：
```

## 10. 错误

| 错误代码 | 发生阶段 | 用户文案 | 保留内容 | 推荐动作 | 重试范围 | 重复风险 |
|---|---|---|---|---|---|---|
| `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` | `[填写]` |

错误文案遵循：

```text
发生了什么
→ 保留了什么
→ 外部世界发生了什么
→ 下一步会怎样
```

## 11. 恢复

| 恢复类型 | 触发 | Checkpoint | 新 Run | 保留 | 安全条件 |
|---|---|---|---|---|---|
| 传输恢复 | `[填写]` | Seq | 否 | 事件 | 去重 |
| Step Retry | `[填写]` | Step | `[填写]` | 成功步骤 | 幂等 |
| Run Retry | `[填写]` | Context snapshot | 是 | 旧 Run | 新 attempt |
| Resume | `[填写]` | Checkpoint | 是 / 否 | `[填写]` | `[填写]` |
| Manual | `[填写]` | N/A | `[填写]` | `[填写]` | `[填写]` |

## 12. 事件合同

| 事件 | 必需字段 | 处理 | 可重复 | 乱序策略 | UI |
|---|---|---|---|---|---|
| `run.accepted` | runId, seq | `[填写]` | 是 | `[填写]` | `[填写]` |
| `run.started` | runId, seq | `[填写]` | 是 | `[填写]` | `[填写]` |
| `step.started` | stepId, seq | `[填写]` | 是 | `[填写]` | `[填写]` |
| `message.text.delta` | blockId, delta, seq | `[填写]` | 是 | 缓冲 / 快照 | `[填写]` |
| `approval.required` | approval, seq | `[填写]` | 是 | `[填写]` | `[填写]` |
| `tool.call.committed` | transaction, seq | `[填写]` | 是 | `[填写]` | `[填写]` |
| `artifact.patch` | baseVersion, patch, seq | `[填写]` | 是 | 冲突 | `[填写]` |
| `run.partial` | summary, seq | `[填写]` | 是 | `[填写]` | `[填写]` |
| `run.completed` | summary, seq | `[填写]` | 是 | 冲刷 delta | `[填写]` |
| `run.failed` | public error, seq | `[填写]` | 是 | `[填写]` | `[填写]` |

## 13. 组件映射

| 状态 / 对象 | Primitive | Product Component | 设计稿 | Story / Fixture |
|---|---|---|---|---|
| Run | RunStatus | `[填写]` | `[链接]` | `[链接]` |
| Step | Step | `[填写]` | `[链接]` | `[链接]` |
| ToolCall | ToolCall | `[填写]` | `[链接]` | `[链接]` |
| Approval | Approval | `[填写]` | `[链接]` | `[链接]` |
| Artifact | Artifact | `[填写]` | `[链接]` | `[链接]` |

## 14. 焦点与播报

| 变化 | 焦点 | 播报 | 自动滚动 |
|---|---|---|---|
| Run 开始 | 保留 Composer / 结果区策略 | `[填写]` | 仅在底部 |
| 新稳定内容 | 不移动 | 节流 | 用户脱离后停止 |
| Approval 到达 | 提示，可跳转 | “有动作等待批准” | 不强制 |
| Artifact 打开 | 标题 | `[填写]` | 独立 |
| 错误 | 相关区域 | `[填写]` | `[填写]` |
| 完成 | 不抢焦点 | 摘要 | `[填写]` |

## 15. 遥测

| 事件 | 时机 | 字段 | 不记录 |
|---|---|---|---|
| `[填写]` | `[填写]` | run mode, latency, status | prompt / sensitive content |

## 16. 测试

### Domain

- `[ ]` 合法转换；
- `[ ]` 非法转换拒绝；
- `[ ]` terminal 不回到 running；
- `[ ]` partial 保留成功项；
- `[ ]` Approval 参数摘要变化。

### Protocol

- `[ ]` 重复事件；
- `[ ]` 丢失事件；
- `[ ]` 乱序；
- `[ ]` 重连；
- `[ ]` 未知 schema；
- `[ ]` terminal 前迟到 delta；
- `[ ]` Stop race。

### UI

- `[ ]` 所有状态 Story；
- `[ ]` 低 / 高延迟；
- `[ ]` 长文本和长文件名；
- `[ ]` 空、一个、多个 ToolCall；
- `[ ]` Approval 过期 / 他处处理；
- `[ ]` Artifact conflict；
- `[ ]` 移动键盘；
- `[ ]` RTL / 中英文混排（若适用）。

### Accessibility

- `[ ]` 键盘；
- `[ ]` NVDA / VoiceOver；
- `[ ]` Live Region；
- `[ ]` 焦点返回；
- `[ ]` 200% / 400%；
- `[ ]` 强制色彩；
- `[ ]` 减少动画；
- `[ ]` 图标名称。

### Security

- `[ ]` Prompt Injection；
- `[ ]` XSS / 恶意 Markdown；
- `[ ]` Artifact sandbox；
- `[ ]` Approval 重放；
- `[ ]` 越权对象；
- `[ ]` URL / 文件校验；
- `[ ]` 日志脱敏；
- `[ ]` 分享权限过滤。

## 17. 验收签字

| 角色 | 姓名 | 结论 | 日期 |
|---|---|---|---|
| Product | `[填写]` | `[填写]` | `[填写]` |
| Design | `[填写]` | `[填写]` | `[填写]` |
| Frontend | `[填写]` | `[填写]` | `[填写]` |
| Backend | `[填写]` | `[填写]` | `[填写]` |
| Security / Privacy | `[填写]` | `[填写]` | `[填写]` |
| Accessibility | `[填写]` | `[填写]` | `[填写]` |
