import { useState, type ReactNode } from 'react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import { Button } from '@/components/ui/button'
import { Anchor, Drawer, Menu } from 'antd'
import {
  AppstoreOutlined,
  HomeOutlined,
  MailOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bot,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Factory,
  FileText,
  Flag,
  Layers3,
  ShieldCheck,
  Slash,
  Sparkles,
  Users,
} from 'lucide-react'
import { ComponentCard } from '@/components/ComponentCard'
import { SectionShell } from '@/components/SectionShell'
import {
  AGENT_CONTROL_CODE_EXAMPLE,
  DOCUMENT_VERIFICATION_CODE_EXAMPLE,
  KNOWLEDGE_GOVERNANCE_CODE_EXAMPLE,
  MODEL_EVALUATION_CODE_EXAMPLE,
} from '@/lib/ai-layout-code-examples'
import {
  DELIVERY_CODE_EXAMPLE,
  EDITORIAL_CODE_EXAMPLE,
  SCHEDULING_CODE_EXAMPLE,
  WIZARD_CODE_EXAMPLE,
} from '@/lib/layout-code-examples'
import {
  AGENT_RUN_CONTROL_PROMPT,
  AI_DOCUMENT_VERIFICATION_PROMPT,
  AI_KNOWLEDGE_GOVERNANCE_PROMPT,
  MODEL_EVALUATION_PROMPT,
  AgentRunControlCenter,
  AiDocumentVerificationWorkspace,
  AiKnowledgeGovernanceWorkspace,
  ModelEvaluationWorkbench,
} from '@/sections/layout/AiScenarioLayouts'

/** 迷你线框块 */
function Bar({ className, children }: { className?: string; children?: ReactNode }) {
  return <div className={`rounded ${className ?? ''}`}>{children}</div>
}

const WIZARD_PROMPT = `请实现一个中文企业采购 / 合同多步骤申请向导。

业务：员工提交采购或合同申请，审批人需要在提交前快速确认预算、期限、归属部门与风险信息。
心智模型：步骤导航 → 当前任务表单 → 始终可见的实时摘要；允许前后切换，切换时保留草稿，最后一步才提交。
三端策略：桌面端三栏并列；平板端步骤导航置顶、表单与摘要双栏；手机端按“步骤—表单—摘要—操作”单列排列，底部操作不得遮挡内容，所有触控目标至少 44px。
状态：提供 loading 骨架、首次 empty 引导、字段或接口 error、无提交权限的只读态、草稿保存与离开恢复。
权限：申请人可编辑自己的草稿，部门负责人只能查看并审批，财务字段按角色脱敏；提交和撤回必须二次确认并留审计记录。
可访问性：步骤使用 aria-current="step"，表单标签和错误提示建立关联，错误汇总可聚焦，键盘能完成全部流程，状态变化由 aria-live 播报。

使用 React 19、TypeScript 与现有 Tailwind CSS，不新增依赖。优先使用当前项目已安装依赖的公开 API；若参考开源信息架构，请列出来源、许可证与采用边界，不复制仓库内部实现。请输出数据类型、受控状态、响应式组件、模拟异步状态与验收清单。`

const SCHEDULING_PROMPT = `请实现一个中文制造业资源排班工作台。

业务：计划员按产线查看一周设备与人员排班，识别同一时间的资源冲突，并在右侧核对影响范围和处理建议。
心智模型：资源筛选 → 周时间矩阵 → 冲突聚焦 → 详情处置；筛选上下文必须贯穿矩阵和详情，切换产线后清理失效选择。
三端策略：桌面端矩阵与冲突详情左右布局；平板端矩阵在上、详情在下；手机端把宽矩阵转为按日期切换的议程卡片，不缩小文字、不造成页面横向滚动，触控目标至少 44px。
状态：覆盖 loading、无排班 empty、加载 error、仅部分资源返回的 partial 状态，以及无排班编辑权限的只读态。
权限：计划员可调整排班，班组长可确认本组资源，观察者只读；冲突覆盖必须填写原因并记录操作人。
可访问性：矩阵提供表格语义或等价文本摘要；颜色之外同时使用图标和文案表达冲突；焦点样式清晰，筛选和选中状态具有 aria-pressed / aria-selected。

使用 React 19、TypeScript 与现有 Tailwind CSS，不新增依赖。优先使用当前项目已安装依赖的公开 API；若参考开源信息架构，请列出来源、许可证与采用边界，不复制仓库内部实现。请给出模拟数据、响应式实现、状态重置规则和验收清单。`

const EDITORIAL_PROMPT = `请实现一个中文 AI 内容编审工作台。

业务：内容团队编写产品发布稿，编辑在大纲中选择内容块，在中央画布修改正文，并在右侧查看 AI 的事实、表述与合规检查。
心智模型：大纲定位 → 画布聚焦 → AI 审阅证据 → 人工采纳；三个区域共享同一个 selectedBlockId，AI 建议不得自动改写或自动发布。
三端策略：桌面端使用可拖拽三栏；平板端将大纲压缩为顶部导航，画布与检查器双栏；手机端按“大纲—当前内容块—AI 检查”单列重排，不依赖拖拽，操作目标至少 44px。
状态：覆盖文档 loading、无内容 empty、AI 审阅 error / 超时、部分检查完成的 partial 状态和无编辑权限的只读态。
权限：作者可编辑草稿，审阅者可批注和采纳建议，发布者才可发布；AI 输出标记模型版本、时间与引用来源，所有采纳操作可撤销并进入版本记录。
可访问性：分栏把手可用键盘调整；大纲与内容块选中状态可感知；审阅结果不用颜色作为唯一信号；AI 状态通过 aria-live 播报。

使用 React 19、TypeScript、现有 Tailwind CSS 和项目已有 ResizablePanelGroup 公开 API，不新增依赖。优先使用当前项目已安装依赖的公开 API；若参考开源信息架构，请列出来源、许可证与采用边界，不复制仓库内部实现。请输出受控状态、移动端替代布局、异常状态和验收清单。`

const DELIVERY_PROMPT = `请实现一个中文项目交付看板。

业务：交付经理追踪企业软件实施项目的方案、实施与验收阶段，查看里程碑，并聚焦被阻塞的任务及其解除条件。
心智模型：阶段泳道 → 里程碑基线 → 选中任务 → 阻塞证据与下一步；看板强调流动与风险，不以卡片数量代替进展。
三端策略：桌面端泳道与阻塞详情并列；平板端三泳道保留、详情移到下方；手机端通过阶段切换一次显示一条泳道，不允许整页横向滚动，卡片触控目标至少 44px。
状态：覆盖 loading 骨架、项目无任务 empty、单泳道 error / partial、无查看敏感项目权限、里程碑延期和已完成状态。
权限：项目成员可更新自己负责的任务，项目经理可调整阶段与里程碑，客户观察者只读且看不到内部风险备注；移动卡片前需权限校验和操作日志。
可访问性：卡片可通过键盘选择，若实现拖拽必须同时提供菜单式移动方式；泳道、里程碑和阻塞状态具备文本标签，动态更新由 aria-live 播报。

使用 React 19、TypeScript 与现有 Tailwind CSS，不新增依赖。优先使用当前项目已安装依赖的公开 API；若参考开源信息架构，请列出来源、许可证与采用边界，不复制仓库内部实现。请输出数据结构、选择与移动状态、三端响应式实现、权限分支和验收清单。`

const wizardSteps = [
  { title: '申请信息', desc: '类型与归属' },
  { title: '预算条款', desc: '金额与期限' },
  { title: '确认提交', desc: '核对并审批' },
]

