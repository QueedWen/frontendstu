import {
  Check,
  ChevronRight,
  FileText,
  FolderKanban,
  Globe2,
  Link2,
  LockKeyhole,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ContextItem } from "../types";

interface DialogBaseProps {
  open: boolean;
  onClose: () => void;
}

interface NewResearchDialogProps extends DialogBaseProps {
  onCreate: (title: string, prompt: string, contexts: ContextItem[]) => void;
}

const contextOptions: ContextItem[] = [
  {
    id: "new-official-pages",
    name: "官方产品页面",
    detail: "4 个产品主页",
    kind: "website",
    origin: "本轮添加",
    status: "ready",
  },
  {
    id: "new-help-docs",
    name: "官方帮助文档",
    detail: "连接的公开资料集",
    kind: "document",
    origin: "项目继承",
    status: "ready",
  },
  {
    id: "new-code-notes",
    name: "公开源码研究",
    detail: "8 个固定提交",
    kind: "project",
    origin: "项目继承",
    status: "ready",
  },
];

function useDialogClose(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);
}

export function NewResearchDialog({
  open,
  onClose,
  onCreate,
}: NewResearchDialogProps) {
  const [title, setTitle] = useState("");
  const [prompt, setPrompt] = useState("");
  const [selected, setSelected] = useState<string[]>(
    contextOptions.map((item) => item.id),
  );
  const titleRef = useRef<HTMLInputElement>(null);

  useDialogClose(open, onClose);
  useEffect(() => {
    if (open) window.setTimeout(() => titleRef.current?.focus(), 0);
  }, [open]);

  if (!open) return null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !prompt.trim()) return;
    onCreate(
      title.trim(),
      prompt.trim(),
      contextOptions.filter((item) => selected.includes(item.id)),
    );
    setTitle("");
    setPrompt("");
    onClose();
  };

  return (
    <div className="dialog-backdrop" onMouseDown={onClose}>
      <div
        className="dialog new-research-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-research-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="dialog-header">
          <div>
            <span className="section-kicker">NEW RESEARCH</span>
            <h1 id="new-research-title">建立一个可核验的研究任务</h1>
          </div>
          <button className="icon-button" aria-label="关闭" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={submit}>
          <label className="field-label" htmlFor="research-title">
            任务名称
          </label>
          <input
            ref={titleRef}
            id="research-title"
            className="text-field"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="例如：AI 搜索产品的引用体验"
          />

          <label className="field-label" htmlFor="research-prompt">
            研究目标
          </label>
          <textarea
            id="research-prompt"
            className="text-field"
            rows={4}
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="描述问题、比较对象、需要的证据和交付物…"
          />

          <fieldset className="context-options">
            <legend>初始上下文</legend>
            {contextOptions.map((item) => {
              const checked = selected.includes(item.id);
              return (
                <label key={item.id} className={checked ? "selected" : ""}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setSelected((current) =>
                        checked
                          ? current.filter((id) => id !== item.id)
                          : [...current, item.id],
                      )
                    }
                  />
                  <span className="option-icon">
                    {item.kind === "website" ? (
                      <Globe2 size={17} aria-hidden="true" />
                    ) : item.kind === "project" ? (
                      <FolderKanban size={17} aria-hidden="true" />
                    ) : (
                      <FileText size={17} aria-hidden="true" />
                    )}
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.detail}</small>
                  </span>
                  <span className="option-check" aria-hidden="true">
                    {checked && <Check size={14} />}
                  </span>
                </label>
              );
            })}
          </fieldset>

          <div className="execution-receipt">
            <div>
              <ShieldCheck size={17} aria-hidden="true" />
              <span>
                <strong>执行契约</strong>
                <small>先审核计划 · 可后台运行 · 公开来源优先</small>
              </span>
            </div>
            <ChevronRight size={17} aria-hidden="true" />
          </div>

          <div className="dialog-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              取消
            </button>
            <button
              type="submit"
              className="primary-button"
              disabled={!title.trim() || !prompt.trim()}
            >
              <Plus size={16} aria-hidden="true" />
              创建并审核计划
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ShareDialogProps extends DialogBaseProps {
  artifactTitle: string;
  version: number;
  onCopyLink: () => void;
}

export function ShareDialog({
  open,
  onClose,
  artifactTitle,
  version,
  onCopyLink,
}: ShareDialogProps) {
  const [includeSources, setIncludeSources] = useState(true);
  const [includeContext, setIncludeContext] = useState(false);
  const firstButtonRef = useRef<HTMLButtonElement>(null);

  useDialogClose(open, onClose);
  useEffect(() => {
    if (open) window.setTimeout(() => firstButtonRef.current?.focus(), 0);
  }, [open]);

  if (!open) return null;

  return (
    <div className="dialog-backdrop" onMouseDown={onClose}>
      <div
        className="dialog share-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="dialog-header">
          <div>
            <span className="section-kicker">SHARE MANIFEST</span>
            <h1 id="share-dialog-title">检查分享范围</h1>
          </div>
          <button
            ref={firstButtonRef}
            className="icon-button"
            aria-label="关闭"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="share-object">
          <span className="document-icon">
            <FileText size={18} aria-hidden="true" />
          </span>
          <div>
            <strong>{artifactTitle}</strong>
            <small>
              {version > 0 ? `已保存版本 v${version}` : "当前未保存草稿"}
            </small>
          </div>
        </div>

        <div className="share-type">
          <div>
            <Link2 size={16} aria-hidden="true" />
            <span>
              <strong>只读快照</strong>
              <small>后续版本不会自动更新到这个链接</small>
            </span>
          </div>
          <span className="recommended-label">推荐</span>
        </div>

        <fieldset className="share-options">
          <legend>将包含</legend>
          <label>
            <input type="checkbox" checked readOnly />
            <span>
              <strong>当前报告内容</strong>
              <small>标题、摘要、主要发现与证据边界</small>
            </span>
          </label>
          <label>
            <input
              type="checkbox"
              checked={includeSources}
              onChange={(event) => setIncludeSources(event.target.checked)}
            />
            <span>
              <strong>来源清单</strong>
              <small>只包含实际使用的公开来源</small>
            </span>
          </label>
          <label>
            <input
              type="checkbox"
              checked={includeContext}
              onChange={(event) => setIncludeContext(event.target.checked)}
            />
            <span>
              <strong>上下文摘要</strong>
              <small>不包含本地文件内容或受限项目资料</small>
            </span>
          </label>
        </fieldset>

        <div className="privacy-note">
          <LockKeyhole size={16} aria-hidden="true" />
          <p>
            任何拿到链接的人都可以查看快照。本地文件、活动账本和项目记忆默认不分享。
          </p>
        </div>

        <div className="dialog-actions">
          <button className="secondary-button" onClick={onClose}>
            取消
          </button>
          <button
            className="primary-button"
            onClick={() => {
              onCopyLink();
              onClose();
            }}
          >
            <Link2 size={16} aria-hidden="true" />
            创建并复制链接
          </button>
        </div>
      </div>
    </div>
  );
}
