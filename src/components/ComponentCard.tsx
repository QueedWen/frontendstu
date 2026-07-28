import type { ReactNode } from 'react'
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
}

/**
 * 组件展示卡片：顶部标注组件的中文 / 英文名称，下方为实时演示区域
 */
export function ComponentCard({ zh, en, children, className, vertical }: ComponentCardProps) {
  return (
    <div
      className={cn(
        'group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md',
        className,
      )}
    >
      <div className="flex items-baseline gap-2 border-b border-zinc-100 bg-zinc-50/60 px-4 py-2.5">
        <span className="text-sm font-semibold text-zinc-800">{zh}</span>
        <span className="font-mono text-xs text-zinc-400">{en}</span>
      </div>
      <div
        className={cn(
          'flex flex-1 flex-wrap items-center justify-center gap-3 p-5',
          vertical && 'flex-col items-stretch',
        )}
      >
        {children}
      </div>
    </div>
  )
}
