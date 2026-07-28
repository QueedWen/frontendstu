import { motion, useScroll, useSpring } from 'framer-motion'
import { Blocks, Clapperboard, Component, Database, Layers, LayoutDashboard, Palette, ClipboardList } from 'lucide-react'
import { Toaster } from '@/components/ui/sonner'
import { ShadcnSection } from '@/sections/ShadcnSection'
import { AntdSection } from '@/sections/AntdSection'
import { ArcoSection } from '@/sections/ArcoSection'
import { MuiSection } from '@/sections/MuiSection'
import { LayoutSection } from '@/sections/LayoutSection'
import { DataSection } from '@/sections/DataSection'
import { FormSection } from '@/sections/FormSection'
import { AnimationSection } from '@/sections/AnimationSection'

const NAV_ITEMS = [
  { id: 'shadcn', zh: 'shadcn/ui', en: 'shadcn/ui + Tailwind', icon: Component, dot: 'bg-zinc-900' },
  { id: 'antd', zh: 'Ant Design', en: 'Ant Design', icon: Blocks, dot: 'bg-[#1677ff]' },
  { id: 'arco', zh: 'Arco Design', en: 'Arco Design', icon: Layers, dot: 'bg-[#165dff]' },
  { id: 'mui', zh: 'MUI', en: 'Material UI', icon: Palette, dot: 'bg-[#1976d2]' },
  { id: 'layout', zh: '页面结构', en: 'Layout & Structure', icon: LayoutDashboard, dot: 'bg-teal-500' },
  { id: 'data', zh: '数据展示', en: 'Data Display', icon: Database, dot: 'bg-orange-500' },
  { id: 'form', zh: '表单录入', en: 'Form & Input', icon: ClipboardList, dot: 'bg-rose-500' },
  { id: 'animation', zh: '动画特效', en: 'Animations & Effects', icon: Clapperboard, dot: 'bg-gradient-to-r from-fuchsia-500 to-violet-600' },
]

export default function Home() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 })

  return (
    <div className="min-h-screen bg-stone-50 text-zinc-900">
      {/* 顶部滚动进度条 Scroll Progress Bar */}
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500"
        style={{ scaleX }}
      />

      {/* 吸顶导航 Sticky Nav */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 overflow-x-auto px-4 sm:px-6">
          <span className="shrink-0 text-sm font-bold tracking-tight">组件画廊</span>
          <nav className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
              >
                <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                {item.zh}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* 头图 Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200/70">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-blue-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -top-10 right-1/4 h-72 w-72 rounded-full bg-fuchsia-200/50 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-xs font-medium text-zinc-500 shadow-sm">
              <Component className="h-3.5 w-3.5" />
              前端样式与组件学习手册
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
              前端组件学习画廊
              <span className="mt-2 block bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600 bg-clip-text text-2xl text-transparent sm:text-3xl">
                Frontend Component Gallery
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-zinc-500 sm:text-base">
              汇集四大主流 React 组件库与常见动画特效的实时演示。
              每张卡片顶部都标注了组件的中文名与英文名，方便对照学习、即看即会。
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-600 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <item.icon className="h-3.5 w-3.5" />
                  {item.zh}
                  <span className="font-mono text-[10px] text-zinc-400">{item.en}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 组件展示区块 */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6">
        <ShadcnSection />
        <div className="border-t border-dashed border-zinc-200" />
        <AntdSection />
        <div className="border-t border-dashed border-zinc-200" />
        <ArcoSection />
        <div className="border-t border-dashed border-zinc-200" />
        <MuiSection />
        <div className="border-t border-dashed border-zinc-200" />
        <LayoutSection />
        <div className="border-t border-dashed border-zinc-200" />
        <DataSection />
        <div className="border-t border-dashed border-zinc-200" />
        <FormSection />
        <div className="border-t border-dashed border-zinc-200" />
        <AnimationSection />
      </main>

      <footer className="mt-10 border-t border-zinc-200 py-8 text-center text-xs text-zinc-400">
        前端组件学习画廊 · 用 shadcn/ui + Tailwind / Ant Design / Arco Design / MUI / Framer Motion 构建
      </footer>

      <Toaster position="top-center" richColors />
    </div>
  )
}
