import {
  GENERATED_FINDINGS,
  SOURCE_CATALOGUE,
  contextsForScenario,
  createNewTaskState,
} from "./data";
import type {
  ActivityItem,
  ArtifactState,
  PlanStep,
  ResearchSource,
  WorkbenchAction,
  WorkbenchState,
} from "./types";

function timeNow() {
  return new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function activity(
  id: string,
  title: string,
  detail: string,
  tone: ActivityItem["tone"] = "neutral",
): ActivityItem {
  return { id, time: timeNow(), title, detail, tone };
}

function setNextStepActive(plan: PlanStep[], afterIndex: number): PlanStep[] {
  return plan.map((step, index) =>
    index === afterIndex + 1 ? { ...step, status: "active" } : step,
  );
}

function updateArtifactForPhase(
  artifact: ArtifactState,
  phase: number,
): ArtifactState {
  const summaries = [
    "",
    "本次研究使用统一维度比较四款产品，并以公开页面、官方资料和固定提交源码作为证据。",
    "四款产品都已超出单一聊天框，但对复杂性的放置方式不同；工程实现则共同要求 Run、ToolCall 与 Artifact 分离。",
    "产品差异首先体现为心智模型和对象关系，其次才是视觉风格。可实现框架必须同时处理上下文、执行、权限和恢复。",
    "成熟 AI 前端应沿着意图、上下文、能力、计划、授权、执行、产物、核验和恢复建立完整契约。",
  ];

  return {
    ...artifact,
    status: "generating",
    summary: summaries[Math.min(phase, summaries.length - 1)],
    findings: GENERATED_FINDINGS.slice(0, Math.max(0, phase - 1)),
  };
}

function markSources(
  scenario: WorkbenchState["scenario"],
): ResearchSource[] {
  return SOURCE_CATALOGUE.map((source, index) => {
    if (scenario === "partial" && index === 3) {
      return {
        ...source,
        status: "unavailable",
        claimCount: 0,
      };
    }
    return {
      ...source,
      status: "used",
      claimCount: Math.max(1, 4 - (index % 3)),
    };
  });
}

function startRun(state: WorkbenchState): WorkbenchState {
  const plan = state.plan.map((step, index) => ({
    ...step,
    status: index === 0 ? ("active" as const) : ("pending" as const),
  }));

  return {
    ...state,
    runStatus: "running",
    taskLabel: "正在研究 · 阶段 1/4",
    plan,
    artifact: {
      ...state.artifact,
      status: "generating",
      version: 0,
      lastSaved: "生成中，尚未保存",
      summary: "",
      findings: [],
      limitations: [],
    },
    sources: SOURCE_CATALOGUE.map((source) => ({ ...source })),
    activity: [
      activity(
        `run-start-${Date.now()}`,
        "研究任务已开始",
        "服务端已接受 Run；你可以离开当前工作面。",
        "success",
      ),
      ...state.activity,
    ],
  };
}

function advanceRun(state: WorkbenchState): WorkbenchState {
  if (state.transport === "reconnecting") {
    return {
      ...state,
      transport: "open",
      reconnectHandled: true,
      activity: [
        activity(
          `transport-restored-${Date.now()}`,
          "连接已恢复",
          "从事件游标继续，没有重复执行任务。",
          "success",
        ),
        ...state.activity,
      ],
    };
  }

  if (state.runStatus === "finalizing") {
    const isPartial =
      state.scenario === "partial" || state.approval.status === "denied";
    const limitations = isPartial
      ? [
          state.approval.status === "denied"
            ? "受限项目资料未获授权，报告仅使用公开与项目内已有资料。"
            : "Kimi 功能页在本轮暂时不可访问，对应结论由其他官方资料交叉验证。",
        ]
      : [
          "本报告基于公开证据，不代表被研究团队的内部设计意图。",
        ];

    return {
      ...state,
      runStatus: isPartial ? "partial" : "completed",
      taskLabel: isPartial ? "部分完成 · 可保存" : "已完成 · 6 个来源",
      artifact: {
        ...state.artifact,
        status: isPartial ? "partial" : "ready",
        summary:
          "成熟 AI 前端应沿着意图、上下文、能力、计划、授权、执行、产物、核验和恢复建立完整契约。产品的视觉策略应服务于这一对象与状态结构。",
        findings: GENERATED_FINDINGS,
        limitations,
        lastSaved: "尚未保存这一版本",
      },
      activity: [
        activity(
          `run-finish-${Date.now()}`,
          isPartial ? "研究以部分结果结束" : "研究已完成",
          isPartial
            ? "成功内容已保留，证据缺口已写入报告。"
            : "6 个来源已核验，报告等待你的审阅和保存。",
          isPartial ? "warning" : "success",
        ),
        ...state.activity,
      ],
      panel: "artifact",
    };
  }

  if (state.runStatus !== "running") {
    return state;
  }

  const activeIndex = state.plan.findIndex((step) => step.status === "active");
  if (activeIndex < 0) {
    return { ...state, runStatus: "finalizing" };
  }

  if (
    state.scenario === "reconnect" &&
    activeIndex === 1 &&
    !state.reconnectHandled
  ) {
    return {
      ...state,
      transport: "reconnecting",
      activity: [
        activity(
          `transport-lost-${Date.now()}`,
          "正在重新连接",
          "浏览器连接中断；服务端 Run 仍在继续。",
          "warning",
        ),
        ...state.activity,
      ],
    };
  }

  const completedStep = state.plan[activeIndex];
  const warning =
    state.scenario === "partial" && completedStep.id === "collect";
  let plan = state.plan.map((step, index) =>
    index === activeIndex
      ? { ...step, status: warning ? ("warning" as const) : ("completed" as const) }
      : step,
  );

  const nextIndex = activeIndex + 1;
  const hasNext = nextIndex < plan.length;
  const phase = activeIndex + 1;
  const nextArtifact = updateArtifactForPhase(state.artifact, phase);
  const nextSources =
    completedStep.id === "collect"
      ? markSources(state.scenario)
      : state.sources;
  const usedContexts =
    completedStep.id === "collect"
      ? state.contexts.map((item) =>
          item.status === "ready" ? { ...item, status: "used" as const } : item,
        )
      : state.contexts;

  if (
    state.scenario === "approval" &&
    completedStep.id === "collect" &&
    state.approval.status === "idle"
  ) {
    return {
      ...state,
      runStatus: "awaiting_approval",
      taskLabel: "等待你批准 · 只读访问",
      plan,
      sources: nextSources,
      contexts: usedContexts,
      artifact: nextArtifact,
      approval: { ...state.approval, status: "pending" },
      activity: [
        activity(
          `approval-required-${Date.now()}`,
          "需要你的决定",
          "在比较阶段前，请决定是否读取受限项目资料。",
          "warning",
        ),
        activity(
          `step-${completedStep.id}-${Date.now()}`,
          warning ? "来源收集部分完成" : completedStep.title,
          warning
            ? "5 个来源可用，1 个来源暂时不可访问。"
            : completedStep.description,
          warning ? "warning" : "success",
        ),
        ...state.activity,
      ],
    };
  }

  if (hasNext) {
    plan = setNextStepActive(plan, activeIndex);
  }

  return {
    ...state,
    runStatus: hasNext ? "running" : "finalizing",
    taskLabel: hasNext
      ? `正在研究 · 阶段 ${nextIndex + 1}/4`
      : "正在核验并整理报告",
    plan,
    sources: nextSources,
    contexts: usedContexts,
    artifact: nextArtifact,
    activity: [
      activity(
        `step-${completedStep.id}-${Date.now()}`,
        warning ? "来源收集部分完成" : completedStep.title,
        warning
          ? "5 个来源可用，1 个来源暂时不可访问。"
          : completedStep.description,
        warning ? "warning" : "success",
      ),
      ...state.activity,
    ],
  };
}

export function workbenchReducer(
  state: WorkbenchState,
  action: WorkbenchAction,
): WorkbenchState {
  switch (action.type) {
    case "LOAD_TASK":
      return action.payload;

    case "SET_SCENARIO":
      if (
        state.runStatus === "running" ||
        state.runStatus === "finalizing" ||
        state.runStatus === "awaiting_approval"
      ) {
        return {
          ...state,
          toast: "运行期间不能切换演示场景。",
        };
      }
      return {
        ...state,
        scenario: action.scenario,
        contexts: contextsForScenario(action.scenario, state.contexts),
        approval: { ...state.approval, status: "idle" },
        reconnectHandled: false,
        toast: null,
      };

    case "START_RUN":
      return startRun(state);

    case "ADVANCE_RUN":
      return advanceRun(state);

    case "STOP_RUN": {
      const plan = state.plan.map((step) =>
        step.status === "active"
          ? { ...step, status: "paused" as const }
          : step,
      );
      return {
        ...state,
        runStatus: "cancelled",
        taskLabel: "已停止 · 内容已保留",
        plan,
        artifact: {
          ...state.artifact,
          status: "incomplete",
          lastSaved: "未完整，尚未保存",
        },
        activity: [
          activity(
            `run-stopped-${Date.now()}`,
            "Run 已停止",
            "已完成步骤和生成内容得到保留；没有撤销已有读取。",
            "danger",
          ),
          ...state.activity,
        ],
      };
    }

    case "RESUME_RUN": {
      const pausedIndex = state.plan.findIndex(
        (step) => step.status === "paused",
      );
      const pendingIndex = state.plan.findIndex(
        (step) => step.status === "pending",
      );
      const targetIndex = pausedIndex >= 0 ? pausedIndex : pendingIndex;
      const plan = state.plan.map((step, index) =>
        index === targetIndex ? { ...step, status: "active" as const } : step,
      );
      return {
        ...state,
        runStatus: "running",
        taskLabel: `已恢复 · 阶段 ${targetIndex + 1}/4`,
        plan,
        artifact: { ...state.artifact, status: "generating" },
        activity: [
          activity(
            `run-resumed-${Date.now()}`,
            "从保留位置恢复",
            "使用同一上下文快照，从首个未完成步骤继续。",
            "success",
          ),
          ...state.activity,
        ],
      };
    }

    case "RESOLVE_APPROVAL": {
      const approved = action.decision === "allow";
      const nextIndex = state.plan.findIndex(
        (step) => step.status === "pending",
      );
      const plan = state.plan.map((step, index) =>
        index === nextIndex ? { ...step, status: "active" as const } : step,
      );
      const contexts = state.contexts.map((item) =>
        item.status === "restricted"
          ? { ...item, status: approved ? ("used" as const) : ("unavailable" as const) }
          : item,
      );

      return {
        ...state,
        runStatus: "running",
        taskLabel: `正在研究 · 阶段 ${nextIndex + 1}/4`,
        plan,
        contexts,
        approval: {
          ...state.approval,
          status: approved ? "approved" : "denied",
        },
        activity: [
          activity(
            `approval-${action.decision}-${Date.now()}`,
            approved ? "已允许本次只读访问" : "已拒绝访问",
            approved
              ? "授权仅绑定当前 Run 和指定项目资料。"
              : "研究将使用其余来源继续，并记录证据缺口。",
            approved ? "success" : "warning",
          ),
          ...state.activity,
        ],
      };
    }

    case "ADD_CONTEXT":
      return {
        ...state,
        contexts: [...state.contexts, action.item],
        toast: `${action.item.name} 已加入本轮上下文。`,
      };

    case "REMOVE_CONTEXT":
      return {
        ...state,
        contexts: state.contexts.filter((item) => item.id !== action.id),
      };

    case "SET_PANEL":
      return { ...state, panel: action.panel };

    case "SET_MOBILE_SURFACE":
      return { ...state, mobileSurface: action.surface };

    case "EDIT_ARTIFACT":
      return {
        ...state,
        artifact: {
          ...state.artifact,
          draftText: action.value,
          status: "dirty",
          lastSaved: "有未保存修改",
        },
      };

    case "SAVE_ARTIFACT":
      return {
        ...state,
        artifact: {
          ...state.artifact,
          status: "saving",
          lastSaved: "正在保存新版本…",
        },
      };

    case "SAVE_ARTIFACT_DONE":
      return {
        ...state,
        artifact: {
          ...state.artifact,
          status: "saved",
          version: Math.max(1, state.artifact.version + 1),
          lastSaved: `${timeNow()} 已保存`,
        },
        toast: `版本 v${Math.max(1, state.artifact.version + 1)} 已保存。`,
      };

    case "SET_TOAST":
      return { ...state, toast: action.message };

    case "CREATE_TASK":
      return createNewTaskState(
        action.title,
        action.prompt,
        action.contexts,
      );

    default:
      return state;
  }
}
