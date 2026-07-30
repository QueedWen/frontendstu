import { useState, type KeyboardEvent } from 'react'
import {
  Check,
  Command,
  Filter,
  RotateCcw,
  Search,
  SearchX,
  X,
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useGalleryFilter } from '@/components/gallery-filter-context'
import {
  COMPONENT_CATALOG,
  GALLERY_SECTIONS,
  type GalleryComponentMeta,
  type GalleryDifficulty,
  type GallerySectionId,
} from '@/lib/component-learning'
import { cn } from '@/lib/utils'

const SECTION_DOTS: Record<GallerySectionId, string> = {
  animation: 'bg-gradient-to-r from-fuchsia-500 to-violet-600',
  antd: 'bg-[#1677ff]',
  arco: 'bg-[#165dff]',
  data: 'bg-orange-500',
  form: 'bg-rose-500',
  layout: 'bg-teal-500',
  mui: 'bg-[#1976d2]',
  shadcn: 'bg-zinc-900',
  typography: 'bg-sky-500',
}

const DIFFICULTIES: GalleryDifficulty[] = ['基础', '进阶', '实战']
const SECTION_TOTALS = new Map(
  GALLERY_SECTIONS.map((section) => [
    section.id,
    COMPONENT_CATALOG.filter((item) => item.sectionId === section.id).length,
  ]),
)

function getSection(sectionId: string) {
  return GALLERY_SECTIONS.find((section) => section.id === sectionId)
}

