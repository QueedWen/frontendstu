import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Check,
  Circle,
  Copy,
  Download,
  FileText,
  History,
  Link2,
  Save,
  Share2,
  Sparkles,
} from "lucide-react";
import type { Dispatch } from "react";
import type {
  ResearchSource,
  WorkbenchAction,
  WorkbenchState,
} from "../types";

interface ArtifactPanelProps {
  state: WorkbenchState;
  dispatch: Dispatch<WorkbenchAction>;
  onShare: () => void;
  onExport: () => void;
}

function sourceStatusLabel(source: ResearchSource) {
  if (source.status === "used") return "已使用";
  if (source.status === "unavailable") return "不可用";
  return "计划使用";
}

function ArtifactView({
  state,
  dispatch,
  onShare,
  onExport,
}: ArtifactPanelProps) {
  const { artifact } = state;
  const hasContent = Boolean(artifact.summary);
  const canSave = ["ready", "dirty", "partial", "incomplete"].includes(
    artifact.status,
  );

  return (
    <article className="artifact-view" aria-labelledby="artifact-title">
      <div className="artifact-toolbar">
        <div className="artifact-identity">
          <span className="document-icon">
            <FileText size={17} aria-hidden="true" />
          </span>
          <div>
            <span>研究报告</span>
            <small>
              {artifact.version > 0 ? `版本 v${artifact.version}` : "临时草稿"}
            </small>
          </div>
        </div>
        <div className="artifact-actions">
          <button
            className="icon-button"
            aria-label="查看版本历史"
            onClick={() =>
              dispatch({
                type: "SET_TOAST",
                message:
                  artifact.version > 0
                    ? `当前为版本 v${artifact.version}；历史版本均保留。`
                    : "保存后将建立第一个正式版本。",
              })
            }
          >
            <History size={16} aria-hidden="true" />
          </button>
          <button
            className="icon-button"
            aria-label="导出报告"
            onClick={onExport}
            disabled={!hasContent}
          >
            <Download size={16} aria-hidden="true" />
          </button>
          <button
            className="icon-button"
            aria-label="分享报告"
            onClick={onShare}
            disabled={!hasContent}
          >
            <Share2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="artifact-save-row">
        <span className={`save-state ${artifact.status}`}>
          {artifact.status === "saving" ? (
            <Circle className="spin" size={12} aria-hidden="true" />
          ) : artifact.status === "dirty" ? (
            <Circle size={9} fill="currentColor" aria-hidden="true" />
          ) : (
            <Check size={12} aria-hidden="true" />
          )}
          {artifact.lastSaved}
        </span>
        <button
          className="save-button"
          onClick={() => dispatch({ type: "SAVE_ARTIFACT" })}
          disabled={!canSave || artifact.status === "saving"}
        >
          <Save size={14} aria-hidden="true" />
          保存版本
        </button>
      </div>

      <div className="report-page">
        <div className="report-masthead">
          <span className="report-category">AI EXPERIENCE RESEARCH / 01</span>
          <h1 id="artifact-title">{artifact.title}</h1>
          <p className="report-deck">
            从四款顶尖 AI 产品和公开实现中，提炼心智模型、状态契约与前端架构。
          </p>
          <div className="report-byline">
            <span>知迹 Research Runtime</span>
            <span>2026 年 7 月 29 日</span>
          </div>
        </div>

        {!hasContent ? (
          <div className="artifact-empty">
            <div className="artifact-orbit" aria-hidden="true">
              <Sparkles size={20} />
            </div>
            <h2>
              {artifact.status === "generating"
                ? "报告正在形成"
                : "批准研究计划后生成报告"}
            </h2>
            <p>
              运行过程会逐步加入摘要、主要发现与来源；内容出现不代表已经保存。
            </p>
            {artifact.status === "generating" && (
              <div className="generating-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>
        ) : (
          <>
            <section className="report-section lead-section">
              <span className="report-section-number">00</span>
              <div>
                <h2>执行摘要</h2>
                <p className="lead-paragraph">{artifact.summary}</p>
              </div>
            </section>

            {artifact.findings.map((finding, index) => (
              <section className="report-section" key={finding.id}>
                <span className="report-section-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2>{finding.title}</h2>
                  <p>{finding.body}</p>
                  <div
                    className="citation-row"
                    aria-label={`${finding.citations.length} 个来源`}
                  >
                    {finding.citations.map((citation, citationIndex) => (
                      <button
                        key={citation}
                        onClick={() => {
                          dispatch({ type: "SET_PANEL", panel: "sources" });
                          dispatch({
                            type: "SET_MOBILE_SURFACE",
                            surface: "sources",
                          });
                        }}
                        aria-label={`查看来源 ${citationIndex + 1}`}
                      >
                        {citationIndex + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            ))}

            {artifact.limitations.length > 0 && (
              <section className="limitations-box">
                <AlertTriangle size={17} aria-hidden="true" />
                <div>
                  <h2>证据边界</h2>
                  <ul>
                    {artifact.limitations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            <section className="research-note">
              <label htmlFor="research-note">研究者备注</label>
              <textarea
                id="research-note"
                value={artifact.draftText}
                onChange={(event) =>
                  dispatch({
                    type: "EDIT_ARTIFACT",
                    value: event.target.value,
                  })
                }
                rows={4}
              />
              <small>修改只保存在本地草稿，点击“保存版本”后才会提交。</small>
            </section>
          </>
        )}
      </div>
    </article>
  );
}

function SourcesView({
  state,
  dispatch,
}: Pick<ArtifactPanelProps, "state" | "dispatch">) {
  const used = state.sources.filter((source) => source.status === "used").length;

  return (
    <section className="sources-view" aria-labelledby="sources-title">
      <div className="panel-intro">
        <span className="section-kicker">PROVENANCE</span>
        <h1 id="sources-title">来源与主张</h1>
        <p>
          {used} 个来源已被实际使用。计划来源、事后核验与不可用来源不会被包装成同一种引用。
        </p>
      </div>

      <div className="source-summary">
        <div>
          <strong>{used}</strong>
          <span>实际使用</span>
        </div>
        <div>
          <strong>
            {state.sources.reduce(
              (total, source) => total + source.claimCount,
              0,
            )}
          </strong>
          <span>主张关联</span>
        </div>
        <div>
          <strong>
            {
              state.sources.filter((source) => source.status === "unavailable")
                .length
            }
          </strong>
          <span>不可用</span>
        </div>
      </div>

      <div className="source-list">
        {state.sources.map((source, index) => (
          <article className={`source-card ${source.status}`} key={source.id}>
            <div className="source-number">
              {String(index + 1).padStart(2, "0")}
            </div>
            <div className="source-main">
              <div className="source-topline">
                <span>{source.type}</span>
                <span className={`source-status ${source.status}`}>
                  {sourceStatusLabel(source)}
                </span>
              </div>
              <h2>{source.title}</h2>
              <p>{source.excerpt}</p>
              <div className="source-footer">
                <span>{source.publisher}</span>
                <span>{source.claimCount} 个主张</span>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`打开 ${source.title}（新窗口）`}
                >
                  打开原文
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <button
        className="secondary-button full-width"
        onClick={() =>
          dispatch({
            type: "SET_TOAST",
            message: "来源清单已复制为本地演示摘要。",
          })
        }
      >
        <Copy size={15} aria-hidden="true" />
        复制来源清单
      </button>
    </section>
  );
}

function ActivityView({ state }: Pick<ArtifactPanelProps, "state">) {
  return (
    <section className="activity-view" aria-labelledby="activity-title">
      <div className="panel-intro">
        <span className="section-kicker">RUN LEDGER</span>
        <h1 id="activity-title">活动账本</h1>
        <p>
          这里只显示可核验的运行事实，不显示模型私密推理或表演式“思考过程”。
        </p>
      </div>

      <ol className="activity-list">
        {state.activity.map((item) => (
          <li key={item.id} className={item.tone}>
            <span className="activity-marker" aria-hidden="true" />
            <div>
              <div className="activity-title-row">
                <strong>{item.title}</strong>
                <time>{item.time}</time>
              </div>
              <p>{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="activity-policy">
        <Link2 size={16} aria-hidden="true" />
        <div>
          <strong>事件来源</strong>
          <span>
            本原型由浏览器内模拟器产生；生产系统必须使用带 Run ID
            和序号的服务端事件。
          </span>
        </div>
      </div>
    </section>
  );
}

export function ArtifactPanel(props: ArtifactPanelProps) {
  const { state, dispatch } = props;
  const switchPanel = (panel: "artifact" | "sources" | "activity") => {
    dispatch({ type: "SET_PANEL", panel });
    dispatch({
      type: "SET_MOBILE_SURFACE",
      surface: panel === "sources" ? "sources" : "artifact",
    });
  };

  return (
    <aside
      className={`artifact-panel mobile-${state.mobileSurface}`}
      aria-label="研究产物与证据"
    >
      <div className="panel-tabs" role="tablist" aria-label="产物面板">
        <button
          role="tab"
          aria-selected={state.panel === "artifact"}
          className={state.panel === "artifact" ? "active" : ""}
          onClick={() => switchPanel("artifact")}
        >
          <FileText size={15} aria-hidden="true" />
          报告
        </button>
        <button
          role="tab"
          aria-selected={state.panel === "sources"}
          className={state.panel === "sources" ? "active" : ""}
          onClick={() => switchPanel("sources")}
        >
          <BookOpen size={15} aria-hidden="true" />
          来源
          <span>{state.sources.filter((source) => source.status === "used").length}</span>
        </button>
        <button
          role="tab"
          aria-selected={state.panel === "activity"}
          className={state.panel === "activity" ? "active" : ""}
          onClick={() => switchPanel("activity")}
        >
          <Activity size={15} aria-hidden="true" />
          活动
          {state.runStatus === "running" && (
            <span className="live-indicator" aria-label="正在更新" />
          )}
        </button>
      </div>

      <div className="panel-content">
        {state.panel === "artifact" && <ArtifactView {...props} />}
        {state.panel === "sources" && (
          <SourcesView state={state} dispatch={dispatch} />
        )}
        {state.panel === "activity" && <ActivityView state={state} />}
      </div>
    </aside>
  );
}
