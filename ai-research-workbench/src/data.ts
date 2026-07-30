import type {
  ArtifactState,
  ContextItem,
  Finding,
  PlanStep,
  ResearchSource,
  TaskSummary,
  WorkbenchState,
} from "./types";

export const TASKS: TaskSummary[] = [
  {
    id: "research-frontends",
    title: "AI 应用前端心智模型",
    subtitle: "4 个产品 · 8 个实现样本",
    state: "review",
    updated: "刚刚",
  },
  {
    id: "approval-patterns",
    title: "代理审批模式",
    subtitle: "动作时确认与权限作用域",
    state: "completed",
    updated: "昨天",
  },
  {
    id: "mobile-recovery",
    title: "移动端恢复路径",
    subtitle: "2 个场景仍需补证",
    state: "partial",
    updated: "7 月 27 日",
  },
];

export const SCENARIOS = [
  {
    id: "standard",
    label: "正常完成",
    description: "计划、执行、核验和保存全部成功",
  },
  {
    id: "partial",
    label: "来源部分失败",
    description: "保留成功结果，并明确证据缺口",
  },
  {
    id: "reconnect",
    label: "网络重连",
    description: "传输暂时中断，服务端任务继续",
  },
  {
    id: "approval",
    label: "访问审批",
    description: "读取受限项目资料前请求本次授权",
  },
] as const;

const defaultContexts: ContextItem[] = [
  {
    id: "ctx-openai",
    name: "ChatGPT 产品与帮助资料",
    detail: "14 个官方页面",
    kind: "website",
    origin: "本轮添加",
    status: "ready",
  },
  {
    id: "ctx-claude",
    name: "Claude 产品与 Artifact 资料",
    detail: "11 个官方页面",
    kind: "website",
    origin: "本轮添加",
    status: "ready",
  },
  {
    id: "ctx-gemini-kimi",
    name: "Gemini / Kimi 研究切片",
    detail: "项目知识 · 895 行",
    kind: "project",
    origin: "项目继承",
    status: "ready",
  },
  {
    id: "ctx-code",
    name: "公开源码实现笔记",
    detail: "8 个固定提交",
    kind: "document",
    origin: "项目继承",
    status: "ready",
  },
];

const restrictedContext: ContextItem = {
  id: "ctx-restricted",
  name: "Product Strategy / 访谈摘要",
  detail: "受限项目资料 · 只读",
  kind: "project",
  origin: "连接资料",
  status: "restricted",
};

export const SOURCE_CATALOGUE: ResearchSource[] = [
  {
    id: "source-openai",
    title: "ChatGPT Overview",
    publisher: "OpenAI",
    url: "https://chatgpt.com/overview/",
    type: "官方产品页",
    status: "planned",
    claimCount: 0,
    excerpt:
      "Chat、Work、Projects 与可交付工作共同构成持续执行空间。",
  },
  {
    id: "source-claude",
    title: "Claude product overview",
    publisher: "Anthropic",
    url: "https://claude.com/product/overview",
    type: "官方产品页",
    status: "planned",
    claimCount: 0,
    excerpt:
      "对话负责协商，Artifact 承担独立编辑、运行和分享。",
  },
  {
    id: "source-gemini",
    title: "Gemini Apps Help",
    publisher: "Google",
    url: "https://support.google.com/gemini/",
    type: "官方帮助",
    status: "planned",
    claimCount: 0,
    excerpt:
      "统一 Composer 通过渐进披露承载模型、工具与研究能力。",
  },
  {
    id: "source-kimi",
    title: "Kimi Features",
    publisher: "Moonshot AI",
    url: "https://www.kimi.com/features/",
    type: "官方产品页",
    status: "planned",
    claimCount: 0,
    excerpt:
      "Docs、Sheets、Slides 与 Websites 将交付物设为直接入口。",
  },
  {
    id: "source-assistant-ui",
    title: "assistant-ui / thread primitives",
    publisher: "GitHub",
    url: "https://github.com/assistant-ui/assistant-ui",
    type: "公开源码",
    status: "planned",
    claimCount: 0,
    excerpt:
      "Headless primitive 将 Thread、Composer、Branch 和 Tool 状态分离。",
  },
  {
    id: "source-librechat",
    title: "LibreChat / resumable streams",
    publisher: "GitHub",
    url: "https://github.com/danny-avila/LibreChat",
    type: "公开源码",
    status: "planned",
    claimCount: 0,
    excerpt:
      "离开页面、断开传输与停止服务端任务具有不同语义。",
  },
];

