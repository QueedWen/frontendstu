import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import {
  ArrowLeft,
  BookOpen,
  Check,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type {
  BusinessLabScenario,
  BusinessLabViewport,
} from '../catalog'
import { LabModeProvider } from './LabModeProvider'
import type { LabMode } from './lab-mode'
import { useViewportKind } from './use-viewport-kind'

const VIEWPORT_ITEMS = [
  { id: 'desktop', label: '桌面', icon: Monitor },
  { id: 'tablet', label: '平板', icon: Tablet },
  { id: 'mobile', label: '手机', icon: Smartphone },
] as const

export interface LabShellProps {
  scenario: BusinessLabScenario
  children: ReactNode
  defaultMode?: LabMode
  mode?: LabMode
  onModeChange?: (mode: LabMode) => void
  learningNotes?: ReactNode
}

export function LabShell({
  scenario,
  children,
  defaultMode = 'experience',
  mode: controlledMode,
  onModeChange,
  learningNotes,
}: LabShellProps) {
  const [internalMode, setInternalMode] = useState<LabMode>(defaultMode)
  const viewport = useViewportKind()
  const mode = controlledMode ?? internalMode

  const changeMode = (nextMode: LabMode) => {
    if (controlledMode === undefined) setInternalMode(nextMode)
    onModeChange?.(nextMode)
  }

  return (
    <LabModeProvider mode={mode}>
      <div className="min-h-screen bg-stone-50 text-zinc-950">
        <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/95 backdrop-blur">
          <div className="mx-auto flex min-h-14 max-w-[1600px] items-center justify-between gap-3 px-4 py-2 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <Button asChild variant="ghost" size="sm" className="-ml-2 text-zinc-600">
                <Link to="/">
                  <ArrowLeft aria-hidden="true" />
                  <span className="hidden sm:inline">组件画廊</span>
                  <span className="sm:hidden">返回</span>
                </Link>
              </Button>
              <span className="h-5 w-px bg-zinc-200" aria-hidden="true" />
              <Link
                to="/business-lab"
                className="truncate text-sm font-semibold tracking-tight text-zinc-900"
              >
                业务设计实验室
              </Link>
            </div>

            <div
              className="flex shrink-0 items-center rounded-lg bg-zinc-100 p-1"
              role="group"
              aria-label="页面模式"
            >
              <ModeButton
                active={mode === 'experience'}
                onClick={() => changeMode('experience')}
              >
                体验模式
              </ModeButton>
              <ModeButton
                active={mode === 'learning'}
                onClick={() => changeMode('learning')}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                学习模式
              </ModeButton>
            </div>
          </div>
        </header>

        <section className="border-b border-zinc-200/80 bg-white" aria-labelledby="lab-scenario-title">
          <div className="mx-auto grid max-w-[1600px] gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(420px,0.8fr)] lg:items-end">
            <div className="min-w-0">
              <p className="text-xs font-medium text-zinc-500">
                {scenario.category} · 场景简介
              </p>
              <h1 id="lab-scenario-title" className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                {scenario.title}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-600">
                {scenario.summary}
              </p>
            </div>

            <ResponsiveStatus scenario={scenario} viewport={viewport} />
          </div>
        </section>

        {mode === 'learning' && (
          <aside className="border-b border-amber-200/70 bg-amber-50/70" aria-label="学习提示">
            <div className="mx-auto grid max-w-[1600px] gap-4 px-4 py-4 text-sm sm:px-6 lg:grid-cols-3">
              <LearningNote label="核心任务">{scenario.primaryTask}</LearningNote>
              <LearningNote label="布局心智模型">
                {scenario.layoutModel.name}：{scenario.layoutModel.zones.join('、')}
              </LearningNote>
              <LearningNote label="观察重点">
                {scenario.learningPoints.join('、')}
              </LearningNote>
              {learningNotes}
            </div>
          </aside>
        )}

        <main>{children}</main>
      </div>
    </LabModeProvider>
  )
}

interface ModeButtonProps {
  active: boolean
  onClick: () => void
  children: ReactNode
}

function ModeButton({ active, onClick, children }: ModeButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-1',
        active
          ? 'bg-white text-zinc-950 shadow-sm'
          : 'text-zinc-500 hover:text-zinc-900',
      )}
    >
      {children}
    </button>
  )
}

function ResponsiveStatus({
  scenario,
  viewport,
}: {
  scenario: BusinessLabScenario
  viewport: BusinessLabViewport
}) {
  return (
    <div>
      <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
        当前响应式策略
      </p>
      <div className="grid grid-cols-3 gap-1.5">
        {VIEWPORT_ITEMS.map((item) => {
          const active = viewport === item.id
          return (
            <div
              key={item.id}
              aria-current={active ? 'true' : undefined}
              className={cn(
                'min-w-0 rounded-lg border px-2.5 py-2 transition-colors',
                active
                  ? 'border-zinc-300 bg-zinc-100 text-zinc-900'
                  : 'border-zinc-200/80 bg-white text-zinc-400',
              )}
            >
              <div className="flex items-center gap-1.5 text-xs font-medium">
                <item.icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
                {active && <Check className="ml-auto h-3 w-3" aria-hidden="true" />}
              </div>
              <p className="mt-1 hidden truncate text-[11px] sm:block">
                {scenario.responsive[item.id]}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function LearningNote({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-semibold text-amber-950">{label}</p>
      <p className="mt-1 leading-5 text-amber-950/70">{children}</p>
    </div>
  )
}

export default LabShell
