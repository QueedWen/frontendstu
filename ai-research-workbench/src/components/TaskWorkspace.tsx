import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  Check,
  Circle,
  FileText,
  FolderKanban,
  Globe2,
  LockKeyhole,
  Paperclip,
  Pause,
  Play,
  Send,
  ShieldCheck,
  Square,
  X,
} from "lucide-react";
import { useRef, useState, type Dispatch } from "react";
import { SCENARIOS } from "../data";
import type {
  ContextItem,
  PlanStep,
  WorkbenchAction,
  WorkbenchState,
} from "../types";

interface TaskWorkspaceProps {
  state: WorkbenchState;
  dispatch: Dispatch<WorkbenchAction>;
}

function ContextIcon({ kind }: { kind: ContextItem["kind"] }) {
  if (kind === "website") return <Globe2 size={15} aria-hidden="true" />;
  if (kind === "project")
    return <FolderKanban size={15} aria-hidden="true" />;
  if (kind === "memory")
    return <BrainCircuit size={15} aria-hidden="true" />;
  return <FileText size={15} aria-hidden="true" />;
}

function StepIcon({ step }: { step: PlanStep }) {
  if (step.status === "completed") {
    return <Check size={14} aria-hidden="true" />;
  }
  if (step.status === "warning") {
    return <AlertTriangle size={14} aria-hidden="true" />;
  }
  if (step.status === "paused") {
    return <Pause size={13} aria-hidden="true" />;
  }
  return <Circle size={10} aria-hidden="true" />;
}

function statusCopy(status: WorkbenchState["runStatus"]) {
  const map: Record<
    WorkbenchState["runStatus"],
    { eyebrow: string; title: string; description: string }
  > = {
    awaiting_review: {
      eyebrow: "PLAN READY",
      title: "计划等待你的审核",
      description:
        "确认研究边界、上下文和交付物后再开始。这个动作不会授权未知的外部写操作。",
    },
    running: {
      eyebrow: "RUNNING",
      title: "研究正在执行",
      description:
        "页面可以离开；任务由模拟服务端 Run 持续负责，当前工作事实会记录在活动账本。",
    },
    awaiting_approval: {
      eyebrow: "NEEDS YOUR DECISION",
      title: "一项只读访问等待批准",
      description:
        "Run 已暂停在明确的权限边界。拒绝不会丢失已完成的公开来源研究。",
    },
    finalizing: {
      eyebrow: "FINALIZING",
      title: "正在核验并整理报告",
      description:
        "内容已经可预览，但完成和保存仍是两个不同状态。",
    },
    completed: {
      eyebrow: "COMPLETE",
      title: "研究已完成",
      description:
        "来源已经关联到主要发现。请在右侧审阅报告并保存正式版本。",
    },
    partial: {
      eyebrow: "PARTIAL RESULT",
      title: "已有可用结果，但证据不完整",
      description:
        "成功内容已保留；无法访问的来源与影响已经写入报告限制。",
    },
    cancelled: {
      eyebrow: "STOPPED",
      title: "Run 已停止，已有内容得到保留",
      description:
        "停止不会撤销已经完成的读取。你可以从第一个未完成步骤恢复。",
    },
  };
  return map[status];
}