const basePlan: PlanStep[] = [
  {
    id: "scope",
    index: 1,
    title: "确认研究边界",
    description: "冻结产品、日期、账号状态与统一比较维度。",
    status: "pending",
  },
  {
    id: "collect",
    index: 2,
    title: "收集并核对来源",
    description: "读取官方页面与固定提交，只记录可核验事实。",
    status: "pending",
  },
  {
    id: "compare",
    index: 3,
    title: "建立对象与状态对照",
    description: "比较心智模型、运行状态、权限与 Artifact。",
    status: "pending",
  },
  {
    id: "compose",
    index: 4,
    title: "形成可编辑报告",
    description: "区分观察、推断和建议，并附主张级来源。",
    status: "pending",
  },
];

export const GENERATED_FINDINGS: Finding[] = [
  {
    id: "finding-complexity",
    title: "差异首先是复杂性的放置方式",
    body:
      "ChatGPT 用 Chat / Work 分流，Claude 让 Artifact 从对话中升格，Gemini 将复杂能力渐进展开，Kimi 则把成熟交付物主动放进工作台。",
    citations: ["source-openai", "source-claude", "source-gemini", "source-kimi"],
  },
  {
    id: "finding-run",
    title: "Run 必须成为独立于消息的对象",
    body:
      "公开实现共同表明，流式文本、工具调用、审批与产物保存有各自状态；一个 isLoading 无法表达停止、恢复或部分完成。",
    citations: ["source-assistant-ui", "source-librechat"],
  },
  {
    id: "finding-artifact",
    title: "正式结果需要 Artifact 生命周期",
    body:
      "当结果需要编辑、版本、导出或分享时，消息只能保留摘要和入口；显示、保存、导出与发布必须是不同事实。",
    citations: ["source-claude", "source-kimi", "source-assistant-ui"],
  },
];

const emptyArtifact: ArtifactState = {
  title: "AI 应用前端：四种复杂性策略",
  status: "empty",
  version: 0,
  lastSaved: "尚未保存",
  summary: "",
  findings: [],
  limitations: [],
  draftText:
    "研究者备注：这里可以记录需要保留到下一版本的判断与修订说明。",
};

function completedArtifact(): ArtifactState {
  return {
    title: "代理审批：从弹窗到决策界面",
    status: "saved",
    version: 3,
    lastSaved: "昨天 16:42",
    summary:
      "成熟的审批模型绑定执行者、账户、动作、目标、参数、范围和期限。拒绝是正常状态，执行成功必须来自外部事务确认。",
    findings: [
      {
        id: "approval-one",
        title: "安装、连接、调用与批准是四个阶段",
        body:
          "工具已安装或账户已连接，不等于系统可以代表用户执行任意外部写操作。",
        citations: ["source-openai", "source-claude"],
      },
      {
        id: "approval-two",
        title: "批准必须发生在参数明确之后",
        body:
          "收件人、内容、账户或数量变化时，原批准失效；高影响动作需要新的明确决定。",
        citations: ["source-assistant-ui", "source-librechat"],
      },
    ],
    limitations: ["未在真实企业工作区验证组织级审批策略。"],
    draftText:
      "研究者备注：下一轮需要加入双人审批和批量范围变化的故障注入。",
  };
}

function partialArtifact(): ArtifactState {
  return {
    title: "移动端长任务的恢复路径",
    status: "partial",
    version: 1,
    lastSaved: "7 月 27 日 11:08",
    summary:
      "移动端应把任务、Artifact 和来源重排为单工作面，并持续保留停止、审批和保存状态。",
    findings: [
      {
        id: "mobile-one",
        title: "任务连续性比断点一致更重要",
        body:
          "桌面双栏在窄屏应转成可恢复的工作面切换，而不是把所有面板等比压缩。",
        citations: ["source-kimi", "source-gemini"],
      },
    ],
    limitations: [
      "尚未完成 VoiceOver 真实设备测试。",
      "Artifact 冲突在移动端的处理仍待验证。",
    ],
    draftText:
      "研究者备注：当前结论只覆盖布局和焦点策略，不代表完整移动端无障碍。",
  };
}

function completedPlan(): PlanStep[] {
  return basePlan.map((step) => ({ ...step, status: "completed" }));
}

function usedSources(count = SOURCE_CATALOGUE.length): ResearchSource[] {
  return SOURCE_CATALOGUE.map((source, index) => ({
    ...source,
    status: index < count ? "used" : "planned",
    claimCount: index < count ? Math.max(1, 4 - (index % 3)) : 0,
  }));
}

