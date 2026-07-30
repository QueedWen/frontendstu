import { useId, useState, type ReactNode } from 'react'
import { Button } from 'antd'

type ChoiceOption = {
  value: string
  label: string
}

const stageClass =
  'flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm'
const controlButtonClass =
  'min-h-11 rounded-lg px-3 text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2'

function TypographyStage({
  eyebrow,
  title,
  description,
  controls,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  controls?: ReactNode
  children: ReactNode
}) {
  return (
    <section className={stageClass}>
      <header className="flex min-w-0 flex-col gap-3 border-b border-zinc-200 px-4 py-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-indigo-700">
            {eyebrow}
          </p>
          <p className="mt-1 text-base font-semibold tracking-tight text-zinc-950">
            {title}
          </p>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-zinc-500">
            {description}
          </p>
        </div>
        {controls && <div className="min-w-0 shrink-0">{controls}</div>}
      </header>
      <div className="min-h-0 min-w-0 flex-1 bg-zinc-50/70 p-3 sm:p-5">{children}</div>
    </section>
  )
}

function ChoiceGroup({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: ChoiceOption[]
  onChange: (value: string) => void
}) {
  return (
    <div
      aria-label={label}
      className="inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-zinc-200 bg-white p-1"
      role="group"
    >
      {options.map((option) => {
        const selected = option.value === value

        return (
          <button
            key={option.value}
            aria-pressed={selected}
            className={`${controlButtonClass} ${
              selected
                ? 'bg-zinc-900 text-white'
                : 'bg-transparent text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
            }`}
            onClick={() => onChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

function ToggleButton({
  checked,
  label,
  onChange,
}: {
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}) {
  return (
    <button
      aria-checked={checked}
      className={`${controlButtonClass} inline-flex items-center gap-2 border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300`}
      onClick={() => onChange(!checked)}
      role="switch"
      type="button"
    >
      <span
        aria-hidden="true"
        className={`relative h-5 w-9 rounded-full transition ${
          checked ? 'bg-indigo-600' : 'bg-zinc-300'
        }`}
      >
        <span
          className={`absolute top-0.5 size-4 rounded-full bg-white shadow-sm transition ${
            checked ? 'left-[18px]' : 'left-0.5'
          }`}
        />
      </span>
      {label}
    </button>
  )
}

export function PageTitleHierarchy() {
  const [density, setDensity] = useState('relaxed')
  const [showContext, setShowContext] = useState(true)
  const [actionMessage, setActionMessage] = useState('尚未生成简报')
  const compact = density === 'compact'

  return (
    <TypographyStage
      controls={
        <ChoiceGroup
          label="标题区域密度"
          onChange={setDensity}
          options={[
            { value: 'relaxed', label: '舒展' },
            { value: 'compact', label: '紧凑' },
          ]}
          value={density}
        />
      }
      description="用层级、间距和语义建立阅读入口，不依赖字号无限放大。"
      eyebrow="INFORMATION HIERARCHY"
      title="页面标题与上下文层级"
    >
      <article
        aria-labelledby="page-title-demo"
        className={`min-w-0 rounded-xl border border-zinc-200 bg-white ${
          compact ? 'p-4' : 'p-5 sm:p-7'
        }`}
      >
        <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            {showContext && (
              <nav aria-label="面包屑">
                <ol className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                  <li>
                    <a
                      className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-zinc-900 sm:min-w-0 sm:justify-start"
                      href="#workspace"
                    >
                      工作台
                    </a>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <a
                      className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-zinc-900 sm:min-w-0 sm:justify-start"
                      href="#reports"
                    >
                      经营报告
                    </a>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-zinc-700">
                    华东区域
                  </li>
                </ol>
              </nav>
            )}

            <p
              className={`font-medium text-indigo-700 ${
                compact ? 'mt-2 text-[11px]' : 'mt-4 text-xs'
              }`}
            >
              2026 年第二季度 · 已复核
            </p>
            <h2
              className={`max-w-3xl font-semibold tracking-[-0.025em] text-zinc-950 ${
                compact
                  ? 'mt-1 text-xl leading-7'
                  : 'mt-2 text-2xl leading-8 sm:text-3xl sm:leading-10'
              }`}
              id="page-title-demo"
            >
              华东区域经营质量报告
            </h2>
            <p
              className={`max-w-2xl text-zinc-600 ${
                compact ? 'mt-1 text-sm leading-6' : 'mt-3 text-sm leading-6 sm:text-base'
              }`}
            >
              聚焦收入质量、续约风险与本季度需要管理层决策的三个关键问题。
            </p>

            <dl
              className={`flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-500 ${
                compact ? 'mt-3' : 'mt-5'
              }`}
            >
              <div className="flex gap-1.5">
                <dt>负责人</dt>
                <dd className="font-medium text-zinc-700">林知夏</dd>
              </div>
              <div className="flex gap-1.5">
                <dt>更新于</dt>
                <dd className="font-medium text-zinc-700">
                  <time dateTime="2026-07-29T10:30:00+08:00">今天 10:30</time>
                </dd>
              </div>
              <div className="flex gap-1.5">
                <dt>可见范围</dt>
                <dd className="font-medium text-zinc-700">管理团队</dd>
              </div>
            </dl>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <Button
              className="!min-h-11"
              onClick={() => setActionMessage('页面链接已复制')}
            >
              分享
            </Button>
            <Button
              className="!min-h-11"
              onClick={() => setActionMessage('简报已生成，可进入下一步复核')}
              type="primary"
            >
              生成简报
            </Button>
          </div>
        </div>

        <footer className="mt-5 flex flex-col gap-2 border-t border-zinc-100 pt-3 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p aria-live="polite">{actionMessage}</p>
          <ToggleButton
            checked={showContext}
            label="显示导航上下文"
            onChange={setShowContext}
          />
        </footer>
      </article>
    </TypographyStage>
  )
}

export function LongFormReadingTypography() {
  const [fontSize, setFontSize] = useState('17')
  const [measure, setMeasure] = useState('comfortable')
  const [showNotes, setShowNotes] = useState(true)
  const articleId = useId()
  const lineLength = measure === 'comfortable' ? 'max-w-[66ch]' : 'max-w-[54ch]'

  return (
    <TypographyStage
      controls={
        <ChoiceGroup
          label="正文字号"
          onChange={setFontSize}
          options={[
            { value: '15', label: '15px' },
            { value: '17', label: '17px' },
            { value: '19', label: '19px' },
          ]}
          value={fontSize}
        />
      }
      description="限制行长、提高行距，并让标题、导语、正文和旁注承担不同职责。"
      eyebrow="READING RHYTHM"
      title="中文长文阅读排版"
    >
      <div className="min-w-0 rounded-xl border border-zinc-200 bg-white px-4 py-6 sm:px-8 sm:py-9">
        <article
          aria-labelledby={articleId}
          className={`mx-auto min-w-0 ${lineLength}`}
          style={{ fontSize: `${fontSize}px` }}
        >
          <header className="border-b border-zinc-200 pb-5">
            <p className="text-[0.7em] font-semibold tracking-[0.16em] text-indigo-700">
              产品思考 · 第 18 期
            </p>
            <h2
              className="mt-2 text-[1.75em] font-semibold leading-[1.25] tracking-[-0.025em] text-zinc-950"
              id={articleId}
            >
              当信息变多，我们真正需要的是更好的阅读节奏
            </h2>
            <p className="mt-3 text-[1.05em] leading-[1.75] text-zinc-600">
              好的长文界面不是把内容塞进一张白卡，而是帮助读者判断：从哪里开始、什么值得停留，以及何时可以略过。
            </p>
            <p className="mt-4 text-[0.75em] text-zinc-500">
              文 / 周岚 · <time dateTime="2026-07-24">2026 年 7 月 24 日</time> ·
              预计阅读 6 分钟
            </p>
          </header>

          <div className="mt-6 space-y-[1.35em] leading-[1.9] text-zinc-800">
            <p>
              阅读体验首先由一行文字的长度决定。行长过宽时，视线从行尾回到下一行开头需要额外定位；行长过窄时，频繁换行又会打断语义。对以中文为主的内容来说，稳定的内容宽度通常比“铺满屏幕”更值得优先考虑。
            </p>
            <blockquote className="border-l-2 border-indigo-500 pl-4 text-[1.05em] font-medium leading-[1.8] text-zinc-700">
              排版不是内容最后的装饰，它本身就是信息架构的一部分。
            </blockquote>
            <p>
              其次是垂直节奏。标题之后需要一段明确的呼吸空间，段落之间也应比普通换行更宽。读者由此感知文章结构，而不必依赖更多边框、阴影和颜色。
            </p>

            {showNotes && (
              <aside
                aria-label="阅读旁注"
                className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[0.82em] leading-6 text-amber-950"
              >
                <strong className="font-semibold">旁注：</strong>
                当前正文行长为 {measure === 'comfortable' ? '约 66' : '约 54'} 个英文字符宽度，
                中文实际字数会受字体与标点影响。
              </aside>
            )}

            <h3 className="pt-2 text-[1.25em] font-semibold leading-snug tracking-tight text-zinc-950">
              让界面退后一步
            </h3>
            <p>
              当正文已经建立清晰层级，工具栏、目录和推荐内容就不必同时争夺注意力。真正克制的阅读界面，会让辅助功能在需要时出现，也允许读者在长时间阅读中保持连续。
            </p>
          </div>
        </article>

        <footer className="mx-auto mt-7 flex max-w-[66ch] flex-col gap-2 border-t border-zinc-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <ChoiceGroup
            label="正文行长"
            onChange={setMeasure}
            options={[
              { value: 'comfortable', label: '舒适行长' },
              { value: 'focused', label: '专注行长' },
            ]}
            value={measure}
          />
          <ToggleButton
            checked={showNotes}
            label="显示旁注"
            onChange={setShowNotes}
          />
        </footer>
      </div>
    </TypographyStage>
  )
}

type DisclosureLevel = 'summary' | 'evidence' | 'method'

export function ProgressiveTextDisclosure() {
  const [level, setLevel] = useState<DisclosureLevel>('summary')
  const contentId = useId()
  const order: DisclosureLevel[] = ['summary', 'evidence', 'method']
  const levelIndex = order.indexOf(level)

  const advance = () => {
    setLevel(order[Math.min(levelIndex + 1, order.length - 1)])
  }

  return (
    <TypographyStage
      description="先给结论，再按意图展开证据与方法，避免让所有细节同时出现。"
      eyebrow="PROGRESSIVE DISCLOSURE"
      title="渐进式文字披露"
    >
      <article
        aria-labelledby={`${contentId}-title`}
        className="mx-auto min-w-0 max-w-3xl rounded-xl border border-zinc-200 bg-white p-4 sm:p-6"
      >
        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-medium text-emerald-800">
              建议继续
            </span>
            <span className="text-zinc-500">置信度：中高 · 3 项依据</span>
          </div>
          <h2
            className="mt-3 text-xl font-semibold leading-8 tracking-tight text-zinc-950"
            id={`${contentId}-title`}
          >
            建议将试点范围扩大到 3 个直营网点
          </h2>
          <p className="mt-2 text-sm leading-7 text-zinc-700">
            过去四周的完成率稳定高于基线，且一线人员反馈的主要问题已从流程障碍转为培训熟练度。
          </p>
        </header>

        <div className="mt-5 space-y-4" id={contentId}>
          {levelIndex >= 1 && (
            <section aria-labelledby={`${contentId}-evidence`}>
              <h3
                className="text-sm font-semibold text-zinc-950"
                id={`${contentId}-evidence`}
              >
                支撑证据
              </h3>
              <ul className="mt-2 space-y-2 text-sm leading-6 text-zinc-700">
                <li className="flex gap-3">
                  <span aria-hidden="true" className="font-semibold text-indigo-600">
                    01
                  </span>
                  <span>试点完成率从 71% 提升至 86%，连续三周高于目标线。</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="font-semibold text-indigo-600">
                    02
                  </span>
                  <span>平均处理时长下降 18%，高峰期排队没有明显反弹。</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="font-semibold text-indigo-600">
                    03
                  </span>
                  <span>12 位参与者中有 9 位认为新流程更容易解释给客户。</span>
                </li>
              </ul>
            </section>
          )}

          {levelIndex >= 2 && (
            <section
              aria-labelledby={`${contentId}-method`}
              className="rounded-lg bg-zinc-50 p-4"
            >
              <h3
                className="text-sm font-semibold text-zinc-950"
                id={`${contentId}-method`}
              >
                口径与限制
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                数据窗口为 2026 年 6 月 22 日至 7 月 19 日，仅覆盖直营网点。样本尚未包含加盟门店，
                因此结论不能直接外推到全部区域；扩大试点后应继续保留对照组。
              </p>
            </section>
          )}
        </div>

        <footer className="mt-5 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-4">
          {levelIndex < order.length - 1 ? (
            <Button
              aria-controls={contentId}
              aria-expanded={levelIndex > 0}
              className="!min-h-11"
              onClick={advance}
              type="primary"
            >
              {level === 'summary' ? '查看支撑证据' : '查看口径与限制'}
            </Button>
          ) : (
            <Button
              aria-controls={contentId}
              aria-expanded="true"
              className="!min-h-11"
              onClick={() => setLevel('summary')}
            >
              收起到结论
            </Button>
          )}
          {levelIndex > 0 && levelIndex < order.length - 1 && (
            <Button className="!min-h-11" onClick={() => setLevel('summary')}>
              收起
            </Button>
          )}
          <p aria-live="polite" className="text-xs text-zinc-500">
            当前展示：{level === 'summary' ? '结论' : level === 'evidence' ? '结论与证据' : '完整说明'}
          </p>
        </footer>
      </article>
    </TypographyStage>
  )
}

type Metric = {
  key: string
  label: string
  value: string
  unit: string
  rawValue: number
  delta: string
  deltaLabel: string
  precision: string
}

const METRICS: Metric[] = [
  {
    key: 'revenue',
    label: '确认收入',
    value: '2,846,320.00',
    unit: '元',
    rawValue: 2846320,
    delta: '+12.4%',
    deltaLabel: '较上月增加',
    precision: '精确到分',
  },
  {
    key: 'conversion',
    label: '签约转化率',
    value: '12.68',
    unit: '%',
    rawValue: 0.1268,
    delta: '+1.7 个百分点',
    deltaLabel: '较上月提高',
    precision: '基于 18,420 条线索',
  },
  {
    key: 'latency',
    label: '接口响应耗时',
    value: '386',
    unit: 'ms',
    rawValue: 386,
    delta: '-42 ms',
    deltaLabel: '较昨日缩短',
    precision: 'P95 · 近 24 小时',
  },
  {
    key: 'storage',
    label: '归档数据量',
    value: '1.25',
    unit: 'TB',
    rawValue: 1.25,
    delta: '+86 GB',
    deltaLabel: '本周新增',
    precision: '十进制单位',
  },
]

export function NumericUnitTypography() {
  const [metricKey, setMetricKey] = useState(METRICS[0].key)
  const [showComparison, setShowComparison] = useState(true)
  const activeMetric = METRICS.find((metric) => metric.key === metricKey) ?? METRICS[0]

  return (
    <TypographyStage
      controls={
        <ToggleButton
          checked={showComparison}
          label="显示比较口径"
          onChange={setShowComparison}
        />
      }
      description="数字、单位、精度与比较口径分层呈现，并保持列宽稳定。"
      eyebrow="NUMERIC VOICE"
      title="数字、金额与单位排版"
    >
      <div className="grid min-w-0 gap-3">
        <article
          aria-labelledby="numeric-title"
          className="min-w-0 rounded-xl bg-zinc-950 p-5 text-white sm:p-7"
        >
          <p className="text-xs font-medium text-zinc-400">本期核心指标</p>
          <h2 className="mt-1 text-base font-semibold" id="numeric-title">
            {activeMetric.label}
          </h2>
          <p className="mt-5 flex min-w-0 flex-wrap items-baseline gap-x-2 font-mono [font-variant-numeric:tabular-nums_lining-nums]">
            <data
              className="min-w-0 whitespace-nowrap text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.045em]"
              value={activeMetric.rawValue}
            >
              {activeMetric.value}
            </data>
            <span className="text-base font-medium tracking-normal text-zinc-400 sm:text-xl">
              {activeMetric.unit}
            </span>
          </p>

          <div className="mt-5 min-h-12 border-t border-white/10 pt-4 text-sm">
            {showComparison ? (
              <p className="flex flex-wrap items-baseline gap-2">
                <strong className="font-mono font-semibold text-emerald-300 [font-variant-numeric:tabular-nums]">
                  {activeMetric.delta}
                </strong>
                <span className="text-zinc-400">{activeMetric.deltaLabel}</span>
              </p>
            ) : (
              <p className="text-zinc-400">比较口径已隐藏</p>
            )}
            <p className="mt-1 text-xs text-zinc-500">{activeMetric.precision}</p>
          </div>
        </article>

        <nav
          aria-label="切换指标"
          className="min-w-0 rounded-xl border border-zinc-200 bg-white p-2"
        >
          <ul className="grid gap-1">
            {METRICS.map((metric) => {
              const selected = metric.key === activeMetric.key

              return (
                <li key={metric.key}>
                  <button
                    aria-current={selected ? 'true' : undefined}
                    className={`${controlButtonClass} flex w-full min-w-0 items-center justify-between gap-3 px-3 text-left ${
                      selected
                        ? 'bg-indigo-50 text-indigo-950 ring-1 ring-inset ring-indigo-200'
                        : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950'
                    }`}
                    onClick={() => setMetricKey(metric.key)}
                    type="button"
                  >
                    <span className="min-w-0 truncate">{metric.label}</span>
                    <span className="shrink-0 font-mono text-xs [font-variant-numeric:tabular-nums]">
                      {metric.value}
                      {metric.unit}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </TypographyStage>
  )
}

type CitationMarkerProps = {
  number: number
  active: boolean
  onSelect: (number: number) => void
}

function CitationMarker({ number, active, onSelect }: CitationMarkerProps) {
  return (
    <sup className="mx-[-0.4rem] inline-flex h-11 w-11 translate-y-0 items-center justify-center align-middle">
      <button
        aria-label={`查看引用 ${number}`}
        aria-pressed={active}
        className={`flex size-11 items-center justify-center rounded-lg text-xs font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-indigo-500 ${
          active
            ? 'bg-indigo-100 text-indigo-900'
            : 'text-indigo-700 hover:bg-indigo-50'
        }`}
        onClick={() => onSelect(number)}
        type="button"
      >
        [{number}]
      </button>
    </sup>
  )
}

const CITATIONS = [
  {
    number: 1,
    title: '中国互联网络信息中心：第 56 次《中国互联网络发展状况统计报告》',
    meta: '2025 年 7 月，第 42 页',
    note: '用于说明网络使用场景的结构变化。',
  },
  {
    number: 2,
    title: 'W3C：Web Content Accessibility Guidelines (WCAG) 2.2',
    meta: 'Recommendation，2023-10-05',
    note: '用于说明可操作目标与可访问性要求。',
  },
  {
    number: 3,
    title: '内部用户研究：企业工作台阅读行为观察',
    meta: '样本 n=24，2026 年 6 月',
    note: '定性结论仅适用于本轮受访者，不作总体推断。',
  },
]

export function CitationFootnoteTypography() {
  const [activeCitation, setActiveCitation] = useState(1)
  const articleId = useId()
  const activeSource = CITATIONS.find(
    (citation) => citation.number === activeCitation,
  ) ?? CITATIONS[0]

  return (
    <TypographyStage
      description="引用标记容易定位、来源层级清楚，并为不确定性保留说明空间。"
      eyebrow="SOURCE & EVIDENCE"
      title="引用、脚注与来源排版"
    >
      <article className="min-w-0 rounded-xl border border-zinc-200 bg-white p-4 sm:p-7">
        <div className="mx-auto min-w-0 max-w-[68ch]">
          <header>
            <p className="text-xs font-medium text-indigo-700">研究摘要</p>
            <h2
              className="mt-2 text-xl font-semibold leading-8 tracking-tight text-zinc-950"
              id={`${articleId}-title`}
            >
              让“依据是什么”成为正文的一部分
            </h2>
          </header>

          <div className="mt-4 space-y-4 text-[15px] leading-8 text-zinc-700">
            <p>
              当工作台承载决策信息时，结论旁边应提供足够近的出处。行业数据可以帮助读者理解背景
              <CitationMarker
                active={activeCitation === 1}
                number={1}
                onSelect={setActiveCitation}
              />
              ，规范文件则用来界定设计底线
              <CitationMarker
                active={activeCitation === 2}
                number={2}
                onSelect={setActiveCitation}
              />
              。
            </p>
            <p>
              定性访谈适合解释“为什么”，却不能伪装成普遍统计结论
              <CitationMarker
                active={activeCitation === 3}
                number={3}
                onSelect={setActiveCitation}
              />
              。在脚注中写清样本和限制，比添加一个模糊的“研究显示”更可信。
            </p>
          </div>

          <aside
            aria-live="polite"
            className="mt-5 rounded-lg border border-indigo-200 bg-indigo-50 p-4"
          >
            <p className="text-xs font-semibold text-indigo-800">
              当前引用 [{activeSource.number}]
            </p>
            <p className="mt-1 text-sm font-medium leading-6 text-indigo-950">
              <cite className="not-italic">{activeSource.title}</cite>
            </p>
            <p className="mt-1 text-xs leading-5 text-indigo-800">
              {activeSource.meta} · {activeSource.note}
            </p>
          </aside>

          <footer className="mt-7 border-t border-zinc-200 pt-4">
            <h3 className="text-sm font-semibold text-zinc-950">参考资料</h3>
            <ol className="mt-2 space-y-1">
              {CITATIONS.map((citation) => (
                <li key={citation.number}>
                  <button
                    aria-current={
                      citation.number === activeCitation ? 'true' : undefined
                    }
                    className={`${controlButtonClass} flex w-full min-w-0 items-start gap-2 px-2 py-2 text-left leading-6 ${
                      citation.number === activeCitation
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'text-zinc-600 hover:bg-zinc-50'
                    }`}
                    onClick={() => setActiveCitation(citation.number)}
                    type="button"
                  >
                    <span className="shrink-0 font-mono text-xs">
                      [{citation.number}]
                    </span>
                    <cite className="min-w-0 not-italic">{citation.title}</cite>
                  </button>
                </li>
              ))}
            </ol>
          </footer>
        </div>
      </article>
    </TypographyStage>
  )
}

type ClauseKey = '2.1' | '2.2' | '2.3'

function DefinedTerm({
  children,
  highlighted,
}: {
  children: ReactNode
  highlighted: boolean
}) {
  return highlighted ? (
    <mark className="rounded bg-amber-100 px-1 text-amber-950">{children}</mark>
  ) : (
    <span>{children}</span>
  )
}

export function LegalClauseTypography() {
  const [activeClause, setActiveClause] = useState<ClauseKey>('2.1')
  const [showTerms, setShowTerms] = useState(true)
  const clauseId = useId()

  return (
    <TypographyStage
      controls={
        <ToggleButton
          checked={showTerms}
          label="标记定义词"
          onChange={setShowTerms}
        />
      }
      description="编号、定义词和例外条件必须可追踪，不能只用加粗制造层级。"
      eyebrow="POLICY & AGREEMENT"
      title="法律条款与制度文本"
    >
      <div className="grid min-w-0 gap-3 md:grid-cols-[12rem_minmax(0,1fr)]">
        <nav
          aria-label="条款目录"
          className="min-w-0 rounded-xl border border-zinc-200 bg-white p-2"
        >
          <p className="px-3 pb-2 pt-1 text-xs font-semibold text-zinc-500">
            第二章 · 数据处理
          </p>
          {(
            [
              ['2.1', '处理目的'],
              ['2.2', '保存期限'],
              ['2.3', '删除与例外'],
            ] as const
          ).map(([key, label]) => {
            const selected = activeClause === key

            return (
              <button
                key={key}
                aria-current={selected ? 'location' : undefined}
                className={`${controlButtonClass} mb-1 flex w-full items-center justify-between gap-2 px-3 text-left ${
                  selected
                    ? 'bg-indigo-50 text-indigo-950 ring-1 ring-inset ring-indigo-200'
                    : 'text-zinc-600 hover:bg-zinc-50'
                }`}
                onClick={() => setActiveClause(key)}
                type="button"
              >
                <span>
                  <span className="mr-2 font-mono text-xs">{key}</span>
                  {label}
                </span>
                {selected && (
                  <span className="text-[11px] font-medium">正在阅读</span>
                )}
              </button>
            )
          })}
        </nav>

        <article
          aria-labelledby={`${clauseId}-title`}
          className="min-w-0 rounded-xl border border-zinc-200 bg-white p-4 sm:p-7"
        >
          <header className="border-b border-zinc-200 pb-4">
            <p className="text-xs font-medium text-zinc-500">数据处理附录 · 版本 3.2</p>
            <h2
              className="mt-2 font-serif text-xl font-semibold leading-8 text-zinc-950"
              id={`${clauseId}-title`}
            >
              第 2 条 数据保存与删除
            </h2>
          </header>

          <ol className="mt-5 space-y-5 text-sm leading-7 text-zinc-700">
            <li
              className={`rounded-lg p-3 ${
                activeClause === '2.1' ? 'bg-indigo-50 ring-1 ring-indigo-200' : ''
              }`}
            >
              <h3 className="font-semibold text-zinc-950">
                <span className="mr-2 font-mono text-xs">2.1</span>
                处理目的
              </h3>
              <p className="mt-1">
                受托方仅可为履行本协议约定的服务处理
                <DefinedTerm highlighted={showTerms}>客户数据</DefinedTerm>
                ，不得将其用于广告画像、独立产品训练或任何未获书面授权的目的。
              </p>
            </li>
            <li
              className={`rounded-lg p-3 ${
                activeClause === '2.2' ? 'bg-indigo-50 ring-1 ring-indigo-200' : ''
              }`}
            >
              <h3 className="font-semibold text-zinc-950">
                <span className="mr-2 font-mono text-xs">2.2</span>
                保存期限
              </h3>
              <p className="mt-1">
                除非适用法律另有要求，
                <DefinedTerm highlighted={showTerms}>客户数据</DefinedTerm>
                的保存时间不得超过提供服务所必需的期限，且最长不超过协议终止后九十（90）日。
              </p>
            </li>
            <li
              className={`rounded-lg p-3 ${
                activeClause === '2.3' ? 'bg-indigo-50 ring-1 ring-indigo-200' : ''
              }`}
            >
              <h3 className="font-semibold text-zinc-950">
                <span className="mr-2 font-mono text-xs">2.3</span>
                删除与例外
              </h3>
              <p className="mt-1">
                收到有效删除请求后，受托方应在三十（30）日内完成删除并提供记录。
                <strong className="font-semibold text-zinc-950">但是，</strong>
                为履行法定义务而必须留存的副本除外；此类副本应隔离保存并限制访问。
              </p>
            </li>
          </ol>

          <aside className="mt-5 border-t border-zinc-200 pt-4 text-xs leading-5 text-zinc-500">
            <p>
              定义：本条所称“客户数据”，指由客户或其授权用户提交、生成或指示处理的数据。
            </p>
          </aside>
        </article>
      </div>
    </TypographyStage>
  )
}

function InlineEditorialDiff() {
  return (
    <p className="text-[15px] leading-8 text-zinc-700">
      新版工作台将在
      <del className="mx-1 rounded bg-rose-100 px-1 text-rose-950 line-through decoration-2">
        下周一全面上线
        <span className="sr-only">（删除）</span>
      </del>
      <ins className="mx-1 rounded bg-emerald-100 px-1 text-emerald-950 no-underline ring-1 ring-inset ring-emerald-300">
        8 月 3 日起分批开放
        <span className="sr-only">（新增）</span>
      </ins>
      。首批范围为
      <del className="mx-1 rounded bg-rose-100 px-1 text-rose-950 line-through decoration-2">
        所有企业客户
        <span className="sr-only">（删除）</span>
      </del>
      <ins className="mx-1 rounded bg-emerald-100 px-1 text-emerald-950 no-underline ring-1 ring-inset ring-emerald-300">
        已完成管理员培训的企业
        <span className="sr-only">（新增）</span>
      </ins>
      ，其他客户将在验证稳定性后收到站内通知。
    </p>
  )
}

export function EditorialDiffTypography() {
  const [view, setView] = useState('inline')
  const [accepted, setAccepted] = useState(false)

  return (
    <TypographyStage
      controls={
        <ChoiceGroup
          label="差异查看方式"
          onChange={setView}
          options={[
            { value: 'inline', label: '行内差异' },
            { value: 'split', label: '左右对照' },
          ]}
          value={view}
        />
      }
      description="删除与新增同时具有文字标签、语义元素和视觉样式；手机端固定使用行内差异。"
      eyebrow="EDITORIAL REVIEW"
      title="文案修订与差异排版"
    >
      <article className="min-w-0 rounded-xl border border-zinc-200 bg-white p-4 sm:p-6">
        <header className="flex min-w-0 flex-col gap-3 border-b border-zinc-200 pb-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-medium text-indigo-700">发布公告 · 第 4 轮修订</p>
            <h2 className="mt-1 text-lg font-semibold text-zinc-950">
              企业工作台灰度发布说明
            </h2>
            <p className="mt-1 text-xs text-zinc-500">编辑：孟然 · 2 分钟前</p>
          </div>
          <span
            className={`inline-flex min-h-8 items-center self-start rounded-full px-3 text-xs font-medium ${
              accepted
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-amber-100 text-amber-900'
            }`}
          >
            {accepted ? '已接受本轮修订' : '等待审阅'}
          </span>
        </header>

        <div className="mt-5 min-w-0">
          {view === 'inline' && <InlineEditorialDiff />}

          {view === 'split' && (
            <>
              <p className="mb-3 text-xs text-zinc-500 sm:hidden">
                小屏幕已自动使用行内差异，避免左右栏压缩正文。
              </p>
              <div className="sm:hidden">
                <InlineEditorialDiff />
              </div>
              <div className="hidden min-w-0 gap-3 sm:grid sm:grid-cols-2">
                <section
                  aria-labelledby="before-copy"
                  className="min-w-0 rounded-lg border border-rose-200 bg-rose-50/60 p-4"
                >
                  <h3 className="text-xs font-semibold text-rose-900" id="before-copy">
                    修改前
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-zinc-700">
                    新版工作台将在下周一全面上线。首批范围为所有企业客户，其他客户将在验证稳定性后收到站内通知。
                  </p>
                </section>
                <section
                  aria-labelledby="after-copy"
                  className="min-w-0 rounded-lg border border-emerald-200 bg-emerald-50/60 p-4"
                >
                  <h3 className="text-xs font-semibold text-emerald-900" id="after-copy">
                    修改后
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-zinc-700">
                    新版工作台将在 8 月 3 日起分批开放。首批范围为已完成管理员培训的企业，
                    其他客户将在验证稳定性后收到站内通知。
                  </p>
                </section>
              </div>
            </>
          )}
        </div>

        <footer className="mt-5 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-4">
          <Button
            className="!min-h-11"
            onClick={() => setAccepted((current) => !current)}
            type={accepted ? 'default' : 'primary'}
          >
            {accepted ? '撤回接受' : '接受修订'}
          </Button>
          <p aria-live="polite" className="text-xs text-zinc-500">
            {accepted ? '修订已纳入待发布版本' : '修订尚未纳入待发布版本'}
          </p>
        </footer>
      </article>
    </TypographyStage>
  )
}

export function MixedScriptTechnicalTypography() {
  const [mode, setMode] = useState('reading')
  const [showAnnotations, setShowAnnotations] = useState(false)

  return (
    <TypographyStage
      controls={
        <ChoiceGroup
          label="技术文本密度"
          onChange={setMode}
          options={[
            { value: 'reading', label: '阅读模式' },
            { value: 'compact', label: '紧凑模式' },
          ]}
          value={mode}
        />
      }
      description="中文、英文缩写、数字、代码和长链接各自使用合适的字形与换行策略。"
      eyebrow="MIXED SCRIPT"
      title="中英混排与技术文本"
    >
      <article
        className={`min-w-0 rounded-xl border border-zinc-200 bg-white ${
          mode === 'compact' ? 'p-4' : 'p-5 sm:p-7'
        }`}
      >
        <header className="border-b border-zinc-200 pb-4">
          <p className="text-xs font-medium tracking-wide text-indigo-700">
            API CHANGELOG · v2.4.0
          </p>
          <h2 className="mt-2 text-xl font-semibold leading-8 tracking-tight text-zinc-950">
            批量任务接口新增幂等键与局部重试
          </h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            面向使用 <abbr title="Software Development Kit">SDK</abbr> 接入的研发团队，
            本次更新不会改变现有成功响应结构。
          </p>
        </header>

        <div
          className={`min-w-0 text-zinc-700 ${
            mode === 'compact'
              ? 'mt-4 space-y-3 text-sm leading-6'
              : 'mt-5 space-y-5 text-[15px] leading-8'
          }`}
        >
          <p className="break-words">
            客户端现在可以在请求头中传入
            <code className="mx-1 rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.9em] text-zinc-950">
              Idempotency-Key
            </code>
            。服务端会在 <span className="font-mono [font-variant-numeric:tabular-nums]">24 h</span>
            内复用同一业务请求的处理结果，并通过
            <code className="mx-1 rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.9em] text-zinc-950">
              request_id
            </code>
            返回追踪标识。
          </p>

          {showAnnotations && (
            <aside className="grid gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-950 sm:grid-cols-3">
              <p>
                <strong>中文：</strong>使用正文比例字体
              </p>
              <p>
                <strong>API / SDK：</strong>保留英文边界
              </p>
              <p>
                <strong>代码 / 数字：</strong>使用等宽与齐宽数字
              </p>
            </aside>
          )}

          <section aria-labelledby="request-example" className="min-w-0">
            <h3 className="text-sm font-semibold text-zinc-950" id="request-example">
              请求示例
            </h3>
            <div className="mt-2 max-w-full overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
              <pre
                aria-label="批量任务接口 Bash 请求示例"
                className="min-w-max p-4 font-mono text-xs leading-6 text-zinc-200"
              >
                <code>{`curl --request POST "https://api.example.cn/v2/batch-jobs" \\
  --header "Idempotency-Key: order-import-20260729-000184" \\
  --data '{"retry_policy":{"max_attempts":3,"backoff_ms":800}}'`}</code>
              </pre>
            </div>
          </section>

          <section aria-labelledby="reference-url" className="min-w-0">
            <h3 className="text-sm font-semibold text-zinc-950" id="reference-url">
              完整参考地址
            </h3>
            <div className="mt-2 max-w-full overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2">
              <a
                className="inline-block min-h-11 min-w-max whitespace-nowrap py-3 font-mono text-xs text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                href="#api-reference"
              >
                https://developers.example.cn/reference/batch-jobs/idempotency-and-partial-retry?version=2026-07-29
              </a>
            </div>
          </section>
        </div>

        <footer className="mt-5 border-t border-zinc-200 pt-3">
          <ToggleButton
            checked={showAnnotations}
            label="显示排版标注"
            onChange={setShowAnnotations}
          />
        </footer>
      </article>
    </TypographyStage>
  )
}
