import {
  BookOpen,
  FileText,
  Menu,
  Plus,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useEffect, useReducer, useState } from "react";
import { ArtifactPanel } from "./components/ArtifactPanel";
import { NewResearchDialog, ShareDialog } from "./components/Dialogs";
import { Sidebar } from "./components/Sidebar";
import { TaskWorkspace } from "./components/TaskWorkspace";
import { TASKS, createInitialState } from "./data";
import { workbenchReducer } from "./state";
import type { ContextItem } from "./types";

export default function App() {
  const [state, dispatch] = useReducer(
    workbenchReducer,
    undefined,
    createInitialState,
  );
  const [newResearchOpen, setNewResearchOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    if (!["running", "finalizing"].includes(state.runStatus)) return;
    const delay = state.transport === "reconnecting" ? 1500 : 1750;
    const timer = window.setTimeout(
      () => dispatch({ type: "ADVANCE_RUN" }),
      delay,
    );
    return () => window.clearTimeout(timer);
  }, [state.runStatus, state.transport, state.plan]);

  useEffect(() => {
    if (state.artifact.status !== "saving") return;
    const timer = window.setTimeout(
      () => dispatch({ type: "SAVE_ARTIFACT_DONE" }),
      800,
    );
    return () => window.clearTimeout(timer);
  }, [state.artifact.status]);

  useEffect(() => {
    if (!state.toast) return;
    const timer = window.setTimeout(
      () => dispatch({ type: "SET_TOAST", message: null }),
      3200,
    );
    return () => window.clearTimeout(timer);
  }, [state.toast]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setNewResearchOpen(true);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const exportArtifact = () => {
    if (!state.artifact.summary) return;
    const findings = state.artifact.findings
      .map(
        (finding, index) =>
          `## ${index + 1}. ${finding.title}\n\n${finding.body}`,
      )
      .join("\n\n");
    const limitations = state.artifact.limitations.length
      ? `\n\n## 证据边界\n\n${state.artifact.limitations
          .map((item) => `- ${item}`)
          .join("\n")}`
      : "";
    const markdown = `# ${state.artifact.title}\n\n${state.artifact.summary}\n\n${findings}${limitations}\n`;
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "zhiji-research-report.md";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    dispatch({
      type: "SET_TOAST",
      message: "Markdown 报告已导出；已保存版本未发生改变。",
    });
  };

  const copyShareLink = () => {
    const link = `https://share.invalid/zhiji/${state.taskId}/v${Math.max(
      1,
      state.artifact.version,
    )}`;
    void navigator.clipboard?.writeText(link).catch(() => undefined);
    dispatch({
      type: "SET_TOAST",
      message: "演示分享链接已复制；没有上传任何数据。",
    });
  };

  const createResearch = (
    title: string,
    prompt: string,
    contexts: ContextItem[],
  ) => {
    dispatch({ type: "CREATE_TASK", title, prompt, contexts });
  };

  return (
    <div className={`app-shell surface-${state.mobileSurface}`}>
      <a className="skip-link" href="#main-workspace">
        跳到研究任务
      </a>

      <div className="mobile-app-header">
        <button
          className="icon-button"
          aria-label="打开导航"
          onClick={() =>
            dispatch({
              type: "SET_TOAST",
              message: "移动端导航已精简为底部三个核心工作面。",
            })
          }
        >
          <Menu size={19} aria-hidden="true" />
        </button>
        <div className="mobile-brand">
          <span className="brand-mark mini" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <strong>知迹</strong>
        </div>
        <button
          className="icon-button"
          aria-label="新建研究"
          onClick={() => setNewResearchOpen(true)}
        >
          <Plus size={19} aria-hidden="true" />
        </button>
      </div>

      <Sidebar
        tasks={TASKS}
        currentTaskId={state.taskId}
        onSelectTask={(id) => dispatch({ type: "LOAD_TASK", payload: createInitialState(id) })}
        onNewResearch={() => setNewResearchOpen(true)}
        onNotify={(message) => dispatch({ type: "SET_TOAST", message })}
      />

      <div id="main-workspace" className="workspace-slot">
        <TaskWorkspace
          key={state.taskId}
          state={state}
          dispatch={dispatch}
        />
      </div>

      <ArtifactPanel
        key={state.taskId}
        state={state}
        dispatch={dispatch}
        onShare={() => setShareOpen(true)}
        onExport={exportArtifact}
      />

      <nav className="mobile-surface-nav" aria-label="切换工作面">
        <button
          className={state.mobileSurface === "work" ? "active" : ""}
          aria-current={state.mobileSurface === "work" ? "page" : undefined}
          onClick={() =>
            dispatch({ type: "SET_MOBILE_SURFACE", surface: "work" })
          }
        >
          <Workflow size={18} aria-hidden="true" />
          任务
        </button>
        <button
          className={state.mobileSurface === "artifact" ? "active" : ""}
          aria-current={
            state.mobileSurface === "artifact" ? "page" : undefined
          }
          onClick={() => {
            dispatch({ type: "SET_PANEL", panel: "artifact" });
            dispatch({
              type: "SET_MOBILE_SURFACE",
              surface: "artifact",
            });
          }}
        >
          <FileText size={18} aria-hidden="true" />
          报告
          {state.artifact.status === "dirty" && (
            <span className="unsaved-dot" aria-label="有未保存修改" />
          )}
        </button>
        <button
          className={state.mobileSurface === "sources" ? "active" : ""}
          aria-current={
            state.mobileSurface === "sources" ? "page" : undefined
          }
          onClick={() => {
            dispatch({ type: "SET_PANEL", panel: "sources" });
            dispatch({
              type: "SET_MOBILE_SURFACE",
              surface: "sources",
            });
          }}
        >
          <BookOpen size={18} aria-hidden="true" />
          来源
          <span className="mobile-count">
            {state.sources.filter((source) => source.status === "used").length}
          </span>
        </button>
      </nav>

      <NewResearchDialog
        open={newResearchOpen}
        onClose={() => setNewResearchOpen(false)}
        onCreate={createResearch}
      />
      <ShareDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        artifactTitle={state.artifact.title}
        version={state.artifact.version}
        onCopyLink={copyShareLink}
      />

      <div
        className={`toast ${state.toast ? "visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        <Sparkles size={16} aria-hidden="true" />
        <span>{state.toast}</span>
      </div>
    </div>
  );
}