export function GalleryExplorer() {
  const filters = useGalleryFilter()
  const [activeIndex, setActiveIndex] = useState(0)

  if (!filters) return null

  const {
    query,
    sectionFilter,
    difficultyFilter,
    visibleItems,
    totalCount,
    commandOpen,
    setQuery,
    setSectionFilter,
    setDifficultyFilter,
    setCommandOpen,
    clearFilters,
  } = filters

  const filterCount =
    Number(sectionFilter !== 'all') + Number(difficultyFilter !== 'all')
  const activeSection = sectionFilter === 'all' ? null : getSection(sectionFilter)
  const commandItems = visibleItems.slice(0, query.trim() ? 60 : 32)

  const updateQuery = (value: string) => {
    setQuery(value)
    setActiveIndex(0)
  }

  const openCommand = () => {
    setActiveIndex(0)
    setCommandOpen(true)
  }

  const jumpToComponent = (item: GalleryComponentMeta) => {
    setCommandOpen(false)
    window.requestAnimationFrame(() => {
      const element = document.getElementById(item.anchor)
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' })

      const url = new URL(window.location.href)
      url.hash = item.anchor
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
    })
  }

  const handleCommandKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((current) =>
        commandItems.length === 0 ? 0 : Math.min(current + 1, commandItems.length - 1),
      )
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((current) => Math.max(current - 1, 0))
    }

    if (event.key === 'Enter' && commandItems[activeIndex]) {
      event.preventDefault()
      jumpToComponent(commandItems[activeIndex])
    }

    if (event.key === 'Escape') setCommandOpen(false)
  }

  return (
    <>
      <div className="sticky top-14 z-30 -mx-4 bg-gradient-to-b from-stone-50 via-stone-50/95 to-transparent px-4 py-3 sm:-mx-6 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-2 rounded-2xl border border-zinc-200/80 bg-white/95 p-2 shadow-sm shadow-zinc-200/50 backdrop-blur-xl">
            <Search className="ml-2 h-4 w-4 shrink-0 text-zinc-400" />
            <input
              type="search"
              value={query}
              data-gallery-search
              aria-label="搜索组件"
              placeholder="搜索组件、场景或英文名…"
              onChange={(event) => updateQuery(event.target.value)}
              onKeyDown={(event) => event.key === 'Enter' && openCommand()}
              className="h-9 min-w-0 flex-1 bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-400"
            />
            {query && (
              <button
                type="button"
                aria-label="清空搜索"
                onClick={() => updateQuery('')}
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            <span
              className="hidden shrink-0 text-xs tabular-nums text-zinc-400 sm:inline"
              aria-live="polite"
            >
              {visibleItems.length} / {totalCount}
            </span>

            <button
              type="button"
              onClick={openCommand}
              className="hidden h-9 shrink-0 items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800 md:inline-flex"
            >
              <Command className="h-3.5 w-3.5" />
              快速跳转
              <kbd className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                Ctrl K
              </kbd>
            </button>

            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  data-gallery-filter
                  aria-label={`筛选组件${filterCount > 0 ? `，已启用 ${filterCount} 项` : ''}`}
                  className={cn(
                    'relative inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition-colors',
                    filterCount > 0
                      ? 'border-zinc-800 bg-zinc-900 text-white'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100',
                  )}
                >
                  <Filter className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">筛选</span>
                  {filterCount > 0 && (
                    <span className="grid h-4 min-w-4 place-items-center rounded-full bg-white px-1 text-[9px] font-bold text-zinc-900">
                      {filterCount}
                    </span>
                  )}
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="end"
                sideOffset={8}
                collisionPadding={16}
                className="max-h-[var(--radix-popover-content-available-height)] w-[calc(100vw_-_2rem)] max-w-sm overflow-y-auto rounded-2xl border-zinc-200 px-4 py-3 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">筛选学习内容</p>
                    <p className="mt-0.5 text-xs text-zinc-400">筛选只影响画廊，不改变卡片设计。</p>
                  </div>
                  {filterCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setSectionFilter('all')
                        setDifficultyFilter('all')
                      }}
                      className="text-xs font-medium text-zinc-500 hover:text-zinc-900"
                    >
                      重置
                    </button>
                  )}
                </div>

                <div className="mt-4">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    组件库
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {GALLERY_SECTIONS.filter((section) => section.group === 'library').map(
                      (section) => {
                        const selected = sectionFilter === section.id
                        return (
                          <button
                            key={section.id}
                            type="button"
                            onClick={() => setSectionFilter(selected ? 'all' : section.id)}
                            className={cn(
                              'flex h-9 items-center gap-2 rounded-lg border px-2.5 text-left text-xs transition-colors',
                              selected
                                ? 'border-zinc-800 bg-zinc-900 text-white'
                                : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50',
                            )}
                          >
                            <span className={cn('h-2 w-2 rounded-full', SECTION_DOTS[section.id])} />
                            <span className="min-w-0 flex-1 truncate">{section.title}</span>
                            <span className={selected ? 'text-zinc-300' : 'text-zinc-400'}>
                              {SECTION_TOTALS.get(section.id)}
                            </span>
                          </button>
                        )
                      },
                    )}
                  </div>
                </div>

                <div className="mt-3">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    学习专题
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {GALLERY_SECTIONS.filter((section) => section.group === 'topic').map(
                      (section) => {
                        const selected = sectionFilter === section.id
                        return (
                          <button
                            key={section.id}
                            type="button"
                            onClick={() => setSectionFilter(selected ? 'all' : section.id)}
                            className={cn(
                              'flex h-9 items-center gap-2 rounded-lg border px-2.5 text-left text-xs transition-colors',
                              selected
                                ? 'border-zinc-800 bg-zinc-900 text-white'
                                : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50',
                            )}
                          >
                            <span className={cn('h-2 w-2 rounded-full', SECTION_DOTS[section.id])} />
                            <span className="min-w-0 flex-1 truncate">{section.title}</span>
                            <span className={selected ? 'text-zinc-300' : 'text-zinc-400'}>
                              {SECTION_TOTALS.get(section.id)}
                            </span>
                          </button>
                        )
                      },
                    )}
                  </div>
                </div>

                <div className="mt-3">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    难度
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {DIFFICULTIES.map((difficulty) => {
                      const selected = difficultyFilter === difficulty
                      return (
                        <button
                          key={difficulty}
                          type="button"
                          onClick={() => setDifficultyFilter(selected ? 'all' : difficulty)}
                          className={cn(
                            'inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border text-xs transition-colors',
                            selected
                              ? 'border-violet-300 bg-violet-50 font-medium text-violet-700'
                              : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50',
                          )}
                        >
                          {selected && <Check className="h-3.5 w-3.5" />}
                          {difficulty}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {filterCount > 0 && (
            <div className="mt-2 flex min-h-7 flex-wrap items-center gap-1.5 px-1">
              {activeSection && (
                <button
                  type="button"
                  onClick={() => setSectionFilter('all')}
                  className="inline-flex h-7 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 text-[11px] text-zinc-600 shadow-xs hover:bg-zinc-50"
                >
                  <span className={cn('h-1.5 w-1.5 rounded-full', SECTION_DOTS[activeSection.id])} />
                  {activeSection.title}
                  <X className="h-3 w-3 text-zinc-400" />
                </button>
              )}
              {difficultyFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setDifficultyFilter('all')}
                  className="inline-flex h-7 items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-2.5 text-[11px] text-violet-700"
                >
                  {difficultyFilter}
                  <X className="h-3 w-3 text-violet-400" />
                </button>
              )}
              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto inline-flex h-7 items-center gap-1 text-[11px] font-medium text-zinc-400 hover:text-zinc-700"
              >
                <RotateCcw className="h-3 w-3" />
                清除全部
              </button>
            </div>
          )}
        </div>
      </div>

      {visibleItems.length === 0 && (
        <div
          data-gallery-empty
          className="mx-auto my-20 flex max-w-md flex-col items-center rounded-2xl border border-dashed border-zinc-300 bg-white/70 px-6 py-12 text-center"
        >
          <div className="grid h-11 w-11 place-items-center rounded-full bg-zinc-100 text-zinc-400">
            <SearchX className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-zinc-800">没有找到匹配的组件</h2>
          <p className="mt-1.5 text-sm leading-6 text-zinc-500">
            尝试缩短关键词，或清除组件库和难度筛选。
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex h-9 items-center gap-2 rounded-lg bg-zinc-900 px-4 text-xs font-medium text-white hover:bg-zinc-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            查看全部组件
          </button>
        </div>
      )}

      <Dialog open={commandOpen} onOpenChange={setCommandOpen}>
        <DialogContent
          showCloseButton={false}
          className="w-[calc(100%_-_2rem)] gap-0 overflow-hidden p-0 sm:max-w-xl"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>快速查找组件</DialogTitle>
            <DialogDescription>搜索并跳转到画廊中的组件卡片。</DialogDescription>
          </DialogHeader>

          <div className="flex items-center gap-3 border-b border-zinc-200 px-4">
            <Search className="h-4 w-4 shrink-0 text-zinc-400" />
            <input
              autoFocus
              data-command-search
              aria-label="快速查找组件"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              onKeyDown={handleCommandKeyDown}
              placeholder="输入 Button、表格、动画…"
              className="h-14 min-w-0 flex-1 bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-400"
            />
            <kbd className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[10px] text-zinc-400">
              Esc
            </kbd>
          </div>

          <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-2 text-[11px] text-zinc-400">
            <span>{visibleItems.length} 个匹配组件</span>
            <span>↑↓ 选择 · Enter 跳转</span>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-2">
            {commandItems.length > 0 ? (
              <div className="space-y-1">
                {commandItems.map((item, index) => (
                  <button
                    key={`${item.sectionId}:${item.zh}`}
                    type="button"
                    data-command-result
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => jumpToComponent(item)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                      activeIndex === index ? 'bg-zinc-100' : 'hover:bg-zinc-50',
                    )}
                  >
                    <span
                      className={cn(
                        'h-2.5 w-2.5 shrink-0 rounded-full',
                        SECTION_DOTS[item.sectionId],
                      )}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline gap-2">
                        <span className="truncate text-sm font-medium text-zinc-800">{item.zh}</span>
                        <span className="truncate font-mono text-[10px] text-zinc-400">{item.en}</span>
                      </span>
                      <span className="mt-0.5 block text-[11px] text-zinc-400">
                        {item.sectionTitle} · {item.difficulty}
                      </span>
                    </span>
                    {activeIndex === index && (
                      <span className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[9px] text-zinc-400">
                        Enter
                      </span>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="px-6 py-12 text-center">
                <SearchX className="mx-auto h-5 w-5 text-zinc-300" />
                <p className="mt-3 text-sm font-medium text-zinc-700">没有匹配结果</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-2 text-xs font-medium text-violet-600 hover:text-violet-700"
                >
                  清除搜索与筛选
                </button>
              </div>
            )}
          </div>

          {visibleItems.length > commandItems.length && (
            <div className="border-t border-zinc-100 px-4 py-2.5 text-center text-[11px] text-zinc-400">
              继续输入关键词以缩小范围
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