export function createInitialState(taskId = "research-frontends"): WorkbenchState {
  if (taskId === "approval-patterns") {
    return {
      taskId,
      taskTitle: "代理审批模式",
      taskPrompt:
        "研究 AI Agent 在读取、创建、发送与发布动作中的审批模式，形成前端决策卡规范。",
      taskLabel: "已完成 · 6 个来源",
      scenario: "standard",
      runStatus: "completed",
      transport: "open",
      contexts: defaultContexts.slice(0, 3).map((item) => ({
        ...item,
        status: "used",
      })),
      plan: completedPlan(),
      sources: usedSources(4),
      artifact: completedArtifact(),
      activity: [
        {
          id: "approval-done",
          time: "昨天 16:42",
          title: "研究完成",
          detail: "6 个来源、2 个主要发现、1 个证据缺口。",
          tone: "success",
        },
      ],
      approval: {
        status: "idle",
        account: "Research workspace",
        target: "Product Strategy / 访谈摘要",
        scope: "本次 Run · 只读",
      },
      panel: "artifact",
      mobileSurface: "work",
      reconnectHandled: false,
      toast: null,
    };
  }

  if (taskId === "mobile-recovery") {
    return {
      taskId,
      taskTitle: "移动端恢复路径",
      taskPrompt:
        "验证 AI 长任务在窄屏、断线、切换工作面和读屏环境中的状态连续性。",
      taskLabel: "部分完成 · 2 个待验证项",
      scenario: "partial",
      runStatus: "partial",
      transport: "open",
      contexts: defaultContexts.slice(2).map((item) => ({
        ...item,
        status: "used",
      })),
      plan: basePlan.map((step, index) => ({
        ...step,
        status: index === 2 ? "warning" : "completed",
      })),
      sources: usedSources(3).map((source, index) =>
        index === 3
          ? { ...source, status: "unavailable", claimCount: 0 }
          : source,
      ),
      artifact: partialArtifact(),
      activity: [
        {
          id: "mobile-partial",
          time: "7 月 27 日 11:08",
          title: "以部分结果结束",
          detail: "真实移动读屏和版本冲突场景仍待验证。",
          tone: "warning",
        },
      ],
      approval: {
        status: "idle",
        account: "Research workspace",
        target: "Product Strategy / 访谈摘要",
        scope: "本次 Run · 只读",
      },
      panel: "artifact",
      mobileSurface: "work",
      reconnectHandled: false,
      toast: null,
    };
  }

  return {
    taskId: "research-frontends",
    taskTitle: "AI 应用前端心智模型",
    taskPrompt:
      "比较 OpenAI、Anthropic、Gemini 与 Kimi 如何组织聊天、任务、上下文、权限和 Artifact，提炼一套可实现的前端框架。",
    taskLabel: "等待审核计划",
    scenario: "standard",
    runStatus: "awaiting_review",
    transport: "open",
    contexts: defaultContexts.map((item) => ({ ...item })),
    plan: basePlan.map((step) => ({ ...step })),
    sources: SOURCE_CATALOGUE.map((source) => ({ ...source })),
    artifact: { ...emptyArtifact, findings: [], limitations: [] },
    activity: [
      {
        id: "plan-created",
        time: "刚刚",
        title: "研究计划已准备",
        detail: "等待你检查范围、来源和交付物。",
        tone: "neutral",
      },
    ],
    approval: {
      status: "idle",
      account: "Research workspace",
      target: "Product Strategy / 访谈摘要",
      scope: "本次 Run · 只读",
    },
    panel: "artifact",
    mobileSurface: "work",
    reconnectHandled: false,
    toast: null,
  };
}

export function createNewTaskState(
  title: string,
  prompt: string,
  contexts: ContextItem[],
): WorkbenchState {
  const base = createInitialState();
  return {
    ...base,
    taskId: `task-${Date.now()}`,
    taskTitle: title,
    taskPrompt: prompt,
    taskLabel: "等待审核计划",
    contexts,
    artifact: {
      ...base.artifact,
      title: `${title} · 研究报告`,
    },
    activity: [
      {
        id: "new-plan-created",
        time: "刚刚",
        title: "新研究已建立",
        detail: "计划和上下文清单等待审核。",
        tone: "neutral",
      },
    ],
  };
}

export function contextsForScenario(
  scenario: WorkbenchState["scenario"],
  contexts: ContextItem[],
): ContextItem[] {
  const withoutRestricted = contexts.filter(
    (item) => item.id !== restrictedContext.id,
  );
  return scenario === "approval"
    ? [...withoutRestricted, { ...restrictedContext }]
    : withoutRestricted;
}