export function TaskWorkspace({ state, dispatch }: TaskWorkspaceProps) {
  const [followUp, setFollowUp] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const completedSteps = state.plan.filter((step) =>
    ["completed", "warning"].includes(step.status),
  ).length;
  const progress = Math.round((completedSteps / state.plan.length) * 100);
  const copy = statusCopy(state.runStatus);
  const isActive =
    state.runStatus === "running" || state.runStatus === "finalizing";
  const canChangeContext = state.runStatus === "awaiting_review";

  const onFileSelect = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((file) => {
      dispatch({
        type: "ADD_CONTEXT",
        item: {
          id: `file-${file.name}-${file.lastModified}`,
          name: file.name,
          detail: `${Math.max(1, Math.round(file.size / 1024))} KB · 本地模拟`,
          kind: "document",
          origin: "本轮添加",
          status: "ready",
        },
      });
    });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const submitFollowUp = (event: React.FormEvent) => {
    event.preventDefault();
    if (!followUp.trim()) return;
    dispatch({
      type: "SET_TOAST",
      message: "追问已记录。首版原型不会调用真实模型。",
    });
    setFollowUp("");
  };

  return (
    <main className="workspace" aria-label="研究任务">
      <header className="workspace-header">
        <div className="breadcrumb">
          <span>AI 产品体验研究</span>
          <span aria-hidden="true">/</span>
          <strong>{state.taskTitle}</strong>
        </div>
        <div className="header-controls">
          <label className="scenario-control">
            <span>演示场景</span>
            <select
              value={state.scenario}
              onChange={(event) =>
                dispatch({
                  type: "SET_SCENARIO",
                  scenario: event.target
                    .value as WorkbenchState["scenario"],
                })
              }
            >
              {SCENARIOS.map((scenario) => (
                <option key={scenario.id} value={scenario.id}>
                  {scenario.label}
                </option>
              ))}
            </select>
          </label>
          <span className="scope-badge">
            <LockKeyhole size={13} aria-hidden="true" />
            仅当前项目
          </span>
        </div>
      </header>

      {state.transport === "reconnecting" && (
        <div className="transport-banner" role="status">
          <span className="pulse-dot" aria-hidden="true" />
          <div>
            <strong>正在恢复连接</strong>
            <span>服务端 Run 仍在继续；不会重复已完成步骤。</span>
          </div>
        </div>
      )}

      <div className="workspace-scroll">
        <section className={`run-hero ${state.runStatus}`}>
          <div className="run-hero-top">
            <span className="eyebrow">{copy.eyebrow}</span>
            <span className="run-id">RUN · 7F2A</span>
          </div>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
          <div className="run-meta">
            <span>
              <BrainCircuit size={14} aria-hidden="true" />
              深度研究
            </span>
            <span>
              <FileText size={14} aria-hidden="true" />
              报告 Artifact
            </span>
            <span>
              <ShieldCheck size={14} aria-hidden="true" />
              公开来源优先
            </span>
          </div>

          {state.runStatus !== "awaiting_review" && (
            <div
              className="progress-track"
              aria-label={`研究完成 ${progress}%`}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
          )}
        </section>

        <section className="brief-card" aria-labelledby="research-goal-title">
          <div className="section-heading">
            <div>
              <span className="section-kicker">研究目标</span>
              <h2 id="research-goal-title">{state.taskTitle}</h2>
            </div>
            <span className="status-chip">{state.taskLabel}</span>
          </div>
          <p className="task-prompt">{state.taskPrompt}</p>
          <div className="completion-criteria">
            <span>完成标准</span>
            <ul>
              <li>统一维度比较</li>
              <li>主张级来源</li>
              <li>可编辑报告</li>
            </ul>
          </div>
        </section>

        <section className="context-card" aria-labelledby="context-title">
          <div className="section-heading compact">
            <div>
              <span className="section-kicker">CONTEXT RECEIPT</span>
              <h2 id="context-title">本轮上下文</h2>
            </div>
            <span className="context-count">{state.contexts.length} 项</span>
          </div>
          <p className="section-description">
            发送前显示计划使用的资料；运行后状态会变为“已使用”或“不可用”。
          </p>
          <div className="context-list">
            {state.contexts.map((item) => (
              <div className={`context-item ${item.status}`} key={item.id}>
                <span className="context-icon">
                  <ContextIcon kind={item.kind} />
                </span>
                <span className="context-copy">
                  <strong>{item.name}</strong>
                  <small>
                    {item.detail} · {item.origin}
                  </small>
                </span>
                <span className={`context-status ${item.status}`}>
                  {item.status === "ready" && "可用"}
                  {item.status === "used" && "已使用"}
                  {item.status === "restricted" && "需批准"}
                  {item.status === "unavailable" && "未使用"}
                </span>
                {canChangeContext && (
                  <button
                    className="icon-button subtle"
                    aria-label={`从本轮上下文移除 ${item.name}`}
                    onClick={() =>
                      dispatch({ type: "REMOVE_CONTEXT", id: item.id })
                    }
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </div>
          {canChangeContext && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={(event) => onFileSelect(event.target.files)}
                hidden
              />
              <button
                className="add-context-button"
                onClick={() => fileInputRef.current?.click()}
              >
                <Paperclip size={15} aria-hidden="true" />
                添加本地资料
                <span>只读取名称和大小</span>
              </button>
            </>
          )}
        </section>

        <section className="plan-card" aria-labelledby="plan-title">
          <div className="section-heading compact">
            <div>
              <span className="section-kicker">EXECUTION PLAN</span>
              <h2 id="plan-title">四步研究计划</h2>
            </div>
            <span className="estimate">约 3–5 分钟</span>
          </div>
          <ol className="plan-list">
            {state.plan.map((step) => (
              <li className={`plan-step ${step.status}`} key={step.id}>
                <span className="step-marker">
                  <StepIcon step={step} />
                </span>
                <span className="step-number">
                  {String(step.index).padStart(2, "0")}
                </span>
                <span className="step-copy">
                  <strong>{step.title}</strong>
                  <small>{step.description}</small>
                </span>
                <span className="step-state">
                  {step.status === "pending" && "待执行"}
                  {step.status === "active" && "正在执行"}
                  {step.status === "completed" && "已完成"}
                  {step.status === "warning" && "部分完成"}
                  {step.status === "paused" && "停止于此"}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {state.runStatus === "awaiting_approval" && (
          <section
            className="approval-card"
            aria-labelledby="approval-title"
          >
            <div className="approval-icon">
              <LockKeyhole size={19} aria-hidden="true" />
            </div>
            <div className="approval-content">
              <span className="section-kicker">ACTION APPROVAL</span>
              <h2 id="approval-title">允许本次读取受限项目资料？</h2>
              <p>
                比较阶段发现一份可能补充用户访谈证据的项目资料。访问是只读的，拒绝后研究仍会继续。
              </p>
              <dl className="approval-facts">
                <div>
                  <dt>执行身份</dt>
                  <dd>{state.approval.account}</dd>
                </div>
                <div>
                  <dt>目标</dt>
                  <dd>{state.approval.target}</dd>
                </div>
                <div>
                  <dt>范围</dt>
                  <dd>{state.approval.scope}</dd>
                </div>
                <div>
                  <dt>影响</dt>
                  <dd>读取，不修改、不分享</dd>
                </div>
              </dl>
              <div className="approval-actions">
                <button
                  className="secondary-button"
                  onClick={() =>
                    dispatch({
                      type: "RESOLVE_APPROVAL",
                      decision: "deny",
                    })
                  }
                >
                  拒绝并继续
                </button>
                <button
                  className="primary-button"
                  onClick={() =>
                    dispatch({
                      type: "RESOLVE_APPROVAL",
                      decision: "allow",
                    })
                  }
                >
                  <ShieldCheck size={16} aria-hidden="true" />
                  允许本次只读访问
                </button>
              </div>
            </div>
          </section>
        )}

        <section className="run-control-card" aria-label="Run 控制">
          <div className="run-control-copy">
            <span className={`run-state-dot ${state.runStatus}`} />
            <div>
              <strong>{state.taskLabel}</strong>
              <small>
                {isActive
                  ? "任务可在后台继续；活动和结果会被保留。"
                  : "所有状态均由本地事件模拟器驱动。"}
              </small>
            </div>
          </div>
          <div className="run-actions">
            {state.runStatus === "awaiting_review" && (
              <button
                className="primary-button"
                onClick={() => dispatch({ type: "START_RUN" })}
              >
                <Play size={16} fill="currentColor" aria-hidden="true" />
                批准计划并开始
              </button>
            )}
            {isActive && (
              <button
                className="danger-quiet-button"
                onClick={() => dispatch({ type: "STOP_RUN" })}
              >
                <Square size={14} fill="currentColor" aria-hidden="true" />
                停止 Run
              </button>
            )}
            {state.runStatus === "cancelled" && (
              <button
                className="primary-button"
                onClick={() => dispatch({ type: "RESUME_RUN" })}
              >
                <Play size={16} fill="currentColor" aria-hidden="true" />
                从保留位置恢复
              </button>
            )}
            {["completed", "partial"].includes(state.runStatus) && (
              <button
                className="primary-button"
                onClick={() => {
                  dispatch({ type: "SET_PANEL", panel: "artifact" });
                  dispatch({
                    type: "SET_MOBILE_SURFACE",
                    surface: "artifact",
                  });
                }}
              >
                审阅报告
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
      </div>

      <form className="composer" onSubmit={submitFollowUp}>
        <label className="sr-only" htmlFor="follow-up">
          继续研究
        </label>
        <button
          className="composer-tool"
          type="button"
          aria-label="添加上下文"
          onClick={() => fileInputRef.current?.click()}
          disabled={!canChangeContext}
        >
          <Paperclip size={17} aria-hidden="true" />
        </button>
        <input
          id="follow-up"
          value={followUp}
          onChange={(event) => setFollowUp(event.target.value)}
          placeholder={
            state.runStatus === "awaiting_review"
              ? "在开始前补充目标或限制…"
              : "继续追问，或要求修改报告…"
          }
        />
        <span className="composer-mode">
          <BrainCircuit size={14} aria-hidden="true" />
          深度研究
        </span>
        <button
          className="composer-send"
          type="submit"
          aria-label="发送追问"
          disabled={!followUp.trim()}
        >
          <Send size={16} aria-hidden="true" />
        </button>
      </form>
    </main>
  );
}
