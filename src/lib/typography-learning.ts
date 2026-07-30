type TypographyPromptOptions = {
  title: string
  business: string
  model: string
  interaction: string
  mobile: string
  accessibility: string
}

function buildTypographyPrompt({
  title,
  business,
  model,
  interaction,
  mobile,
  accessibility,
}: TypographyPromptOptions) {
  return `请实现一个中文优先的${title}组件。

业务场景：${business}
排版心智模型：${model}
核心交互：${interaction}
响应式：桌面、平板和 375px 手机都要保持自然阅读顺序。${mobile}不得通过缩小到难以阅读来容纳内容，触控目标至少 44px。
内容状态：覆盖 loading 骨架、empty、内容加载 error、仅部分内容可用的 partial、超长标题、缺失元数据和只读态；状态文案不能造成布局大幅跳动。
可访问性：${accessibility}支持 200% 页面缩放、键盘操作、清晰焦点与高对比度；颜色不得成为唯一信息来源。
中文细节：处理长中文标题、中英文数字混排、全角标点、连续英文 / URL、金额与日期；避免任意断字和整页横向滚动。

使用 React 19、TypeScript、项目现有 Tailwind CSS 与已安装组件库的公开 API，不新增依赖。若参考开源项目，只采用公开 API 或信息架构，列出来源、版本、许可证与采用边界，不复制内部实现。请输出语义结构、受控状态、响应式实现、异常样例和验收清单。`
}

export const PAGE_TITLE_CODE_EXAMPLE = `import { useState } from "react"

export function PageTitleHierarchy() {
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable")

  return (
    <header className="rounded-xl border bg-white p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium text-violet-600">项目交付 / 华东区域</p>
          <h1 className="mt-1 text-balance text-2xl font-semibold tracking-tight text-zinc-950">
            客户数据中台二期实施计划
          </h1>
          <p className={density === "compact" ? "mt-1 text-xs text-zinc-500" : "mt-2 text-sm leading-6 text-zinc-500"}>
            负责人周晴 · 更新于 2026-07-29 14:30
          </p>
        </div>
        <button
          type="button"
          aria-pressed={density === "compact"}
          onClick={() => setDensity(density === "compact" ? "comfortable" : "compact")}
          className="min-h-11 shrink-0 rounded-lg border px-4 text-sm"
        >
          {density === "compact" ? "舒适密度" : "紧凑密度"}
        </button>
      </div>
      <section aria-labelledby="overview-heading" className="mt-6">
        <h2 id="overview-heading" className="text-lg font-semibold">项目概览</h2>
        <h3 className="mt-4 text-sm font-semibold">本周关键进展</h3>
      </section>
    </header>
  )
}`

export const LONG_FORM_CODE_EXAMPLE = `import { useState } from "react"

export function LongFormReadingTypography() {
  const [readingMode, setReadingMode] = useState<"standard" | "large">("standard")

  return (
    <section className="rounded-xl border bg-stone-50 p-4 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-zinc-500">制度解读 · 约 4 分钟</p>
        <button
          type="button"
          aria-pressed={readingMode === "large"}
          onClick={() => setReadingMode(readingMode === "large" ? "standard" : "large")}
          className="min-h-11 rounded-lg border bg-white px-4 text-sm"
        >
          {readingMode === "large" ? "标准字号" : "放大正文"}
        </button>
      </div>
      <article
        className={
          readingMode === "large"
            ? "mx-auto max-w-[42rem] text-[17px] leading-9 text-zinc-700"
            : "mx-auto max-w-[42rem] text-[15px] leading-8 text-zinc-700"
        }
      >
        <h1 className="text-balance text-2xl font-semibold leading-tight text-zinc-950">
          企业差旅制度调整说明
        </h1>
        <p className="mt-5">本次调整围绕住宿标准、审批链路与报销凭证展开。</p>
        <h2 className="mt-7 text-lg font-semibold text-zinc-900">为什么调整</h2>
        <p className="mt-3">制度文本应先说明结论，再交代原因和适用范围，避免让读者在长段落中寻找关键动作。</p>
      </article>
    </section>
  )
}`

