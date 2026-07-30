import {
  Archive,
  BookOpenText,
  ChevronDown,
  CircleHelp,
  Clock3,
  FileStack,
  LayoutGrid,
  Plus,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";
import type { TaskSummary } from "../types";

interface SidebarProps {
  tasks: TaskSummary[];
  currentTaskId: string;
  onSelectTask: (id: string) => void;
  onNewResearch: () => void;
  onNotify: (message: string) => void;
}

const statusLabels: Record<TaskSummary["state"], string> = {
  review: "待审核",
  running: "运行中",
  completed: "已完成",
  partial: "部分完成",
};

export function Sidebar({
  tasks,
  currentTaskId,
  onSelectTask,
  onNewResearch,
  onNotify,
}: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="主导航">
      <div className="brand-row">
        <div className="brand-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div>
          <strong>知迹</strong>
          <small>Research workbench</small>
        </div>
      </div>

      <button className="new-research-button" onClick={onNewResearch}>
        <Plus size={17} aria-hidden="true" />
        新建研究
        <kbd>⌘ K</kbd>
      </button>

      <nav className="primary-nav" aria-label="工作台">
        <button className="nav-item active" aria-current="page">
          <LayoutGrid size={17} aria-hidden="true" />
          工作台
        </button>
        <button
          className="nav-item"
          onClick={() => onNotify("搜索将在下一轮接入全部项目和来源。")}
        >
          <Search size={17} aria-hidden="true" />
          搜索
          <span className="nav-shortcut">⌘ /</span>
        </button>
        <button
          className="nav-item"
          onClick={() => onNotify("任务中心：当前有 1 个计划等待审核。")}
        >
          <Clock3 size={17} aria-hidden="true" />
          任务中心
          <span className="count-badge">1</span>
        </button>
        <button
          className="nav-item"
          onClick={() => onNotify("资料库原型当前使用本地研究夹具。")}
        >
          <BookOpenText size={17} aria-hidden="true" />
          资料库
        </button>
        <button
          className="nav-item"
          onClick={() => onNotify("3 份报告 Artifact 可在最近研究中打开。")}
        >
          <FileStack size={17} aria-hidden="true" />
          产物
        </button>
      </nav>

      <div className="sidebar-rule" />

      <div className="project-heading">
        <span>当前项目</span>
        <button aria-label="打开项目菜单">
          <ChevronDown size={14} aria-hidden="true" />
        </button>
      </div>

      <button
        className="project-card"
        onClick={() => onNotify("当前项目作用域：AI 产品体验研究。")}
      >
        <span className="project-icon">
          <Sparkles size={16} aria-hidden="true" />
        </span>
        <span>
          <strong>AI 产品体验研究</strong>
          <small>4 个资料集 · 项目隔离</small>
        </span>
      </button>

      <div className="recent-heading">
        <span>最近研究</span>
        <button
          aria-label="查看归档"
          onClick={() => onNotify("没有更多归档研究。")}
        >
          <Archive size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="task-list">
        {tasks.map((task) => (
          <button
            key={task.id}
            className={`task-item ${
              currentTaskId === task.id ? "selected" : ""
            }`}
            aria-current={currentTaskId === task.id ? "true" : undefined}
            onClick={() => onSelectTask(task.id)}
          >
            <span className={`task-dot ${task.state}`} aria-hidden="true" />
            <span className="task-copy">
              <strong>{task.title}</strong>
              <small>{task.subtitle}</small>
            </span>
            <span className="sr-only">{statusLabels[task.state]}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <button
          className="footer-link"
          onClick={() => onNotify("参考原型不会上传或保存真实研究资料。")}
        >
          <CircleHelp size={16} aria-hidden="true" />
          原型说明
        </button>
        <button
          className="footer-link"
          onClick={() => onNotify("设置将在生产化阶段接入。")}
        >
          <Settings size={16} aria-hidden="true" />
          设置
        </button>
        <div className="profile-row">
          <span className="avatar">ZH</span>
          <span>
            <strong>本地研究空间</strong>
            <small>仅此设备 · 模拟数据</small>
          </span>
        </div>
      </div>
    </aside>
  );
}
