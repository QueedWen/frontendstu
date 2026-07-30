import { Link } from 'react-router'
import {
  ArrowLeft,
  ArrowRight,
  Blocks,
  CheckCircle2,
  GitFork,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  BUSINESS_LAB_ROADMAP,
  BUSINESS_LAB_SCENARIOS,
} from '../catalog'

export function BusinessLabIndex() {
  return (
    <div className="min-h-screen bg-stone-50 text-zinc-950">
      <header className="border-b border-zinc-200/80 bg-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center px-4 sm:px-6">
          <Button asChild variant="ghost" size="sm" className="-ml-2 text-zinc-600">
            <Link to="/">
              <ArrowLeft aria-hidden="true" />
              返回组件画廊
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <section className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500">
            <Blocks className="h-4 w-4" aria-hidden="true" />
            从组件学习走向业务设计
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            业务设计实验室
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600">
            在接近真实的中文业务页面中，学习布局、交互与心智模型。默认先完成任务，再切换学习模式查看设计取舍。
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <GitFork className="h-4 w-4" aria-hidden="true" />
              成熟开源实现优先
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              中文业务与完整状态
            </span>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="available-scenarios">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 id="available-scenarios" className="text-lg font-semibold">
                可体验场景
              </h2>
              <p className="mt-1 text-sm text-zinc-500">从一项明确任务开始，而不是浏览静态模板。</p>
            </div>
            <span className="text-xs text-zinc-400">
              {BUSINESS_LAB_SCENARIOS.length} 个场景
            </span>
          </div>

          <div className="mt-5 grid gap-4">
            {BUSINESS_LAB_SCENARIOS.map((scenario) => (
              <Link
                key={scenario.id}
                to={scenario.path}
                className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-zinc-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-2 sm:p-7"
              >
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">{scenario.category}</Badge>
                      <span className="text-xs text-zinc-400">{scenario.sourceStrategy.label}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold tracking-tight">
                      {scenario.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-600">
                      {scenario.subtitle}
                    </p>
                    <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-500">
                      {scenario.primaryTask}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900">
                      进入真实页面
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div
                    className="grid grid-cols-[0.8fr_1.2fr_0.9fr] gap-1 rounded-xl border border-zinc-200 bg-zinc-100 p-1.5"
                    aria-label={`布局模型：${scenario.layoutModel.name}`}
                  >
                    {scenario.layoutModel.zones.map((zone, index) => (
                      <div
                        key={zone}
                        className="flex min-h-24 items-end rounded-lg border border-zinc-200/70 bg-white p-2.5"
                      >
                        <span className="text-[11px] font-medium text-zinc-500">
                          {index + 1}. {zone}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10 border-t border-zinc-200 pt-6" aria-labelledby="lab-roadmap">
          <h2 id="lab-roadmap" className="text-sm font-medium text-zinc-700">
            后续场景
          </h2>
          <p className="mt-2 text-sm leading-6 text-zinc-500">
            {BUSINESS_LAB_ROADMAP.join('、')}。沿用同一场景元数据与学习模式，逐个完成，不堆叠半成品页面。
          </p>
        </section>
      </main>
    </div>
  )
}

export default BusinessLabIndex