export const DISCLOSURE_CODE_EXAMPLE = `import { useState } from "react"

const fullText =
  "客户反馈显示，权限配置入口较深，首次设置需要在多个页面往返。建议将常用角色模板前置，并在保存前展示影响成员、权限变化和审计范围。"

export function ProgressiveTextDisclosure() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section className="rounded-xl border bg-white p-4">
      <p className="text-xs font-medium text-zinc-500">AI 工单摘要</p>
      <p
        id="ticket-summary"
        className={"mt-3 text-sm leading-6 text-zinc-700 " + (expanded ? "" : "line-clamp-3")}
      >
        {fullText}
      </p>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="ticket-summary"
        onClick={() => setExpanded(!expanded)}
        className="mt-3 min-h-11 rounded-lg px-3 text-sm font-medium text-violet-700"
      >
        {expanded ? "收起全文" : "展开全文"}
      </button>
    </section>
  )
}`

export const NUMERIC_CODE_EXAMPLE = `import { useState } from "react"

const revenue = 2864300

export function NumericUnitTypography() {
  const [unit, setUnit] = useState<"yuan" | "wan">("wan")
  const value = unit === "wan" ? revenue / 10000 : revenue

  return (
    <section className="rounded-xl border bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs text-zinc-500">本月确认收入</p>
          <p className="mt-2 flex flex-wrap items-baseline gap-1 tabular-nums">
            <span className="text-3xl font-semibold tracking-tight text-zinc-950">
              {value.toLocaleString("zh-CN", { maximumFractionDigits: unit === "wan" ? 1 : 0 })}
            </span>
            <span className="text-sm text-zinc-500">{unit === "wan" ? "万元" : "元"}</span>
          </p>
          <p className="mt-2 text-xs text-emerald-700">较上月增加 8.4%</p>
        </div>
        <button
          type="button"
          onClick={() => setUnit(unit === "wan" ? "yuan" : "wan")}
          className="min-h-11 rounded-lg border px-4 text-sm"
        >
          切换为{unit === "wan" ? "元" : "万元"}
        </button>
      </div>
    </section>
  )
}`

export const CITATION_CODE_EXAMPLE = `import { useState } from "react"

const sources = [
  { id: "policy", label: "《差旅制度》4.2 节", excerpt: "住宿超标需直属负责人补充审批。" },
  { id: "finance", label: "财务答疑 2026-07", excerpt: "报销时需同时提交超标原因。" },
]

export function CitationFootnoteTypography() {
  const [activeSource, setActiveSource] = useState(sources[0].id)

  return (
    <article className="rounded-xl border bg-white p-5 text-sm leading-7 text-zinc-700">
      <p>
        上海地区住宿超过每晚 600 元时，需要补充审批和超标说明
        <button
          type="button"
          aria-label="查看来源 1：差旅制度 4.2 节"
          onClick={() => setActiveSource("policy")}
          className="mx-0.5 inline-flex min-h-11 min-w-11 items-center justify-center align-middle text-violet-700 underline"
        >
          [1]
        </button>
        。
      </p>
      <ol className="mt-5 border-t pt-4">
        {sources.map((source, index) => (
          <li
            key={source.id}
            className={activeSource === source.id ? "rounded-lg bg-violet-50 p-3" : "p-3"}
          >
            <strong>[{index + 1}] {source.label}</strong>
            <span className="mt-1 block text-xs text-zinc-500">{source.excerpt}</span>
          </li>
        ))}
      </ol>
    </article>
  )
}`

export const LEGAL_CODE_EXAMPLE = `import { useState } from "react"

const clauses = [
  { id: "scope", number: "一", title: "适用范围", body: "本条款适用于企业账号管理员与受邀成员。" },
  { id: "data", number: "二", title: "数据处理", body: "处理个人信息前，应明确目的、范围和保存期限。" },
  { id: "change", number: "三", title: "修订与通知", body: "重大变更将在生效前七日通过站内信通知。" },
]

export function LegalClauseTypography() {
  const [activeClause, setActiveClause] = useState(clauses[0].id)

  return (
    <section className="grid gap-4 rounded-xl border bg-white p-4 md:grid-cols-[12rem_minmax(0,1fr)]">
      <nav aria-label="协议条款目录" className="space-y-1">
        {clauses.map((clause) => (
          <button
            key={clause.id}
            type="button"
            aria-current={activeClause === clause.id ? "location" : undefined}
            onClick={() => setActiveClause(clause.id)}
            className="min-h-11 w-full rounded-lg px-3 text-left text-sm"
          >
            {clause.number}、{clause.title}
          </button>
        ))}
      </nav>
      <article className="min-w-0">
        {clauses.map((clause) => (
          <section key={clause.id} className="mb-6 scroll-mt-24">
            <h2 className="text-base font-semibold">{clause.number}、{clause.title}</h2>
            <p className="mt-2 text-sm leading-7 text-zinc-700">{clause.body}</p>
          </section>
        ))}
      </article>
    </section>
  )
}`

