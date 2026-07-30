# 知迹状态契约

## Run

```text
awaiting_review
→ running
→ awaiting_approval
→ running
→ finalizing
→ completed / partial

running → cancelling → cancelled
cancelled → running
```

| 状态 | 用户看见 | 可用操作 |
|---|---|---|
| `awaiting_review` | 研究目标、上下文与四步计划 | 调整范围、批准开始 |
| `running` | 当前阶段、来源和活动事实 | Stop、转到报告 |
| `awaiting_approval` | 账户、目标、范围和风险 | 允许本次、拒绝 |
| `finalizing` | 正在核验和保存 | 查看已有报告 |
| `completed` | 完整报告和来源 | 编辑、保存、导出、分享 |
| `partial` | 已完成与失败边界 | 保存现有结果、重新研究 |
| `cancelled` | 已保留内容和停止边界 | 从未完成步骤恢复 |

## Step

```text
pending → active → completed
                 ├→ warning
                 └→ paused
```

步骤只展示可核验事实：

1. 确认范围；
2. 收集来源；
3. 建立比较；
4. 形成报告。

## Transport

```text
open → reconnecting → open
```

`reconnecting` 不改变 Run 状态。界面不得把连接问题显示为任务失败。

## Approval

```text
idle → pending → approved / denied
```

批准绑定：

- 研究任务；
- 受限资料集合；
- 只读能力；
- 当前项目；
- 本次 Run。

## Artifact

```text
empty → generating → ready
ready → dirty → saving → saved
generating → incomplete
generating → partial
```

`visible ≠ saved`。编辑报告后必须显式保存版本。

## 模拟事件

```ts
type ResearchEvent =
  | { type: "run.started" }
  | { type: "transport.reconnecting" }
  | { type: "transport.restored" }
  | { type: "step.completed"; stepId: string }
  | { type: "source.discovered"; sourceId: string }
  | { type: "approval.required" }
  | { type: "approval.resolved"; decision: "allow" | "deny" }
  | { type: "artifact.updated"; phase: number }
  | { type: "run.completed" }
  | { type: "run.partial" }
  | { type: "run.cancelled" };
```

本原型在浏览器内模拟这些事件；生产实现必须由服务端提供稳定 Run ID、事件序号、幂等 Stop 和恢复游标。
