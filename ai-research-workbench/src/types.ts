export type DemoScenario = "standard" | "partial" | "reconnect" | "approval";

export type RunStatus =
  | "awaiting_review"
  | "running"
  | "awaiting_approval"
  | "finalizing"
  | "completed"
  | "partial"
  | "cancelled";

export type TransportStatus = "open" | "reconnecting";

export type StepStatus =
  | "pending"
  | "active"
  | "completed"
  | "warning"
  | "paused";

export type ArtifactStatus =
  | "empty"
  | "generating"
  | "ready"
  | "dirty"
  | "saving"
  | "saved"
  | "partial"
  | "incomplete";

export type Panel = "artifact" | "sources" | "activity";
export type MobileSurface = "work" | "artifact" | "sources";

export interface ContextItem {
  id: string;
  name: string;
  detail: string;
  kind: "website" | "document" | "project" | "memory";
  origin: "本轮添加" | "项目继承" | "连接资料";
  status: "ready" | "restricted" | "used" | "unavailable";
}

export interface PlanStep {
  id: string;
  index: number;
  title: string;
  description: string;
  status: StepStatus;
}

export interface ResearchSource {
  id: string;
  title: string;
  publisher: string;
  url: string;
  type: "官方产品页" | "官方帮助" | "公开源码";
  status: "planned" | "used" | "unavailable";
  claimCount: number;
  excerpt: string;
}

export interface Finding {
  id: string;
  title: string;
  body: string;
  citations: string[];
}

export interface ArtifactState {
  title: string;
  status: ArtifactStatus;
  version: number;
  lastSaved: string;
  summary: string;
  findings: Finding[];
  limitations: string[];
  draftText: string;
}

export interface ActivityItem {
  id: string;
  time: string;
  title: string;
  detail: string;
  tone: "neutral" | "success" | "warning" | "danger";
}

export interface ApprovalState {
  status: "idle" | "pending" | "approved" | "denied";
  account: string;
  target: string;
  scope: string;
}

export interface TaskSummary {
  id: string;
  title: string;
  subtitle: string;
  state: "review" | "running" | "completed" | "partial";
  updated: string;
}

export interface WorkbenchState {
  taskId: string;
  taskTitle: string;
  taskPrompt: string;
  taskLabel: string;
  scenario: DemoScenario;
  runStatus: RunStatus;
  transport: TransportStatus;
  contexts: ContextItem[];
  plan: PlanStep[];
  sources: ResearchSource[];
  artifact: ArtifactState;
  activity: ActivityItem[];
  approval: ApprovalState;
  panel: Panel;
  mobileSurface: MobileSurface;
  reconnectHandled: boolean;
  toast: string | null;
}

export type WorkbenchAction =
  | { type: "LOAD_TASK"; payload: WorkbenchState }
  | { type: "SET_SCENARIO"; scenario: DemoScenario }
  | { type: "START_RUN" }
  | { type: "ADVANCE_RUN" }
  | { type: "STOP_RUN" }
  | { type: "RESUME_RUN" }
  | { type: "RESOLVE_APPROVAL"; decision: "allow" | "deny" }
  | { type: "ADD_CONTEXT"; item: ContextItem }
  | { type: "REMOVE_CONTEXT"; id: string }
  | { type: "SET_PANEL"; panel: Panel }
  | { type: "SET_MOBILE_SURFACE"; surface: MobileSurface }
  | { type: "EDIT_ARTIFACT"; value: string }
  | { type: "SAVE_ARTIFACT" }
  | { type: "SAVE_ARTIFACT_DONE" }
  | { type: "SET_TOAST"; message: string | null }
  | {
      type: "CREATE_TASK";
      title: string;
      prompt: string;
      contexts: ContextItem[];
    };
