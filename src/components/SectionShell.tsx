import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { SectionContext } from '@/components/section-context'
import { useGalleryFilter } from '@/components/gallery-filter-context'

interface SectionShellProps {
  id: string
  /** 区块标题（中文） */
  title: string
  /** 区块标题（英文） */
  titleEn: string
  /** 区块描述 */
  desc: string
  /** 主题色，用于左侧装饰条与徽章 */
  accent: string
  badgeBg: string
  children: ReactNode
}

/**
 * 展示区块外壳：统一每个组件库分区的标题、描述与网格布局
 */
export function SectionShell({ id, title, titleEn, desc, accent, badgeBg, children }: SectionShellProps) {
  const galleryFilter = useGalleryFilter()
  const resultCount = galleryFilter?.sectionResultCount(id) ?? 0

  if (galleryFilter && resultCount === 0) return null

  return (
    <SectionContext.Provider value={{ id, title, titleEn }}>
      <section
        id={id}
        data-gallery-section={id}
        className="scroll-mt-36 border-t border-dashed border-zinc-200 py-14 first-of-type:border-t-0"
      >
        <div className="mb-8 flex items-start gap-4">
          <div className={cn('mt-1 h-12 w-1.5 shrink-0 rounded-full', accent)} />
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900">{title}</h2>
              <span className={cn('rounded-full px-3 py-0.5 font-mono text-xs font-medium', badgeBg)}>{titleEn}</span>
              {galleryFilter?.hasActiveFilters && (
                <span className="text-xs tabular-nums text-zinc-400">{resultCount} 个结果</span>
              )}
            </div>
            <p className="mt-1.5 text-sm text-zinc-500">{desc}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">{children}</div>
      </section>
    </SectionContext.Provider>
  )
}
