import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { ComponentCard } from '@/components/ComponentCard'
import { SectionShell } from '@/components/SectionShell'

/** 数字滚动计数器 */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString())

  useEffect(() => {
    if (!inView) return
    const controls = animate(count, to, { duration: 1.6, ease: 'easeOut' })
    return controls.stop
  }, [inView, count, to])

  return (
    <span ref={ref} className="text-3xl font-bold tabular-nums text-zinc-900">
      <motion.span>{rounded}</motion.span>
    </span>
  )
}

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
}

export function AnimationSection() {
  const [flipKey, setFlipKey] = useState(0)

  return (
    <SectionShell
      id="animation"
      title="动画与视觉特效"
      titleEn="Animations & Effects"
      desc="纯 CSS（transition / keyframes）与 Framer Motion 两大类动效方案，涵盖交互反馈、入场动画与视觉风格效果。"
      accent="bg-gradient-to-b from-fuchsia-500 to-violet-600"
      badgeBg="bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white"
    >
      <ComponentCard zh="悬浮提升" en="Hover Lift (CSS transition)">
        <div className="cursor-pointer rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 px-6 py-4 text-sm font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
          鼠标悬停我 ↑
        </div>
      </ComponentCard>

      <ComponentCard zh="渐变流动背景" en="Animated Gradient (keyframes)">
        <div className="animate-gradient-x rounded-lg bg-gradient-to-r from-fuchsia-500 via-violet-500 to-sky-500 bg-[length:200%_200%] px-6 py-4 text-sm font-medium text-white">
          流动的渐变色
        </div>
      </ComponentCard>

      <ComponentCard zh="渐变文字" en="Gradient Text">
        <span className="animate-gradient-x bg-gradient-to-r from-orange-500 via-rose-500 to-violet-600 bg-[length:200%_auto] bg-clip-text text-2xl font-extrabold text-transparent">
          Hello Frontend
        </span>
      </ComponentCard>

      <ComponentCard zh="脉冲光环" en="Pulse Ring (keyframes)">
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white">
          <Sparkles className="h-6 w-6" />
          <span className="animate-pulse-ring absolute inset-0 rounded-full border-2 border-emerald-400" />
        </div>
      </ComponentCard>

      <ComponentCard zh="骨架屏微光" en="Shimmer (keyframes)" vertical>
        <div className="shimmer h-4 w-full rounded" />
        <div className="shimmer h-4 w-3/4 rounded" />
        <div className="shimmer h-4 w-1/2 rounded" />
      </ComponentCard>

      <ComponentCard zh="打字机效果" en="Typewriter (CSS steps)">
        <div className="typewriter font-mono text-sm font-medium text-zinc-800">const hello = '前端真有趣';</div>
      </ComponentCard>

      <ComponentCard zh="玻璃拟态" en="Glassmorphism">
        <div className="flex h-32 w-full items-center justify-center rounded-lg bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 p-4">
          <div className="rounded-xl border border-white/40 bg-white/25 px-6 py-4 text-sm font-medium text-white shadow-lg backdrop-blur-md">
            半透明磨砂玻璃
          </div>
        </div>
      </ComponentCard>

      <ComponentCard zh="3D 翻转卡片" en="3D Flip Card (hover)">
        <div className="flip-card h-32 w-48 cursor-pointer" key={flipKey} onClick={() => setFlipKey((k) => k + 1)}>
          <div className="flip-card-inner">
            <div className="flip-card-front flex items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-sm font-medium text-white">
              悬停翻面
            </div>
            <div className="flip-card-back flex items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 text-sm font-medium text-white">
              背面 rotateY(180°)
            </div>
          </div>
        </div>
      </ComponentCard>

      <ComponentCard zh="滚动入场" en="Fade In Up (whileInView)" vertical>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.6 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full rounded-lg bg-violet-50 px-4 py-3 text-center text-sm text-violet-700"
        >
          滚动到这里时淡入上移
        </motion.div>
      </ComponentCard>

      <ComponentCard zh="交错入场" en="Stagger Children (Framer Motion)" vertical>
        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
          className="w-full space-y-2"
        >
          {['第一项', '第二项', '第三项'].map((t) => (
            <motion.li key={t} variants={staggerItem} className="rounded-md bg-sky-50 px-3 py-1.5 text-sm text-sky-700">
              {t}
            </motion.li>
          ))}
        </motion.ul>
      </ComponentCard>

      <ComponentCard zh="拖拽手势" en="Drag Gesture (Framer Motion)">
        <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-zinc-300">
          <motion.div
            drag
            dragConstraints={{ left: -70, right: 70, top: -30, bottom: 30 }}
            dragElastic={0.2}
            className="cursor-grab rounded-full bg-gradient-to-br from-amber-400 to-orange-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg active:cursor-grabbing"
          >
            拖我试试
          </motion.div>
        </div>
      </ComponentCard>

      <ComponentCard zh="弹簧交互动画" en="Spring Hover / Tap">
        <motion.button
          whileHover={{ scale: 1.08, rotate: -2 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className="rounded-lg bg-emerald-500 px-6 py-3 text-sm font-medium text-white shadow-md"
        >
          悬停放大 · 按下回弹
        </motion.button>
      </ComponentCard>

      <ComponentCard zh="数字滚动" en="Count Up (Framer Motion)" vertical>
        <CountUp to={2026} />
        <span className="text-xs text-zinc-400">进入视口后从 0 滚动到目标值</span>
      </ComponentCard>

      <ComponentCard zh="霓虹发光边框" en="Neon Glow Border">
        <div className="neon-border rounded-xl bg-zinc-900 px-6 py-4 text-sm font-medium text-cyan-300">
          border + box-shadow 发光
        </div>
      </ComponentCard>

      <ComponentCard zh="加载动画组合" en="Loading Spinners">
        <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-zinc-200 border-t-blue-500" />
        <div className="h-8 w-8 animate-ping rounded-full bg-rose-400/70" />
        <div className="h-8 w-8 animate-bounce rounded-full bg-violet-500" />
        <div className="h-8 w-8 animate-pulse rounded-lg bg-amber-400" />
      </ComponentCard>
    </SectionShell>
  )
}