export const EDITORIAL_DIFF_CODE_EXAMPLE = `import { useState } from "react"

export function EditorialDiffTypography() {
  const [mode, setMode] = useState<"diff" | "final">("diff")
  const [accepted, setAccepted] = useState(false)

  return (
    <section className="rounded-xl border bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="修订查看方式" className="flex gap-2">
          {(["diff", "final"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={mode === item}
              onClick={() => setMode(item)}
              className="min-h-11 rounded-lg border px-4 text-sm"
            >
              {item === "diff" ? "查看差异" : "查看最终稿"}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setAccepted(!accepted)} className="min-h-11 rounded-lg bg-zinc-900 px-4 text-sm text-white">
          {accepted ? "撤销采纳" : "采纳修订"}
        </button>
      </div>
      <p className="mt-5 text-sm leading-8 text-zinc-700">
        本季度我们将
        {mode === "diff" && <del className="mx-1 rounded bg-rose-50 px-1"><span className="sr-only">删除：</span>尽快</del>}
        <ins className="mx-1 rounded bg-emerald-50 px-1 no-underline"><span className="sr-only">新增：</span>在 9 月 30 日前</ins>
        完成权限迁移，并向受影响管理员发送通知。
      </p>
    </section>
  )
}`

export const MIXED_SCRIPT_CODE_EXAMPLE = `import { useState } from "react"

const sample = "调用 POST /v1/orders/{order_id} 后，服务将在 300 ms 内返回 requestId。"

export function MixedScriptTechnicalTypography() {
  const [optimized, setOptimized] = useState(true)

  return (
    <section className="min-w-0 rounded-xl border bg-white p-4">
      <button
        type="button"
        aria-pressed={optimized}
        onClick={() => setOptimized(!optimized)}
        className="min-h-11 rounded-lg border px-4 text-sm"
      >
        {optimized ? "查看未优化示例" : "应用混排规则"}
      </button>
      <p className={"mt-4 text-sm text-zinc-700 " + (optimized ? "break-words leading-7 [overflow-wrap:anywhere]" : "")}>
        {sample}
      </p>
      <a
        href="#mixed-script"
        className="mt-3 block break-words text-sm text-violet-700 underline [overflow-wrap:anywhere]"
      >
        https://api.example.cn/docs/order-management/create-order
      </a>
      <div className="mt-4 max-w-full overflow-x-auto rounded-lg bg-zinc-950">
        <pre className="min-w-max p-4 font-mono text-xs leading-6 text-zinc-200">
          <code>{'const result = await createOrder({ orderId: "CN-2026-0729" })'}</code>
        </pre>
      </div>
    </section>
  )
}`

export const PAGE_TITLE_PROMPT = buildTypographyPrompt({
  title: '页面标题与语义层级',
  business: '企业项目详情页、审批页与工作台首页，需要同时表达路径、页面任务、状态、元数据和主操作。',
  model: '路径是上下文，h1 是当前页面唯一主任务，h2 / h3 表达内容结构；视觉字号不能代替正确标题语义。',
  interaction: '提供舒适 / 紧凑密度切换，长标题换行时操作区自然下沉，切换不改变标题语义。',
  mobile: '长标题允许 2–3 行自然换行，主操作进入下一行，不截断任务名称。',
  accessibility: '每页保持一个可理解的 h1，标题级别不跳级，状态和更新时间具备文本含义。',
})