function MultiStepApplicationWizard() {
  const [step, setStep] = useState(0)
  const [applicationType, setApplicationType] = useState<'采购申请' | '合同申请'>('采购申请')
  const [amount, setAmount] = useState('128000')
  const [deadline, setDeadline] = useState('2026-08-28')
  const [confirming, setConfirming] = useState(false)
  const [validationMessage, setValidationMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const budgetComplete = Number(amount) > 0 && deadline.length > 0

  const goToStep = (nextStep: number) => {
    if (submitted || nextStep > step + 1) return
    if (nextStep > step && step === 1 && !budgetComplete) {
      setValidationMessage('请先填写有效的含税金额与期望完成日期。')
      return
    }

    setStep(nextStep)
    setConfirming(false)
    setValidationMessage('')
  }

  const submitApplication = () => {
    if (!budgetComplete) {
      setStep(1)
      setConfirming(false)
      setValidationMessage('请先填写有效的含税金额与期望完成日期。')
      return
    }
    if (!confirming) {
      setConfirming(true)
      return
    }

    setSubmitted(true)
    setConfirming(false)
  }

  const formattedAmount = Number(amount || 0).toLocaleString('zh-CN')

  return (
    <div className="w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50/70">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 bg-white px-4 py-4 sm:px-5">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-teal-600" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-zinc-900">新建采购申请</h3>
          </div>
          <p className="mt-1 text-xs text-zinc-500">草稿 PR-2026-0812 · 自动保存于刚刚</p>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
            submitted
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-amber-50 text-amber-700'
          }`}
        >
          {submitted ? '已提交' : '待提交'}
        </span>
      </div>

      <div className="grid min-w-0 md:grid-cols-[minmax(0,1fr)_14rem] lg:grid-cols-[11rem_minmax(0,1fr)_14rem]">
        <nav
          aria-label="申请步骤"
          className="border-b border-zinc-200 bg-white p-3 md:col-span-2 lg:col-span-1 lg:border-b-0 lg:border-r"
        >
          <ol className="grid grid-cols-3 gap-2 lg:grid-cols-1">
            {wizardSteps.map((item, index) => {
              const active = step === index
              const complete = submitted || index < step
              const disabled = submitted || index > step + 1
              return (
                <li key={item.title}>
                  <button
                    type="button"
                    disabled={disabled}
                    aria-current={active ? 'step' : undefined}
                    onClick={() => goToStep(index)}
                    className={`flex min-h-14 w-full flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-not-allowed disabled:opacity-50 lg:min-h-11 lg:flex-row lg:justify-start lg:gap-2 lg:px-2.5 lg:text-left ${
                      active
                        ? 'bg-teal-50 text-teal-800'
                        : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800'
                    }`}
                  >
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${
                        active
                          ? 'bg-teal-600 text-white'
                          : complete
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-zinc-100 text-zinc-500'
                      }`}
                    >
                      {complete ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : index + 1}
                    </span>
                    <span className="min-w-0 max-w-full">
                      <span className="block truncate text-[11px] font-medium sm:text-xs">{item.title}</span>
                      <span className="hidden text-[10px] opacity-70 lg:block">{item.desc}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </nav>

        <form
          className="min-w-0 bg-white p-4 sm:p-5"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="mb-5">
            <p className="text-[11px] font-medium text-teal-700">步骤 {step + 1} / 3</p>
            <h4 className="mt-1 text-base font-semibold text-zinc-900">{wizardSteps[step].title}</h4>
          </div>

          {step === 0 && (
            <div className="space-y-4">
              <fieldset>
                <legend className="mb-2 text-xs font-medium text-zinc-700">申请类型</legend>
                <div className="grid grid-cols-2 gap-2">
                  {(['采购申请', '合同申请'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      disabled={submitted}
                      aria-pressed={applicationType === type}
                      onClick={() => setApplicationType(type)}
                      className={`min-h-11 rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-not-allowed disabled:opacity-60 ${
                        applicationType === type
                          ? 'border-teal-500 bg-teal-50 text-teal-800'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="block text-xs font-medium text-zinc-700" htmlFor="wizard-title">
                申请主题
                <input
                  id="wizard-title"
                  defaultValue="客户数据平台年度服务"
                  disabled={submitted}
                  className="mt-2 h-11 w-full rounded-lg border border-zinc-200 px-3 text-sm text-zinc-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
              </label>
              <label className="block text-xs font-medium text-zinc-700" htmlFor="wizard-department">
                归属部门
                <select
                  id="wizard-department"
                  defaultValue="数字化产品部"
                  disabled={submitted}
                  className="mt-2 h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm text-zinc-800 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                >
                  <option>数字化产品部</option>
                  <option>企业服务部</option>
                  <option>供应链中心</option>
                </select>
              </label>
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-medium text-zinc-700" htmlFor="wizard-amount">
                含税金额（元）
                <input
                  id="wizard-amount"
                  inputMode="numeric"
                  value={amount}
                  disabled={submitted}
                  onChange={(event) => {
                    setAmount(event.target.value.replace(/\D/g, ''))
                    setConfirming(false)
                    setValidationMessage('')
                  }}
                  className="mt-2 h-11 w-full rounded-lg border border-zinc-200 px-3 text-sm tabular-nums text-zinc-800 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
              </label>
              <label className="block text-xs font-medium text-zinc-700" htmlFor="wizard-deadline">
                期望完成日期
                <input
                  id="wizard-deadline"
                  type="date"
                  value={deadline}
                  disabled={submitted}
                  onChange={(event) => {
                    setDeadline(event.target.value)
                    setConfirming(false)
                    setValidationMessage('')
                  }}
                  className="mt-2 h-11 w-full rounded-lg border border-zinc-200 px-3 text-sm text-zinc-800 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
              </label>
              <label
                className="block text-xs font-medium text-zinc-700 sm:col-span-2"
                htmlFor="wizard-terms"
              >
                核心条款
                <textarea
                  id="wizard-terms"
                  defaultValue="服务周期 12 个月，按季度验收付款，含实施与培训。"
                  disabled={submitted}
                  className="mt-2 min-h-24 w-full resize-y rounded-lg border border-zinc-200 p-3 text-sm leading-6 text-zinc-800 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-800">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  必填信息已完整
                </div>
                <p className="mt-1.5 text-xs leading-5 text-emerald-700">
                  提交后将依次由部门负责人、采购与财务审批，预计 3 个工作日。
                </p>
              </div>
              <div className="grid gap-2 text-xs sm:grid-cols-2">
                {[
                  ['审批路径', '部门负责人 → 采购 → 财务'],
                  ['预算占用', `¥${formattedAmount}`],
                  ['附件', '报价单.pdf · 1 份'],
                  ['风险检查', '未发现高风险条款'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-zinc-200 p-3">
                    <span className="text-zinc-400">{label}</span>
                    <p className="mt-1 font-medium text-zinc-700">{value}</p>
                  </div>
                ))}
              </div>
              {confirming && !submitted && (
                <div
                  className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800"
                  role="alert"
                >
                  请再次确认：提交后金额将锁定并进入审批，下一次点击将执行最终提交。
                </div>
              )}
            </div>
          )}

          {validationMessage && (
            <p className="mt-4 text-xs font-medium text-rose-700" role="alert">
              {validationMessage}
            </p>
          )}

          <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-zinc-100 pt-4">
            <button
              type="button"
              disabled={step === 0 || submitted}
              onClick={() => goToStep(Math.max(0, step - 1))}
              className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              上一步
            </button>
            {step < wizardSteps.length - 1 ? (
              <button
                type="button"
                disabled={submitted}
                onClick={() => goToStep(step + 1)}
                className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-teal-600 px-4 text-xs font-medium text-white transition hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                下一步
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitted}
                onClick={submitApplication}
                className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-teal-600 px-4 text-xs font-medium text-white transition hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 disabled:cursor-default disabled:bg-emerald-600"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {submitted ? '已提交' : confirming ? '最终确认提交' : '提交审批'}
              </button>
            )}
          </div>
          {submitted && (
            <p className="mt-3 text-xs font-medium text-emerald-700" role="status" aria-live="polite">
              演示：申请已进入部门负责人审批队列。
            </p>
          )}
        </form>

        <aside
          aria-label="申请实时摘要"
          className="border-t border-zinc-200 bg-zinc-50 p-4 md:border-l md:border-t-0"
        >
          <p className="text-xs font-semibold text-zinc-800">实时摘要</p>
          <dl className="mt-4 space-y-3 text-xs" aria-live="polite">
            <div>
              <dt className="text-zinc-400">申请类型</dt>
              <dd className="mt-1 font-medium text-zinc-700">{applicationType}</dd>
            </div>
            <div>
              <dt className="text-zinc-400">含税金额</dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums text-zinc-900">
                ¥{formattedAmount}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-400">期望日期</dt>
              <dd className="mt-1 font-medium text-zinc-700">{deadline || '尚未填写'}</dd>
            </div>
            <div>
              <dt className="text-zinc-400">当前处理人</dt>
              <dd className="mt-1 flex items-center gap-1.5 font-medium text-zinc-700">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-violet-100 text-[10px] text-violet-700">
                  林
                </span>
                林语 · 申请人
              </dd>
            </div>
          </dl>
          <div className="mt-4 rounded-lg border border-dashed border-zinc-300 bg-white p-3 text-[11px] leading-5 text-zinc-500">
            {submitted
              ? '已提交审批，本次申请金额已锁定。'
              : budgetComplete
                ? '预算余额充足，提交后将锁定本次申请金额。'
                : '请补充金额与日期后再进入确认步骤。'}
          </div>
        </aside>
      </div>
    </div>
  )
}

type ProductionLine = '产线 A' | '产线 B'

interface ScheduleSlot {
  label: string
  tone: 'teal' | 'sky' | 'amber' | 'zinc'
  conflictId?: string
}

interface ScheduleRow {
  name: string
  type: string
  slots: Array<ScheduleSlot | null>
}

interface ScheduleConflict {
  id: string
  title: string
  time: string
  impact: string
  owner: string
  suggestion: string
}

interface ProductionSchedule {
  utilization: string
  rows: ScheduleRow[]
  conflicts: ScheduleConflict[]
}

const scheduleDays = ['周一 8/17', '周二 8/18', '周三 8/19', '周四 8/20', '周五 8/21']

const productionSchedules: Record<ProductionLine, ProductionSchedule> = {
  '产线 A': {
    utilization: '84%',
    rows: [
      {
        name: '灌装机 A-03',
        type: '设备',
        slots: [
          { label: '批次 2608', tone: 'teal' },
          { label: '批次 2611', tone: 'teal' },
          { label: '双单占用', tone: 'amber', conflictId: 'a-machine' },
          { label: '维护保养', tone: 'zinc' },
          { label: '批次 2619', tone: 'teal' },
        ],
      },
      {
        name: '质检一组',
        type: '人员',
        slots: [
          { label: '来料检验', tone: 'sky' },
          { label: '过程巡检', tone: 'sky' },
          { label: '过程巡检', tone: 'sky' },
          { label: '成品抽检', tone: 'sky' },
          { label: '跨线冲突', tone: 'amber', conflictId: 'a-quality' },
        ],
      },
      {
        name: '换型工装 T-12',
        type: '工装',
        slots: [
          null,
          { label: '规格 S', tone: 'zinc' },
          { label: '规格 M', tone: 'zinc' },
          { label: '规格 L', tone: 'zinc' },
          null,
        ],
      },
    ],
    conflicts: [
      {
        id: 'a-machine',
        title: '灌装机 A-03 双单占用',
        time: '周三 10:00–14:00',
        impact: '批次 2613 与紧急插单 2614 重叠 4 小时',
        owner: '计划员 · 周晴',
        suggestion: '将批次 2614 移至产线 B 的 14:00 空档，并同步质检。',
      },
      {
        id: 'a-quality',
        title: '质检一组跨线冲突',
        time: '周五 09:00–11:30',
        impact: '产线 A 成品抽检与产线 B 首件检验重叠',
        owner: '质检主管 · 陈拓',
        suggestion: '调配质检二组支援首件检验，保留成品抽检窗口。',
      },
    ],
  },
  '产线 B': {
    utilization: '71%',
    rows: [
      {
        name: '贴标机 B-02',
        type: '设备',
        slots: [
          { label: '批次 1703', tone: 'teal' },
          null,
          { label: '批次 1708', tone: 'teal' },
          { label: '换标作业', tone: 'zinc' },
          { label: '批次 1712', tone: 'teal' },
        ],
      },
      {
        name: '操作二组',
        type: '人员',
        slots: [
          { label: '早班', tone: 'sky' },
          { label: '培训', tone: 'zinc' },
          { label: '人员缺口', tone: 'amber', conflictId: 'b-staff' },
          { label: '中班', tone: 'sky' },
          { label: '中班', tone: 'sky' },
        ],
      },
      {
        name: '搬运车 AGV-07',
        type: '设备',
        slots: [
          { label: '转运', tone: 'zinc' },
          { label: '转运', tone: 'zinc' },
          null,
          { label: '转运', tone: 'zinc' },
          { label: '保养', tone: 'zinc' },
        ],
      },
    ],
    conflicts: [
      {
        id: 'b-staff',
        title: '操作二组人员缺口',
        time: '周三 14:00–18:00',
        impact: '计划 4 人，当前仅 2 人已确认到岗',
        owner: '班组长 · 李琦',
        suggestion: '从产线 C 借调 1 人，并将非关键清场任务延后。',
      },
    ],
  },
}

const scheduleTone: Record<ScheduleSlot['tone'], string> = {
  teal: 'border-teal-200 bg-teal-50 text-teal-800',
  sky: 'border-sky-200 bg-sky-50 text-sky-800',
  amber: 'border-amber-300 bg-amber-50 text-amber-800',
  zinc: 'border-zinc-200 bg-zinc-50 text-zinc-600',
}

function ResourceSchedulingWorkbench() {
  const [productionLine, setProductionLine] = useState<ProductionLine>('产线 A')
  const [selectedConflictId, setSelectedConflictId] = useState('a-machine')
  const [selectedDayIndex, setSelectedDayIndex] = useState(2)
  const [planCreated, setPlanCreated] = useState(false)
  const schedule = productionSchedules[productionLine]
  const selectedConflict =
    schedule.conflicts.find((conflict) => conflict.id === selectedConflictId) ??
    schedule.conflicts[0]

  const changeProductionLine = (line: ProductionLine) => {
    const nextSchedule = productionSchedules[line]
    const firstConflictId = nextSchedule.conflicts[0].id
    const firstConflictDay = scheduleDays.findIndex((_, dayIndex) =>
      nextSchedule.rows.some((row) => row.slots[dayIndex]?.conflictId === firstConflictId),
    )

    setProductionLine(line)
    setSelectedConflictId(firstConflictId)
    setSelectedDayIndex(firstConflictDay >= 0 ? firstConflictDay : 0)
    setPlanCreated(false)
  }

  const selectConflict = (conflictId: string) => {
    setSelectedConflictId(conflictId)
    setPlanCreated(false)
  }

  const selectDay = (dayIndex: number) => {
    const dayConflictId = schedule.rows
      .map((row) => row.slots[dayIndex]?.conflictId)
      .find((conflictId): conflictId is string => Boolean(conflictId))

    setSelectedDayIndex(dayIndex)
    if (dayConflictId) selectConflict(dayConflictId)
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-4 sm:px-5">
        <div>
          <div className="flex items-center gap-2">
            <Factory className="h-4 w-4 text-teal-600" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-zinc-900">华东工厂 · 周排班</h3>
          </div>
          <p className="mt-1 text-xs text-zinc-500">2026 年第 34 周 · 数据更新于 09:32</p>
        </div>
        <div className="inline-flex rounded-lg bg-zinc-100 p-1" aria-label="选择产线">
          {(Object.keys(productionSchedules) as ProductionLine[]).map((line) => (
            <button
              key={line}
              type="button"
              aria-pressed={productionLine === line}
              onClick={() => changeProductionLine(line)}
              className={`h-11 rounded-md px-4 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                productionLine === line
                  ? 'bg-white text-zinc-900 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              {line}
            </button>
          ))}
        </div>
      </div>

      <div className="grid min-w-0 xl:grid-cols-[minmax(0,1fr)_17rem]">
        <section aria-label={`${productionLine}周时间矩阵`} className="min-w-0 p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <CalendarDays className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              <span>资源负载</span>
              <strong className="text-sm tabular-nums text-zinc-900">{schedule.utilization}</strong>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-zinc-500">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                已排
              </span>
              <span className="inline-flex items-center gap-1">
                <AlertTriangle className="h-3 w-3 text-amber-600" aria-hidden="true" />
                冲突
              </span>
            </div>
          </div>

          <div
            className="hidden grid-cols-[9rem_repeat(5,minmax(5.5rem,1fr))] gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 md:grid"
            role="grid"
            aria-label={`${productionLine}周排班矩阵`}
          >
            <div className="contents" role="row">
              <div
                className="bg-zinc-50 p-2.5 text-[11px] font-medium text-zinc-500"
                role="columnheader"
              >
                资源
              </div>
              {scheduleDays.map((day) => (
                <div
                  key={day}
                  className="bg-zinc-50 p-2.5 text-center text-[11px] font-medium text-zinc-500"
                  role="columnheader"
                >
                  {day}
                </div>
              ))}
            </div>
            {schedule.rows.map((row) => (
              <div key={row.name} className="contents" role="row">
                <div className="bg-white p-2.5" role="rowheader">
                  <p className="text-xs font-medium text-zinc-800">{row.name}</p>
                  <p className="mt-1 text-[10px] text-zinc-400">{row.type}</p>
                </div>
                {row.slots.map((slot, index) => {
                  if (!slot) {
                    return (
                      <div
                        key={`${row.name}-${scheduleDays[index]}`}
                        className="grid min-h-14 place-items-center bg-white text-[10px] text-zinc-300"
                        role="gridcell"
                      >
                        空档
                      </div>
                    )
                  }

                  const slotClass = `${scheduleTone[slot.tone]} ${
                    slot.conflictId === selectedConflict?.id ? 'ring-2 ring-amber-500 ring-inset' : ''
                  }`

                  return slot.conflictId ? (
                    <div
                      key={`${row.name}-${scheduleDays[index]}`}
                      className="bg-white p-1"
                      role="gridcell"
                    >
                      <button
                        type="button"
                        aria-label={`${scheduleDays[index]} ${row.name}：${slot.label}，查看冲突`}
                        aria-pressed={slot.conflictId === selectedConflict?.id}
                        onClick={() => selectConflict(slot.conflictId!)}
                        className={`min-h-12 w-full rounded-md border p-2 text-left text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${slotClass}`}
                      >
                        <span className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {slot.label}
                        </span>
                      </button>
                    </div>
                  ) : (
                    <div
                      key={`${row.name}-${scheduleDays[index]}`}
                      className={`m-1 flex min-h-12 items-center rounded-md border p-2 text-[11px] font-medium ${slotClass}`}
                      role="gridcell"
                    >
                      {slot.label}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>

          <div className="space-y-3 md:hidden">
            <div className="grid grid-cols-5 gap-1" aria-label="选择排班日期">
              {scheduleDays.map((day, dayIndex) => (
                <button
                  key={day}
                  type="button"
                  aria-label={day}
                  aria-pressed={selectedDayIndex === dayIndex}
                  onClick={() => selectDay(dayIndex)}
                  className={`min-h-11 rounded-lg text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    selectedDayIndex === dayIndex
                      ? 'bg-teal-600 text-white'
                      : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200'
                  }`}
                >
                  {day.split(' ')[0]}
                </button>
              ))}
            </div>

            <section className="rounded-lg border border-zinc-200 p-3">
              <h4 className="text-xs font-semibold text-zinc-800">
                {scheduleDays[selectedDayIndex]}
              </h4>
              <div className="mt-2 space-y-2">
                {schedule.rows.map((row) => {
                  const slot = row.slots[selectedDayIndex]
                  if (!slot) return null
                  const content = (
                    <>
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-medium">{row.name}</span>
                        <span className="mt-0.5 block text-[10px] opacity-70">{slot.label}</span>
                      </span>
                      {slot.conflictId && (
                        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </>
                  )

                  return slot.conflictId ? (
                    <button
                      key={row.name}
                      type="button"
                      aria-pressed={slot.conflictId === selectedConflict?.id}
                      onClick={() => selectConflict(slot.conflictId!)}
                      className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${scheduleTone[slot.tone]} ${
                        slot.conflictId === selectedConflict?.id ? 'ring-2 ring-amber-500' : ''
                      }`}
                    >
                      {content}
                    </button>
                  ) : (
                    <div
                      key={row.name}
                      className={`flex min-h-11 items-center justify-between gap-3 rounded-lg border px-3 py-2 ${scheduleTone[slot.tone]}`}
                    >
                      {content}
                    </div>
                  )
                })}
                {schedule.rows.every((row) => !row.slots[selectedDayIndex]) && (
                  <p className="py-2 text-xs text-zinc-400">暂无排班</p>
                )}
              </div>
            </section>
          </div>
        </section>

        <aside
          aria-label="冲突详情"
          className="border-t border-zinc-200 bg-zinc-50 p-4 sm:p-5 xl:border-l xl:border-t-0"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-zinc-800">冲突详情</p>
            <span className="rounded-full bg-amber-100 px-2 py-1 text-[10px] font-medium text-amber-800">
              待处理
            </span>
          </div>
          <div className="mt-4 rounded-lg border border-amber-200 bg-white p-3" aria-live="polite">
            <p className="text-sm font-semibold leading-5 text-zinc-900">{selectedConflict.title}</p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
              <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
              {selectedConflict.time}
            </p>
            <p className="mt-3 text-xs leading-5 text-zinc-600">{selectedConflict.impact}</p>
          </div>
          <dl className="mt-4 space-y-3 text-xs">
            <div>
              <dt className="text-zinc-400">责任人</dt>
              <dd className="mt-1 font-medium text-zinc-700">{selectedConflict.owner}</dd>
            </div>
            <div>
              <dt className="text-zinc-400">建议方案</dt>
              <dd className="mt-1 leading-5 text-zinc-700">{selectedConflict.suggestion}</dd>
            </div>
          </dl>
          <button
            type="button"
            disabled={planCreated}
            onClick={() => setPlanCreated(true)}
            className="mt-5 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-4 text-xs font-medium text-white transition hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-2 disabled:cursor-default disabled:bg-emerald-600"
            aria-live="polite"
          >
            {planCreated ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                已创建待确认方案
              </>
            ) : (
              '创建调整方案'
            )}
          </button>
        </aside>
      </div>
    </div>
  )
}

interface EditorialBlock {
  id: string
  eyebrow: string
  title: string
  body: string
  status: '通过' | '需确认' | '有建议'
  checkTitle: string
  checkDetail: string
  suggestion: string
}

const editorialBlocks: EditorialBlock[] = [
  {
    id: 'opening',
    eyebrow: '01 · 开篇',
    title: '从分散数据到统一决策',
    body: '过去一年，我们将客户、交易与服务数据汇入统一平台，让一线团队能够在同一视图中理解客户需求。',
    status: '有建议',
    checkTitle: '表述较为抽象',
    checkDetail: '“统一平台”缺少具体范围，读者可能无法判断覆盖哪些业务系统。',
    suggestion: '补充已接入的三类核心数据源，并保留“过去一年”的时间边界。',
  },
  {
    id: 'evidence',
    eyebrow: '02 · 数据证据',
    title: '关键流程平均缩短 32%',
    body: '试点团队的线索响应到首次方案交付平均耗时由 6.2 天降至 4.2 天，样本覆盖华东区 48 个项目。',
    status: '需确认',
    checkTitle: '数字需要来源',
    checkDetail: '发现明确数字与样本范围，但正文尚未关联统计口径和数据出处。',
    suggestion: '引用《2026 Q2 试点复盘》第 4 页，并注明仅代表华东区试点样本。',
  },
  {
    id: 'next',
    eyebrow: '03 · 下一步',
    title: '把能力开放给更多业务团队',
    body: '下一阶段将逐步开放自助分析能力，并通过权限模板与指标字典保障数据使用边界。',
    status: '通过',
    checkTitle: '未发现高风险问题',
    checkDetail: '规划性表达使用了“逐步”，未构成无法验证的确定性承诺。',
    suggestion: '可保留当前版本，发布前由数据治理负责人做最终确认。',
  },
]

function EditorialOutline({
  selectedId,
  onSelect,
}: {
  selectedId: string
  onSelect: (id: string) => void
}) {
  return (
    <nav aria-label="内容大纲" className="h-full bg-zinc-50 p-3">
      <div className="mb-3 flex items-center gap-2 px-1">
        <Layers3 className="h-4 w-4 text-zinc-500" aria-hidden="true" />
        <p className="text-xs font-semibold text-zinc-800">内容大纲</p>
      </div>
      <div className="grid gap-1.5 md:grid-cols-3 lg:grid-cols-1">
        {editorialBlocks.map((block) => (
          <button
            key={block.id}
            type="button"
            aria-pressed={selectedId === block.id}
            onClick={() => onSelect(block.id)}
            className={`min-h-11 w-full rounded-lg px-3 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
              selectedId === block.id
                ? 'bg-white text-zinc-900 shadow-sm ring-1 ring-zinc-200'
                : 'text-zinc-500 hover:bg-white hover:text-zinc-800'
            }`}
          >
            <span className="block text-[10px] font-medium text-violet-600">{block.eyebrow}</span>
            <span className="mt-0.5 block truncate text-xs font-medium">{block.title}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

function EditorialCanvas({
  selectedId,
  onSelect,
}: {
  selectedId: string
  onSelect: (id: string) => void
}) {
  return (
    <section aria-label="文章画布" className="h-full overflow-y-auto bg-white p-4 sm:p-6">
      <div className="mx-auto max-w-xl">
        <div className="mb-5 border-b border-zinc-100 pb-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-600">
            产品发布稿 · 草稿
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900">
            让每一次客户决策都有数据依据
          </h3>
          <p className="mt-2 text-xs text-zinc-400">作者：品牌内容组 · 1,286 字 · 自动保存</p>
        </div>
        <div className="space-y-3">
          {editorialBlocks.map((block) => (
            <button
              key={block.id}
              type="button"
              aria-pressed={selectedId === block.id}
              onClick={() => onSelect(block.id)}
              className={`min-h-11 w-full rounded-xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                selectedId === block.id
                  ? 'border-violet-300 bg-violet-50/50'
                  : 'border-transparent hover:border-zinc-200 hover:bg-zinc-50'
              }`}
            >
              <span className="text-[10px] font-medium text-violet-600">{block.eyebrow}</span>
              <span className="mt-1.5 block text-sm font-semibold text-zinc-900">{block.title}</span>
              <span className="mt-2 block text-xs leading-6 text-zinc-600">{block.body}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function EditorialInspector({
  block,
  applied,
  onApply,
  onUndo,
}: {
  block: EditorialBlock
  applied: boolean
  onApply: () => void
  onUndo: () => void
}) {
  const statusClass =
    block.status === '通过'
      ? 'bg-emerald-100 text-emerald-700'
      : block.status === '需确认'
        ? 'bg-amber-100 text-amber-800'
        : 'bg-violet-100 text-violet-700'

  return (
    <aside aria-label="AI 审阅检查器" className="h-full overflow-y-auto bg-zinc-50 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-violet-600" aria-hidden="true" />
          <p className="text-xs font-semibold text-zinc-800">AI 审阅</p>
        </div>
        <span className={`rounded-full px-2 py-1 text-[10px] font-medium ${statusClass}`}>
          {block.status}
        </span>
      </div>
      <div className="mt-4 rounded-xl border border-zinc-200 bg-white p-3" aria-live="polite">
        <p className="text-sm font-semibold leading-5 text-zinc-900">{block.checkTitle}</p>
        <p className="mt-2 text-xs leading-5 text-zinc-600">{block.checkDetail}</p>
      </div>
      <div className="mt-3 rounded-xl border border-violet-200 bg-violet-50/60 p-3">
        <div className="flex items-center gap-1.5 text-xs font-medium text-violet-800">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          建议
        </div>
        <p className="mt-2 text-xs leading-5 text-violet-800/80">{block.suggestion}</p>
      </div>
      <p className="mt-3 text-[10px] leading-4 text-zinc-400">
        ContentReview-CN v2 · 09:34 · 依据：品牌事实库与《2026 Q2 试点复盘》
      </p>
      {applied && (
        <div
          className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-[11px] leading-5 text-emerald-800"
          role="status"
          aria-live="polite"
        >
          已加入修改草稿 V12：保留原文，并附加来源与口径说明；发布前仍需人工审阅。
        </div>
      )}
      <div className="mt-3 flex items-start gap-2 rounded-lg bg-zinc-100 p-3 text-[11px] leading-5 text-zinc-500">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        AI 仅提供检查线索，采纳后仍需人工审阅才可发布。
      </div>
      <button
        type="button"
        onClick={applied ? onUndo : onApply}
        className={`mt-4 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg px-4 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ${
          applied
            ? 'border border-emerald-300 bg-white text-emerald-700 hover:bg-emerald-50'
            : 'bg-violet-600 text-white hover:bg-violet-700'
        }`}
      >
        {applied ? (
          <>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            撤销本次采纳
          </>
        ) : (
          <>
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            采纳到修改草稿
          </>
        )}
      </button>
    </aside>
  )
}

function AiEditorialWorkbench() {
  const [selectedBlockId, setSelectedBlockId] = useState(editorialBlocks[0].id)
  const [appliedBlockIds, setAppliedBlockIds] = useState<string[]>([])
  const selectedBlock =
    editorialBlocks.find((block) => block.id === selectedBlockId) ?? editorialBlocks[0]
  const applied = appliedBlockIds.includes(selectedBlock.id)

  const applySuggestion = () => {
    setAppliedBlockIds((current) =>
      current.includes(selectedBlock.id) ? current : [...current, selectedBlock.id],
    )
  }

  const undoSuggestion = () => {
    setAppliedBlockIds((current) => current.filter((id) => id !== selectedBlock.id))
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-4 sm:px-5">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-violet-600" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-zinc-900">新品发布稿 · AI 编审</h3>
          </div>
          <p className="mt-1 text-xs text-zinc-500">选中大纲或正文块，右侧检查器会同步更新</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          3 项检查已完成
        </span>
      </div>

      <div className="hidden h-[30rem] lg:block">
        <ResizablePanelGroup orientation="horizontal" className="h-full w-full">
          <ResizablePanel defaultSize="21%" minSize="17%">
            <EditorialOutline selectedId={selectedBlockId} onSelect={setSelectedBlockId} />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="53%" minSize="38%">
            <EditorialCanvas selectedId={selectedBlockId} onSelect={setSelectedBlockId} />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="26%" minSize="20%">
            <EditorialInspector
              block={selectedBlock}
              applied={applied}
              onApply={applySuggestion}
              onUndo={undoSuggestion}
            />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <div className="hidden md:block lg:hidden">
        <div className="border-b border-zinc-200">
          <EditorialOutline selectedId={selectedBlockId} onSelect={setSelectedBlockId} />
        </div>
        <div className="grid h-[30rem] grid-cols-[minmax(0,1fr)_15rem]">
          <EditorialCanvas selectedId={selectedBlockId} onSelect={setSelectedBlockId} />
          <div className="min-w-0 border-l border-zinc-200">
            <EditorialInspector
              block={selectedBlock}
              applied={applied}
              onApply={applySuggestion}
              onUndo={undoSuggestion}
            />
          </div>
        </div>
      </div>

      <div className="grid md:hidden">
        <div className="border-b border-zinc-200">
          <EditorialOutline selectedId={selectedBlockId} onSelect={setSelectedBlockId} />
        </div>
        <div className="max-h-[28rem] border-b border-zinc-200">
          <EditorialCanvas selectedId={selectedBlockId} onSelect={setSelectedBlockId} />
        </div>
        <EditorialInspector
          block={selectedBlock}
          applied={applied}
          onApply={applySuggestion}
          onUndo={undoSuggestion}
        />
      </div>
    </div>
  )
}

type DeliveryStage = '方案确认' | '实施交付' | '客户验收'

interface DeliveryTask {
  id: string
  stage: DeliveryStage
  title: string
  owner: string
  due: string
  progress: string
  blocked: boolean
  blocker: string
  nextAction: string
}

const deliveryStages: Array<{
  name: DeliveryStage
  accent: string
  milestone: string
  milestoneState: string
}> = [
  { name: '方案确认', accent: 'bg-sky-500', milestone: '方案冻结', milestoneState: '已完成 · 8/12' },
  { name: '实施交付', accent: 'bg-violet-500', milestone: '生产切换', milestoneState: '进行中 · 8/28' },
  { name: '客户验收', accent: 'bg-emerald-500', milestone: '项目签收', milestoneState: '计划 · 9/10' },
]

const deliveryTasks: DeliveryTask[] = [
  {
    id: 'scope',
    stage: '方案确认',
    title: '确认主数据迁移范围',
    owner: '周晴',
    due: '8 月 11 日',
    progress: '已完成',
    blocked: false,
    blocker: '无阻塞',
    nextAction: '归档双方签字版范围清单。',
  },
  {
    id: 'security',
    stage: '方案确认',
    title: '安全合规评审',
    owner: '陈拓',
    due: '8 月 12 日',
    progress: '已完成',
    blocked: false,
    blocker: '无阻塞',
    nextAction: '验收阶段复核权限抽样结果。',
  },
  {
    id: 'migration',
    stage: '实施交付',
    title: '客户主数据全量迁移',
    owner: '李琦',
    due: '8 月 22 日',
    progress: '68%',
    blocked: true,
    blocker: '客户侧 12,430 条联系人记录缺少统一客户编码，暂无法通过主键校验。',
    nextAction: '客户数据组在 8 月 20 日前回填编码；我方随后重跑校验并输出差异报告。',
  },
  {
    id: 'training',
    stage: '实施交付',
    title: '关键用户操作培训',
    owner: '林语',
    due: '8 月 25 日',
    progress: '40%',
    blocked: false,
    blocker: '无阻塞',
    nextAction: '完成华南团队第二场培训与练习回收。',
  },
  {
    id: 'uat',
    stage: '客户验收',
    title: 'UAT 场景回归',
    owner: '王珂',
    due: '9 月 4 日',
    progress: '待开始',
    blocked: true,
    blocker: '依赖全量迁移完成，当前仅可使用脱敏样本验证流程。',
    nextAction: '先完成非数据依赖场景，待迁移解除后补跑 14 个关键用例。',
  },
  {
    id: 'signoff',
    stage: '客户验收',
    title: '验收材料与签收',
    owner: '周晴',
    due: '9 月 10 日',
    progress: '待开始',
    blocked: false,
    blocker: '无阻塞',
    nextAction: '按验收模板预建材料目录和责任人清单。',
  },
]

function ProjectDeliveryBoard() {
  const [selectedTaskId, setSelectedTaskId] = useState('migration')
  const [mobileStage, setMobileStage] = useState<DeliveryStage>('实施交付')
  const [showRecord, setShowRecord] = useState(false)
  const selectedTask =
    deliveryTasks.find((task) => task.id === selectedTaskId) ?? deliveryTasks[0]

  const selectTask = (taskId: string) => {
    setSelectedTaskId(taskId)
    setShowRecord(false)
  }

  const selectMobileStage = (stage: DeliveryStage) => {
    const firstTask = deliveryTasks.find((task) => task.stage === stage)
    setMobileStage(stage)
    if (firstTask) setSelectedTaskId(firstTask.id)
    setShowRecord(false)
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50/70">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 bg-white px-4 py-4 sm:px-5">
        <div>
          <div className="flex items-center gap-2">
            <Flag className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-zinc-900">云帆集团 · 客户平台交付</h3>
          </div>
          <p className="mt-1 text-xs text-zinc-500">项目健康度 76 · 2 项阻塞 · 计划 9 月 10 日验收</p>
        </div>
        <div className="flex -space-x-1" aria-label="项目成员 4 人">
          {['周', '李', '林', '+1'].map((name) => (
            <span
              key={name}
              className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-indigo-100 text-[10px] font-medium text-indigo-700"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <section aria-label="项目里程碑" className="border-b border-zinc-200 bg-white px-4 py-4 sm:px-5">
        <ol className="grid gap-3 sm:grid-cols-3">
          {deliveryStages.map((stage, index) => (
            <li key={stage.name} className="relative flex min-w-0 items-start gap-3">
              <span
                className={`relative z-[1] mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white ${stage.accent}`}
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-zinc-800">{stage.milestone}</p>
                  <p className="mt-1 text-[10px] text-zinc-400">{stage.milestoneState}</p>
                </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid min-w-0 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <section aria-label="阶段泳道" className="min-w-0 p-4 sm:p-5">
          <div className="mb-3 grid grid-cols-3 gap-1 md:hidden" aria-label="选择项目阶段">
            {deliveryStages.map((stage) => (
              <button
                key={stage.name}
                type="button"
                aria-pressed={mobileStage === stage.name}
                onClick={() => selectMobileStage(stage.name)}
                className={`min-h-11 rounded-lg px-1 text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  mobileStage === stage.name
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200'
                }`}
              >
                {stage.name}
              </button>
            ))}
          </div>
          <div className="grid items-start gap-3 md:grid-cols-3">
            {deliveryStages.map((stage) => {
              const tasks = deliveryTasks.filter((task) => task.stage === stage.name)
              return (
                <section
                  key={stage.name}
                  aria-labelledby={`delivery-stage-${stage.name}`}
                  className={`min-w-0 rounded-xl border border-zinc-200 bg-zinc-100/70 p-2.5 md:block ${
                    mobileStage === stage.name ? '' : 'hidden'
                  }`}
                >
                  <div className="flex min-h-11 items-center justify-between gap-2 px-1">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${stage.accent}`} />
                      <h4
                        id={`delivery-stage-${stage.name}`}
                        className="truncate text-xs font-semibold text-zinc-800"
                      >
                        {stage.name}
                      </h4>
                    </div>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] tabular-nums text-zinc-500">
                      {tasks.length}
                    </span>
                  </div>
                  <div className="mt-1.5 space-y-2">
                    {tasks.map((task) => {
                      const selected = task.id === selectedTask.id
                      return (
                        <button
                          key={task.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => selectTask(task.id)}
                          className={`min-h-24 w-full rounded-lg border bg-white p-3 text-left shadow-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                            selected
                              ? 'border-indigo-400 ring-1 ring-indigo-200'
                              : 'border-zinc-200 hover:border-zinc-300 hover:shadow-sm'
                          }`}
                        >
                          <span className="flex items-start justify-between gap-2">
                            <span className="text-xs font-semibold leading-5 text-zinc-800">
                              {task.title}
                            </span>
                            {task.blocked && (
                              <AlertTriangle
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600"
                                aria-label="存在阻塞"
                              />
                            )}
                          </span>
                          <span className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-400">
                            <span className="inline-flex items-center gap-1">
                              <Users className="h-3 w-3" aria-hidden="true" />
                              {task.owner}
                            </span>
                            <span className="font-medium tabular-nums text-zinc-600">{task.progress}</span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </section>
              )
            })}
          </div>
        </section>

        <aside
          aria-label="选中任务详情"
          className="border-t border-zinc-200 bg-white p-4 sm:p-5 xl:border-l xl:border-t-0"
        >
          <p className="text-xs font-semibold text-zinc-800">任务详情</p>
          <div className="mt-4" aria-live="polite">
            <div className="flex items-start justify-between gap-3">
              <h4 className="text-sm font-semibold leading-5 text-zinc-900">{selectedTask.title}</h4>
              <span
                className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-medium ${
                  selectedTask.blocked
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {selectedTask.blocked ? '阻塞' : selectedTask.progress}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3 text-xs text-zinc-500">
              <span>{selectedTask.owner} 负责</span>
              <span>截止 {selectedTask.due}</span>
            </div>
            <div
              className={`mt-4 rounded-lg border p-3 ${
                selectedTask.blocked
                  ? 'border-amber-200 bg-amber-50'
                  : 'border-emerald-200 bg-emerald-50'
              }`}
            >
              <p className="text-[11px] font-semibold text-zinc-700">
                {selectedTask.blocked ? '阻塞证据' : '当前状态'}
              </p>
              <p className="mt-1.5 text-xs leading-5 text-zinc-600">{selectedTask.blocker}</p>
            </div>
            <div className="mt-4">
              <p className="text-[11px] font-semibold text-zinc-700">下一步</p>
              <p className="mt-1.5 text-xs leading-5 text-zinc-600">{selectedTask.nextAction}</p>
            </div>
            {showRecord && (
              <div className="mt-4 rounded-lg border border-indigo-200 bg-indigo-50 p-3 text-[11px] leading-5 text-indigo-800">
                最近更新：周晴于 09:18 补充依赖说明；系统已保留责任人、时间与状态变更记录。
              </div>
            )}
          </div>
          <button
            type="button"
            aria-expanded={showRecord}
            onClick={() => setShowRecord((current) => !current)}
            className="mt-5 h-11 w-full rounded-lg border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {showRecord ? '收起任务完整记录' : '查看任务完整记录'}
          </button>
        </aside>
      </div>
    </div>
  )
}

export function LayoutSection() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <SectionShell
      id="layout"
      title="页面结构与布局"
      titleEn="Page Structure & Layout"
      desc="从中文业务任务结构到经典 CSS 骨架：通过可操作原型学习流程、时间、内容与协作布局，并对照导航和分栏组件。"
      accent="bg-teal-500"
      badgeBg="bg-teal-600 text-white"
    >
      {/* ---------- 中文业务页面布局原型 ---------- */}

      <ComponentCard
        zh="企业知识库治理台"
        en="AI Knowledge Governance Workspace"
        className="md:col-span-2 xl:col-span-3"
        vertical
        codeExample={KNOWLEDGE_GOVERNANCE_CODE_EXAMPLE}
        aiPrompt={AI_KNOWLEDGE_GOVERNANCE_PROMPT}
      >
        <AiKnowledgeGovernanceWorkspace />
      </ComponentCard>

      <ComponentCard
        zh="智能文档核验台"
        en="AI Document Verification Workspace"
        className="md:col-span-2 xl:col-span-3"
        vertical
        codeExample={DOCUMENT_VERIFICATION_CODE_EXAMPLE}
        aiPrompt={AI_DOCUMENT_VERIFICATION_PROMPT}
      >
        <AiDocumentVerificationWorkspace />
      </ComponentCard>

      <ComponentCard
        zh="智能体任务控制台"
        en="Agent Run Control Center"
        className="md:col-span-2 xl:col-span-3"
        vertical
        codeExample={AGENT_CONTROL_CODE_EXAMPLE}
        aiPrompt={AGENT_RUN_CONTROL_PROMPT}
      >
        <AgentRunControlCenter />
      </ComponentCard>

      <ComponentCard
        zh="模型评测对比台"
        en="Model Evaluation Workbench"
        className="md:col-span-2 xl:col-span-3"
        vertical
        codeExample={MODEL_EVALUATION_CODE_EXAMPLE}
        aiPrompt={MODEL_EVALUATION_PROMPT}
      >
        <ModelEvaluationWorkbench />
      </ComponentCard>

      <ComponentCard
        zh="多步骤申请向导"
        en="Multi-step Application Wizard"
        className="md:col-span-2 xl:col-span-3"
        vertical
        codeExample={WIZARD_CODE_EXAMPLE}
        aiPrompt={WIZARD_PROMPT}
      >
        <MultiStepApplicationWizard />
      </ComponentCard>

      <ComponentCard
        zh="资源排班工作台"
        en="Resource Scheduling Workbench"
        className="md:col-span-2 xl:col-span-3"
        vertical
        codeExample={SCHEDULING_CODE_EXAMPLE}
        aiPrompt={SCHEDULING_PROMPT}
      >
        <ResourceSchedulingWorkbench />
      </ComponentCard>

      <ComponentCard
        zh="AI 内容编审台"
        en="AI Editorial Workbench"
        className="md:col-span-2 xl:col-span-3"
        vertical
        codeExample={EDITORIAL_CODE_EXAMPLE}
        aiPrompt={EDITORIAL_PROMPT}
      >
        <AiEditorialWorkbench />
      </ComponentCard>

      <ComponentCard
        zh="项目交付看板"
        en="Project Delivery Board"
        className="md:col-span-2 xl:col-span-3"
        vertical
        codeExample={DELIVERY_CODE_EXAMPLE}
        aiPrompt={DELIVERY_PROMPT}
      >
        <ProjectDeliveryBoard />
      </ComponentCard>

      {/* ---------- 布局模式（Tailwind / CSS） ---------- */}

      <ComponentCard zh="圣杯布局" en="Holy Grail Layout" vertical>
        <div className="flex h-36 w-full flex-col gap-1 text-[9px] font-medium text-white">
          <Bar className="flex h-6 items-center justify-center bg-sky-500">Header 页头</Bar>
          <div className="flex flex-1 gap-1">
            <Bar className="flex w-1/4 items-center justify-center bg-teal-500">Nav</Bar>
            <Bar className="flex flex-1 items-center justify-center bg-zinc-300 text-zinc-600">Main 主内容</Bar>
            <Bar className="flex w-1/4 items-center justify-center bg-teal-500">Aside</Bar>
          </div>
          <Bar className="flex h-6 items-center justify-center bg-sky-500">Footer 页脚</Bar>
        </div>
      </ComponentCard>

      <ComponentCard zh="侧边栏布局" en="Sidebar Layout" vertical>
        <div className="flex h-36 w-full gap-1 text-[9px] font-medium text-white">
          <div className="flex w-1/4 flex-col gap-1">
            <Bar className="flex h-5 items-center justify-center bg-indigo-500">Logo</Bar>
            <Bar className="flex flex-1 items-center justify-center bg-indigo-400">Menu 菜单</Bar>
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <Bar className="flex h-5 items-center justify-center bg-sky-500">Header</Bar>
            <Bar className="flex flex-1 items-center justify-center bg-zinc-300 text-zinc-600">Content 内容区</Bar>
          </div>
        </div>
      </ComponentCard>

      <ComponentCard zh="Flex 弹性布局" en="Flexbox Layout" vertical>
        <div className="flex w-full items-center justify-between rounded bg-zinc-100 p-2 text-[9px] text-white">
          <Bar className="flex h-8 w-10 items-center justify-center bg-rose-400">左</Bar>
          <Bar className="flex h-8 w-10 items-center justify-center bg-rose-400">右</Bar>
        </div>
        <div className="flex w-full items-center justify-center gap-2 rounded bg-zinc-100 p-2 text-[9px] text-white">
          <Bar className="flex h-8 w-10 items-center justify-center bg-amber-400">居中</Bar>
          <Bar className="flex h-8 w-10 items-center justify-center bg-amber-400">gap</Bar>
        </div>
        <div className="flex w-full items-end justify-around rounded bg-zinc-100 p-2 pb-1 text-[9px] text-white">
          <Bar className="flex h-8 w-10 items-center justify-center bg-emerald-400">底</Bar>
          <Bar className="flex h-5 w-10 items-center justify-center bg-emerald-400">对</Bar>
          <Bar className="flex h-10 w-10 items-center justify-center bg-emerald-400">齐</Bar>
        </div>
        <p className="text-center text-[10px] text-zinc-400">justify-between / justify-center+gap / items-end</p>
      </ComponentCard>

      <ComponentCard zh="Grid 栅格布局" en="CSS Grid Layout" vertical>
        <div className="grid h-36 w-full grid-cols-4 grid-rows-3 gap-1 text-[9px] font-medium text-white">
          <Bar className="col-span-4 flex items-center justify-center bg-violet-400">grid-column: span 4</Bar>
          <Bar className="col-span-1 row-span-2 flex items-center justify-center bg-violet-500">span 1×2</Bar>
          <Bar className="col-span-2 flex items-center justify-center bg-violet-300 text-violet-700">span 2</Bar>
          <Bar className="col-span-1 row-span-2 flex items-center justify-center bg-violet-500">1×2</Bar>
          <Bar className="col-span-2 flex items-center justify-center bg-violet-300 text-violet-700">span 2</Bar>
        </div>
      </ComponentCard>

      <ComponentCard zh="响应式栅格" en="Responsive Grid" vertical>
        <div className="grid w-full grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
          {['1列', 'sm:2列', 'lg:4列', '自适应'].map((t) => (
            <Bar key={t} className="flex h-10 items-center justify-center bg-sky-400 text-[9px] font-medium text-white">{t}</Bar>
          ))}
        </div>
        <p className="text-center text-[10px] text-zinc-400">grid-cols-1 → sm:grid-cols-2 → lg:grid-cols-4（缩放浏览器窗口查看）</p>
      </ComponentCard>

      <ComponentCard zh="瀑布流布局" en="Masonry (CSS columns)" vertical>
        <div className="w-full columns-3 gap-1.5 text-[9px] font-medium text-white">
          {[14, 8, 18, 10, 16, 12].map((h, i) => (
            <Bar
              key={i}
              className={`mb-1.5 flex w-full items-center justify-center break-inside-avoid ${i % 2 ? 'bg-orange-300' : 'bg-orange-400'}`}
            >
              <span style={{ lineHeight: `${h * 4}px` }}>块{i + 1}</span>
            </Bar>
          ))}
        </div>
        <p className="text-center text-[10px] text-zinc-400">columns-3 + break-inside-avoid</p>
      </ComponentCard>

      <ComponentCard zh="吸顶区块" en="Sticky Section" vertical>
        <div className="h-36 w-full overflow-y-auto rounded border border-zinc-200 text-xs">
          <div className="sticky top-0 z-10 bg-teal-500 px-3 py-1.5 font-medium text-white">吸顶标题 position: sticky</div>
          {Array.from({ length: 8 }, (_, i) => (
            <p key={i} className="border-b border-zinc-100 px-3 py-2 text-zinc-500">列表内容 {i + 1} —— 向下滚动试试</p>
          ))}
        </div>
      </ComponentCard>

      <ComponentCard zh="元素居中技巧" en="Centering Techniques">
        <div className="grid h-20 w-20 place-items-center rounded bg-zinc-100">
          <span className="rounded bg-blue-500 px-1.5 py-0.5 text-[9px] text-white">grid</span>
        </div>
        <div className="flex h-20 w-20 items-center justify-center rounded bg-zinc-100">
          <span className="rounded bg-emerald-500 px-1.5 py-0.5 text-[9px] text-white">flex</span>
        </div>
        <div className="relative h-20 w-20 rounded bg-zinc-100">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded bg-violet-500 px-1.5 py-0.5 text-[9px] text-white">absolute</span>
        </div>
      </ComponentCard>

      <ComponentCard zh="多栏页脚" en="Footer Layout" vertical>
        <div className="flex h-36 w-full flex-col gap-1">
          <div className="flex flex-1 gap-1">
            {['产品', '文档', '关于'].map((t) => (
              <Bar key={t} className="flex flex-1 items-center justify-center bg-zinc-700 text-[9px] font-medium text-zinc-200">{t} 链接组</Bar>
            ))}
            <Bar className="flex flex-[1.5] items-center justify-center bg-zinc-600 text-[9px] font-medium text-zinc-200">订阅框</Bar>
          </div>
          <Bar className="flex h-5 items-center justify-center bg-zinc-800 text-[9px] text-zinc-300">© 版权信息栏</Bar>
        </div>
      </ComponentCard>

      {/* ---------- 页面结构组件 ---------- */}

      <ComponentCard zh="面包屑导航" en="Breadcrumb (shadcn/ui)" vertical>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="#layout">首页</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator><Slash className="h-3 w-3" /></BreadcrumbSeparator>
            <BreadcrumbItem><BreadcrumbLink href="#layout">组件库</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator><Slash className="h-3 w-3" /></BreadcrumbSeparator>
            <BreadcrumbItem><BreadcrumbPage>面包屑</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <p className="text-center text-[10px] text-zinc-400">表达「当前页面在站点层级中的位置」</p>
      </ComponentCard>

      <ComponentCard zh="导航菜单" en="Menu / Navigation (Ant Design)" vertical>
        <Menu
          mode="horizontal"
          defaultSelectedKeys={['home']}
          style={{ width: '100%', border: 'none' }}
          items={[
            { key: 'home', icon: <HomeOutlined />, label: '首页' },
            { key: 'app', icon: <AppstoreOutlined />, label: '应用' },
            {
              key: 'sub',
              icon: <SettingOutlined />,
              label: '设置',
              children: [
                { key: 's1', label: '账号设置' },
                { key: 's2', label: '偏好设置' },
              ],
            },
            { key: 'mail', icon: <MailOutlined />, label: '消息' },
          ]}
        />
      </ComponentCard>

      <ComponentCard zh="下拉菜单" en="Dropdown Menu (shadcn/ui)">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">我的账户 <ChevronDown className="ml-1 h-3.5 w-3.5" /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>账户</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>个人资料</DropdownMenuItem>
            <DropdownMenuItem>订阅管理</DropdownMenuItem>
            <DropdownMenuItem>退出登录</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ComponentCard>

      <ComponentCard zh="抽屉" en="Drawer (Ant Design)">
        <Button variant="outline" onClick={() => setDrawerOpen(true)}>打开右侧抽屉</Button>
        <Drawer title="抽屉 Drawer" placement="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <p>从屏幕边缘滑出的浮层，常用于详情、筛选、设置面板。</p>
        </Drawer>
      </ComponentCard>

      <ComponentCard zh="锚点导航" en="Anchor (Ant Design)" vertical>
        <Anchor
          affix={false}
          items={[
            { key: 'shadcn', href: '#shadcn', title: 'shadcn/ui' },
            { key: 'antd', href: '#antd', title: 'Ant Design' },
            { key: 'arco', href: '#arco', title: 'Arco Design' },
            { key: 'mui', href: '#mui', title: 'MUI' },
            { key: 'animation', href: '#animation', title: '动画特效' },
          ]}
        />
        <p className="text-center text-[10px] text-zinc-400">点击可跳转到本页对应区块</p>
      </ComponentCard>

      <ComponentCard zh="可拖拽分栏" en="Resizable Panels (shadcn/ui)" vertical>
        <ResizablePanelGroup orientation="horizontal" className="h-32 w-full rounded-lg border border-zinc-200">
          <ResizablePanel defaultSize="30%">
            <div className="flex h-full items-center justify-center bg-zinc-50 text-xs text-zinc-500">左侧面板</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="70%">
            <ResizablePanelGroup orientation="vertical">
              <ResizablePanel defaultSize="50%">
                <div className="flex h-full items-center justify-center text-xs text-zinc-500">右上</div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize="50%">
                <div className="flex h-full items-center justify-center bg-zinc-50 text-xs text-zinc-500">右下</div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
        <p className="text-center text-[10px] text-zinc-400">拖动分隔条调整面板尺寸</p>
      </ComponentCard>
    </SectionShell>
  )
}
