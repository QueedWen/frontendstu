import { useMemo, useState, type ReactNode } from 'react'
import { Bot, Check, Code2, Copy, Sparkles } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useSectionContext } from '@/components/section-context'
import { useGalleryFilter } from '@/components/gallery-filter-context'
import {
  buildComponentPrompt,
  extractComponentExample,
  findCatalogItem,
} from '@/lib/component-learning'
import { cn } from '@/lib/utils'

interface ComponentCardProps {
  /** 中文名 */
  zh: string
  /** 英文名 */
  en: string
  /** 子内容（组件演示） */
  children: ReactNode
  /** 额外的容器类名，例如 col-span */
  className?: string
  /** 演示区是否垂直排列 */
  vertical?: boolean
  /** 覆盖自动提取的代码示例 */
  codeExample?: string
  /** 覆盖自动生成的 AI 提示词 */
  aiPrompt?: string
}

type LearningView = 'code' | 'prompt'

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  textarea.remove()
}

/**
 * 组件展示卡片：顶部标注组件的中文 / 英文名称，下方为实时演示区域
 */
export function ComponentCard({
  zh,
  en,
  children,
  className,
  vertical,
  codeExample,
  aiPrompt,
}: ComponentCardProps) {
  const section = useSectionContext()
  const galleryFilter = useGalleryFilter()
  const sectionId = section?.id ?? ''
  const catalogItem = useMemo(() => findCatalogItem(sectionId, zh), [sectionId, zh])
  const resolvedCode = useMemo(
    () => codeExample ?? extractComponentExample(sectionId, zh),
    [codeExample, sectionId, zh],
  )
  const resolvedPrompt = useMemo(
    () =>
      aiPrompt ??
      buildComponentPrompt({
        sectionId,
        sectionTitle: section?.title ?? '前端组件',
        sectionTitleEn: section?.titleEn ?? 'Frontend Component',
        zh,
        en,
        code: resolvedCode,
      }),
    [aiPrompt, en, resolvedCode, section?.title, section?.titleEn, sectionId, zh],
  )
  const [activeView, setActiveView] = useState<LearningView | null>(null)
  const [promptDraft, setPromptDraft] = useState(resolvedPrompt)
  const [copiedView, setCopiedView] = useState<LearningView | null>(null)
  const isVisible = galleryFilter?.isCardVisible(sectionId, zh) ?? true

  const openLearningView = (view: LearningView) => {
    setCopiedView(null)
    setActiveView(view)
  }

  const handleCopy = async () => {
    if (!activeView) return

    const text = activeView === 'code' ? resolvedCode : promptDraft
    await copyText(text)
    setCopiedView(activeView)
    window.setTimeout(() => {
      setCopiedView((current) => (current === activeView ? null : current))
    }, 1600)
  }

  if (!isVisible) return null

  return (
    <>
      {/* 将第三方组件的高 z-index 限制在卡片内，避免穿透吸顶导航与搜索栏。 */}
      <div
        data-component-name={zh}
        data-section-id={sectionId}
        data-has-code={resolvedCode.length > 0}
        id={catalogItem?.anchor}
        className={cn(
          'group isolate flex min-w-0 scroll-mt-36 flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md',
          className,
        )}
      >
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 border-b border-zinc-100 bg-zinc-50/60 px-4 py-2.5">
          <span className="shrink-0 text-sm font-semibold text-zinc-800">{zh}</span>
          <span className="min-w-0 font-mono text-xs text-zinc-400">{en}</span>
        </div>
        <div
          className={cn(
            'flex min-w-0 flex-1 flex-wrap items-center justify-center gap-3 p-5',
            vertical && 'flex-col flex-nowrap items-stretch justify-start',
          )}
        >
          {children}
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-zinc-100 bg-zinc-50/50 p-2.5">
          <button
            type="button"
            data-learning-action="code"
            onClick={() => openLearningView('code')}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-600 shadow-xs transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 sm:h-8"
          >
            <Code2 className="h-3.5 w-3.5" />
            代码示例
          </button>
          <button
            type="button"
            data-learning-action="prompt"
            onClick={() => openLearningView('prompt')}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-violet-200 bg-violet-50 px-3 text-xs font-medium text-violet-700 transition-colors hover:border-violet-300 hover:bg-violet-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:h-8"
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI Prompt
          </button>
        </div>
      </div>

      <Dialog open={activeView !== null} onOpenChange={(open) => !open && setActiveView(null)}>
        <DialogContent className="max-h-[90vh] w-[calc(100%_-_2rem)] gap-0 overflow-hidden p-0 sm:max-w-3xl">
          <DialogHeader className="border-b border-zinc-200 px-5 py-4 pr-12">
            <DialogTitle className="flex flex-wrap items-baseline gap-2">
              <span>{zh}</span>
              <span className="font-mono text-xs font-normal text-zinc-400">{en}</span>
            </DialogTitle>
            <DialogDescription>
              {activeView === 'code'
                ? '与当前演示对应的核心实现，可复制后继续调整。'
                : '提示词可以直接复制，也可以先按自己的业务、角色和数据约束继续改写。'}
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center justify-between gap-3 border-b border-zinc-100 px-5 py-3">
            <div className="inline-flex rounded-lg bg-zinc-100 p-1" role="tablist" aria-label={`${zh}学习内容`}>
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'code'}
                onClick={() => openLearningView('code')}
                className={cn(
                  'inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors',
                  activeView === 'code'
                    ? 'bg-white text-zinc-900 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-800',
                )}
              >
                <Code2 className="h-3.5 w-3.5" />
                代码示例
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'prompt'}
                onClick={() => openLearningView('prompt')}
                className={cn(
                  'inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors',
                  activeView === 'prompt'
                    ? 'bg-white text-violet-700 shadow-sm'
                    : 'text-zinc-500 hover:text-violet-700',
                )}
              >
                <Bot className="h-3.5 w-3.5" />
                AI Prompt
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
            >
              {copiedView === activeView ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  已复制
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {activeView === 'code' ? '复制代码' : '复制 Prompt'}
                </>
              )}
            </button>
          </div>

          <div className="min-h-0 p-5">
            {activeView === 'code' ? (
              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                <div className="border-b border-zinc-800 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  TSX · 当前页面用法
                </div>
                <pre className="max-h-[58vh] overflow-auto p-4 text-left font-mono text-xs leading-5 text-zinc-200">
                  <code>{resolvedCode || '// 暂无可自动提取的代码示例'}</code>
                </pre>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-violet-200 bg-violet-50/50">
                <div className="flex items-center justify-between border-b border-violet-200 px-4 py-2">
                  <span className="text-xs font-medium text-violet-700">可编辑 Prompt 模板</span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] text-violet-500">按业务继续改写</span>
                </div>
                <textarea
                  aria-label={`${zh} AI Prompt`}
                  value={promptDraft}
                  onChange={(event) => setPromptDraft(event.target.value)}
                  className="h-[58vh] min-h-72 w-full resize-none bg-transparent p-4 font-mono text-xs leading-5 text-zinc-700 outline-none"
                />
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