export const LONG_FORM_PROMPT = buildTypographyPrompt({
  title: '中文长文阅读排版',
  business: '帮助中心、政策解读、知识文章和企业内部制度。',
  model: '先限制行长，再建立标题、段落、列表和注释节奏；阅读效率来自稳定扫描路径而非装饰。',
  interaction: '支持标准 / 放大正文模式，并保持用户选择；目录定位不遮挡标题。',
  mobile: '正文约 16px 起步并保持舒适行高，移除桌面固定侧栏，文章宽度跟随视口。',
  accessibility: 'article、heading、paragraph、list 与 time 使用正确语义，字号切换通过 aria-pressed 表达。',
})

export const DISCLOSURE_PROMPT = buildTypographyPrompt({
  title: '多行省略与渐进展开',
  business: 'AI 摘要、商品描述、工单备注与列表中的长文本。',
  model: '首屏保留足以决策的摘要，全文按需披露；关键状态与风险永远不能被省略。',
  interaction: '受控展开 / 收起，支持复制全文，更新 aria-expanded 与 aria-controls。',
  mobile: '根据实际宽度裁切行数，展开按钮保持可见，避免突然滚动到错误位置。',
  accessibility: '折叠态仍提供清晰名称，键盘可展开，读屏能够识别控制目标与当前状态。',
})

export const NUMERIC_PROMPT = buildTypographyPrompt({
  title: '数值、金额与单位排版',
  business: '财务报表、经营看板、报价单和订单结算。',
  model: '标签、主数值、单位、趋势和统计口径分层；同列数字对齐，负数和异常不只靠颜色表达。',
  interaction: '切换元 / 万元和精度，转换时保持原始值与口径，展示本地化千分位。',
  mobile: '只对原子数字使用 nowrap，数值与说明作为整体允许换行，极端大数不撑破卡片。',
  accessibility: '数值具有可读标签与单位，涨跌同时包含正负号和文本，使用 tabular-nums 改善比较。',
})

export const CITATION_PROMPT = buildTypographyPrompt({
  title: '引用、脚注与来源',
  business: 'AI 回答、研究报告、政策解释和知识库检索结果。',
  model: '主张可以回到证据，引用编号是导航入口，来源摘要与正文保持可验证关系。',
  interaction: '点击正文引用定位并高亮来源，支持返回原主张，不自动打开未知外链。',
  mobile: '上标视觉保持紧凑，但实际点击区域至少 44px；来源列表在正文下方单列呈现。',
  accessibility: '引用按钮包含来源名称，当前来源具有非颜色选中态，焦点移动后不会丢失上下文。',
})

export const LEGAL_PROMPT = buildTypographyPrompt({
  title: '法规与协议条款排版',
  business: '用户协议、采购合同、隐私政策与企业制度。',
  model: '编号、定义、规则、例外和修订时间形成可扫描层级；重点条款突出但不改变原文含义。',
  interaction: '目录定位当前条款，支持重点条款过滤和修订标记，定位后标题不被吸顶栏遮挡。',
  mobile: '减少多级缩进，目录变为顶部任务面或选择器，条款正文保持单列。',
  accessibility: '使用 nav、article、section、ol 与 heading 语义，aria-current 标识当前条款。',
})

export const EDITORIAL_DIFF_PROMPT = buildTypographyPrompt({
  title: '原文与修订差异',
  business: 'AI 改写审核、公告修订、合同审阅和营销文案审批。',
  model: '同时保留原意、改动位置和修改理由；新增 / 删除使用语义与文字标签，不依赖红绿。',
  interaction: '切换差异 / 最终稿，逐项采纳或拒绝并支持撤销，操作结果进入版本记录。',
  mobile: '默认使用行内 diff，不把两列文本压缩并排；长句换行时差异标记保持连续。',
  accessibility: '使用 ins / del 语义或等价读屏文本，采纳状态由 aria-live 播报，键盘可完成审核。',
})

export const MIXED_SCRIPT_PROMPT = buildTypographyPrompt({
  title: '中英数字代码混排',
  business: 'API 文档、产品规格、技术帮助和故障排查手册。',
  model: '中文承担叙述，Latin、数字、单位、行内代码、URL 和代码块各有稳定角色与换行策略。',
  interaction: '切换问题 / 优化示例并复制代码，清楚展示调整前后的断行差异。',
  mobile: '长 URL 使用 anywhere 换行，代码块仅在自身容器横向滚动，不能带动整页。',
  accessibility: '代码语言、链接目的与键盘按键可读，链接同时使用下划线，复制结果有状态反馈。',
})
