import { useMemo, useState, type ReactNode } from 'react'
import {
  Bubble,
  Conversations,
  Sender,
  Sources,
  ThoughtChain,
  type BubbleItemType,
  type ThoughtChainItemType,
} from '@ant-design/x'
import {
  Alert,
  Button,
  Input,
  Progress,
  Select,
  Tag,
  Tooltip,
} from 'antd'
import {
  Bot,
  Check,
  CirclePause,
  CirclePlay,
  FileCheck2,
  FileText,
  FlaskConical,
  FolderSearch2,
  LockKeyhole,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  SquareArrowOutUpRight,
  UserCheck,
} from 'lucide-react'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

export const AI_KNOWLEDGE_GOVERNANCE_PROMPT = `请实现一个中文优先的企业知识库治理台。

业务目标：知识管理员接入制度、产品手册和客服知识，检查解析、切片、索引与权限范围，再用检索测试会话验证召回结果和引用定位；验证通过后才能发布新索引，并支持回滚。
核心布局：桌面端使用可拖拽三栏（来源与测试会话 / 资料和索引状态 / 检索验证与引用）；平板端前两栏并排、验证区置底；375px 手机端按来源、索引、验证、输入框单列重排，不得产生横向滚动。所有移动端触控目标至少 44px。
交互：切换来源同步索引状态与权限；切换测试会话同步问题、命中片段和引用；点击引用定位到资料片段；重新索引、发布和回滚都要更新版本状态并保留审计摘要。
状态：覆盖无来源 empty、解析或索引 loading、单个文件失败 error、仅部分资料可检索 partial、权限规则冲突、离线恢复，以及无发布权限的只读态。
治理边界：不同角色只能检索授权范围；敏感资料不能因向量检索绕过 ACL；回答必须带来源，未召回时明确返回“不足以回答”，不得生成研究报告或补写事实。
可访问性：来源、会话、索引和引用选中状态具有语义；键盘可完成切换、测试与发布；状态变化通过 aria-live 播报。

使用 React 19、TypeScript、项目现有 @ant-design/x、antd、ResizablePanelGroup 与 Tailwind CSS 的公开 API，不新增依赖。输出数据类型、受控状态、响应式策略、异常状态与验收清单。`

export const AI_DOCUMENT_VERIFICATION_PROMPT = `请实现一个中文智能文档核验台。

业务目标：运营人员核验合同、发票或证照的 OCR / 多模态抽取结果；必须对照原文确认字段、置信度和风险，低置信字段不能自动写回业务系统。
核心布局：桌面端为可拖拽的文档预览 / 字段列表 / 人工确认三栏；平板端预览与字段双栏、确认区换到下一行；375px 手机端依次呈现文档、字段、当前字段核验，不缩小文档文字且无横向滚动。移动端触控目标至少 44px。
交互：选择字段时定位并高亮文档证据；允许确认原值或填写修正值；进度和待处理数量实时联动，提交前展示修改摘要。
状态：覆盖文件上传 loading、无文档 empty、解析 error、只识别部分页面 partial、加密文件、低清晰度、字段冲突和服务超时。
权限：核验员可确认与修正，观察者只读；敏感证件号按角色脱敏；最终写回需要二次确认、操作人和审计记录。
可访问性：不能只靠颜色表达置信度；字段与原文证据建立可理解的关联；错误汇总可聚焦，进度变化使用 aria-live。

使用 React 19、TypeScript、项目现有 @ant-design/x、antd、ResizablePanelGroup 与 Tailwind CSS 的公开 API，不新增依赖。输出模拟数据、状态机、响应式结构和验收清单。`

export const AGENT_RUN_CONTROL_PROMPT = `请实现一个中文智能体工作流编排与调试台。

业务目标：让业务配置人员组合输入、工具、条件、产物和审批节点，使用模拟数据运行工作流，并从最近检查点重试失败节点；高风险动作必须停在人工批准门。
信息边界：ThoughtChain 只能展示可观察执行事件，例如“已校验输入”“调用知识库”“生成草稿”“等待审批”；不得展示、伪造或暗示模型隐藏推理、内部思维链或密钥。
核心布局：桌面端为工作流与节点配置 / 模拟运行轨迹 / 产物与审批三栏；平板端配置与轨迹双栏、产物区置底；375px 手机端用步骤列表替代缩放画布，并让当前状态与危险操作始终清晰。所有移动端触控目标至少 44px。
交互：切换工作流同步节点配置、轨迹和产物；可选节点能够启停；暂停后状态立即联动；失败后从检查点重试；涉及发布、付款、删除或外发的动作必须停在人工批准门。
状态：覆盖排队 empty、执行 loading、工具 error、只有部分工具成功的 partial、用户取消、超时重试、已完成和无审批权限的只读态。
安全：工具参数和产物可审计；凭证脱敏；批准与拒绝必须记录理由；高风险操作二次确认并提供可撤销策略。
可访问性：进度与状态不能只用颜色；动态状态通过 aria-live 播报；键盘可操作队列、暂停和审批。

使用 React 19、TypeScript、项目现有 @ant-design/x ThoughtChain、antd、ResizablePanelGroup 与 Tailwind CSS 的公开 API，不新增依赖。输出状态机、事件数据结构、权限矩阵和验收清单。`

export const MODEL_EVALUATION_PROMPT = `请实现一个中文模型评测对比台。

业务目标：产品与算法人员使用同一提示词和变量并排比较两个模型输出，依据明确量表评分，再由人工选择当前基线；一次漂亮回答不能替代多样本评测。
核心布局：桌面端为提示词与变量 / 双模型输出 / 评分与基线三栏；平板端提示词置顶、双输出并排、评分置底；375px 手机端两个模型纵向排列，并保留同一测试输入和评分上下文。所有移动端触控目标至少 44px。
交互：修改变量并重新运行会同步刷新两侧输出；评分实时汇总；选择基线需要人工确认且记录评测轮次、模型版本、参数与样本集。
状态：覆盖未运行 empty、批量评测 loading、单侧模型失败 error、部分样本完成 partial、超时、配额不足，以及无设定基线权限的只读态。
评测治理：同时展示质量、事实性、格式遵循、时延和成本；避免只按主观偏好判断；提示词与数据集版本可追溯，敏感变量脱敏。
可访问性：模型标签不能只靠颜色区分；评分控件具备可读标签和键盘操作；运行与基线变更通过 aria-live 播报。

使用 React 19、TypeScript、项目现有 @ant-design/x、antd、ResizablePanelGroup 与 Tailwind CSS 的公开 API，不新增依赖。输出类型、受控状态、响应式实现、评测记录结构与验收清单。`

const surfaceClass =
  'min-w-0 rounded-xl border border-zinc-200 bg-white p-3 shadow-sm'
const headingClass = 'text-sm font-semibold text-zinc-900'
const mutedClass = 'text-xs leading-5 text-zinc-500'
const touchButtonClass = 'min-h-11 min-w-11'

function WorkspaceHeader({
  icon,
  eyebrow,
  title,
  description,
  action,
}: {
  icon: ReactNode
  eyebrow: string
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <header className="flex min-w-0 flex-col gap-3 border-b border-zinc-200 bg-white px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          {icon}
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-wide text-indigo-600">
            {eyebrow}
          </p>
          <h3 className="truncate text-base font-semibold text-zinc-950">
            {title}
          </h3>
          <p className="mt-0.5 text-xs leading-5 text-zinc-500">
            {description}
          </p>
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  )
}

function PaneTitle({
  children,
  trailing,
}: {
  children: ReactNode
  trailing?: ReactNode
}) {
  return (
    <div className="mb-3 flex min-h-8 items-center justify-between gap-2">
      <h4 className={headingClass}>{children}</h4>
      {trailing}
    </div>
  )
}

type KnowledgeSource = {
  key: string
  title: string
  kind: string
  records: number
  indexed: number
  updatedAt: string
  access: string
  status: 'ready' | 'partial' | 'syncing'
  excerpt: string
}

type RetrievalTest = {
  key: string
  label: string
  group: string
  question: string
  answer: string
  sourceKeys: string[]
}

const KNOWLEDGE_SOURCES: KnowledgeSource[] = [
  {
    key: 'product',
    title: '产品使用手册',
    kind: '文档空间',
    records: 128,
    indexed: 128,
    updatedAt: '12 分钟前',
    access: '全员可检索',
    status: 'ready',
    excerpt:
      '管理员可在“组织设置 > 成员与权限”中批量导入成员，并在提交前预览权限影响范围。',
  },
  {
    key: 'policy',
    title: '售后与退款制度',
    kind: '制度库',
    records: 42,
    indexed: 39,
    updatedAt: '1 小时前',
    access: '客服与财务',
    status: 'partial',
    excerpt:
      '企业年付订单在服务未启用前可申请原路退款；已开具发票时须先完成红冲流程。',
  },
  {
    key: 'service',
    title: '客服优质回复集',
    kind: '结构化数据',
    records: 860,
    indexed: 860,
    updatedAt: '昨天 18:20',
    access: '客服团队',
    status: 'ready',
    excerpt:
      '解释权限变更时，应先说明影响对象，再给出操作路径，不承诺未核实的恢复时效。',
  },
]

const RETRIEVAL_TESTS: RetrievalTest[] = [
  {
    key: 'member-import',
    label: '批量导入成员',
    group: '发布前测试',
    question: '企业管理员怎样批量导入成员？',
    answer:
      '可进入“组织设置 > 成员与权限”，下载模板并批量导入。提交前系统会展示新增成员与权限变化，确认后再生效。',
    sourceKeys: ['product'],
  },
  {
    key: 'annual-refund',
    label: '年付订单退款',
    group: '发布前测试',
    question: '企业年付订单还没有启用，如何退款？',
    answer:
      '制度库显示：服务未启用时可申请原路退款；如已开票，需先完成发票红冲。当前有 3 条制度尚未索引，建议发布前人工复核。',
    sourceKeys: ['policy'],
  },
  {
    key: 'permission-copy',
    label: '权限变更话术',
    group: '回归测试',
    question: '如何向客户解释权限变更？',
    answer:
      '建议先说明受影响的成员和功能，再提供准确操作路径；对于恢复时间，只能引用已确认的服务承诺。',
    sourceKeys: ['product', 'service'],
  },
]

export function AiKnowledgeGovernanceWorkspace() {
  const [activeSourceKey, setActiveSourceKey] = useState(
    KNOWLEDGE_SOURCES[0].key,
  )
  const [activeTestKey, setActiveTestKey] = useState(RETRIEVAL_TESTS[0].key)
  const [query, setQuery] = useState('')
  const [indexRevision, setIndexRevision] = useState(12)
  const [publishedRevision, setPublishedRevision] = useState(11)
  const [testMessages, setTestMessages] = useState<
    Record<string, Array<{ question: string; answer: string }>>
  >({})
  const [announcement, setAnnouncement] = useState('知识库治理台已载入')

  const activeSource =
    KNOWLEDGE_SOURCES.find((source) => source.key === activeSourceKey) ??
    KNOWLEDGE_SOURCES[0]
  const activeTest =
    RETRIEVAL_TESTS.find((test) => test.key === activeTestKey) ??
    RETRIEVAL_TESTS[0]
  const citedSources = activeTest.sourceKeys
    .map((key) => KNOWLEDGE_SOURCES.find((source) => source.key === key))
    .filter((source): source is KnowledgeSource => Boolean(source))
  const indexPercent = Math.round(
    (activeSource.indexed / activeSource.records) * 100,
  )

  const bubbleItems = useMemo<BubbleItemType[]>(() => {
    const base: BubbleItemType[] = [
      {
        key: `${activeTest.key}-question`,
        role: 'user',
        content: activeTest.question,
      },
      {
        key: `${activeTest.key}-answer`,
        role: 'ai',
        content: activeTest.answer,
        footer: <Tag color="blue">{citedSources.length} 条引用</Tag>,
      },
    ]
    const extras = testMessages[activeTest.key] ?? []
    extras.forEach((item, index) => {
      base.push(
        {
          key: `${activeTest.key}-test-question-${index}`,
          role: 'user',
          content: item.question,
        },
        {
          key: `${activeTest.key}-test-answer-${index}`,
          role: 'ai',
          content: item.answer,
          footer: <Tag color="gold">本地模拟结果</Tag>,
        },
      )
    })
    return base
  }, [activeTest, citedSources.length, testMessages])

  const chooseTest = (key: string) => {
    const next =
      RETRIEVAL_TESTS.find((test) => test.key === key) ?? RETRIEVAL_TESTS[0]
    setActiveTestKey(next.key)
    setActiveSourceKey(next.sourceKeys[0])
    setAnnouncement(`已切换到检索测试“${next.label}”，引用已同步`)
  }

  const submitRetrievalTest = (message: string) => {
    const normalized = message.trim()
    if (!normalized) return
    setTestMessages((current) => ({
      ...current,
      [activeTest.key]: [
        ...(current[activeTest.key] ?? []),
        {
          question: normalized,
          answer: `命中“${activeSource.title}”的授权片段。此处仅模拟召回与引用定位；资料不足时正式系统应明确返回无法回答。`,
        },
      ],
    }))
    setQuery('')
    setAnnouncement('检索测试已完成，模拟结果等待引用核验')
  }

  const sourcePane = (
    <section className={`${surfaceClass} h-full overflow-y-auto`}>
      <PaneTitle trailing={<Tag>{KNOWLEDGE_SOURCES.length} 个来源</Tag>}>
        来源与测试
      </PaneTitle>
      <div className="space-y-2">
        {KNOWLEDGE_SOURCES.map((source) => {
          const selected = source.key === activeSource.key
          return (
            <button
              key={source.key}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setActiveSourceKey(source.key)
                setAnnouncement(`已查看来源“${source.title}”的索引状态`)
              }}
              className={`min-h-11 w-full rounded-lg border p-3 text-left transition ${
                selected
                  ? 'border-indigo-300 bg-indigo-50'
                  : 'border-zinc-200 hover:border-zinc-300'
              }`}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-900">
                  {source.title}
                </span>
                <Tag
                  color={
                    source.status === 'ready'
                      ? 'green'
                      : source.status === 'partial'
                        ? 'gold'
                        : 'processing'
                  }
                >
                  {source.status === 'ready'
                    ? '可检索'
                    : source.status === 'partial'
                      ? '部分可用'
                      : '索引中'}
                </Tag>
              </span>
              <span className="mt-1 block text-xs text-zinc-500">
                {source.kind} · {source.access}
              </span>
            </button>
          )
        })}
      </div>
      <p className="mb-2 mt-5 text-xs font-semibold text-zinc-700">
        检索测试会话
      </p>
      <div className="space-y-1">
        {RETRIEVAL_TESTS.map((test) => (
          <button
            key={test.key}
            type="button"
            aria-pressed={test.key === activeTest.key}
            onClick={() => chooseTest(test.key)}
            className={`min-h-11 w-full rounded-lg px-3 text-left text-xs transition ${
              test.key === activeTest.key
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            {test.label}
          </button>
        ))}
      </div>
    </section>
  )

  const indexPane = (
    <section className={`${surfaceClass} h-full overflow-y-auto`}>
      <PaneTitle
        trailing={
          <Tag color={activeSource.status === 'partial' ? 'gold' : 'green'}>
            {indexPercent}% 已索引
          </Tag>
        }
      >
        资料与索引
      </PaneTitle>
      <div className="rounded-lg bg-zinc-50 p-3">
        <p className="text-sm font-semibold text-zinc-900">
          {activeSource.title}
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          {activeSource.records} 份资料 · 更新于 {activeSource.updatedAt}
        </p>
        <Progress
          className="mt-3"
          percent={indexPercent}
          size="small"
          status={activeSource.status === 'partial' ? 'exception' : 'normal'}
          aria-label={`${activeSource.title}索引进度 ${indexPercent}%`}
        />
      </div>
      <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-1">
        <div>
          <dt className="text-zinc-400">切片策略</dt>
          <dd className="mt-1 font-medium text-zinc-800">
            按标题层级 · 600 字
          </dd>
        </div>
        <div>
          <dt className="text-zinc-400">访问范围</dt>
          <dd className="mt-1 font-medium text-zinc-800">
            {activeSource.access}
          </dd>
        </div>
        <div>
          <dt className="text-zinc-400">草稿索引</dt>
          <dd className="mt-1 font-medium text-zinc-800">
            revision-{indexRevision}
          </dd>
        </div>
        <div>
          <dt className="text-zinc-400">线上索引</dt>
          <dd className="mt-1 font-medium text-zinc-800">
            revision-{publishedRevision}
          </dd>
        </div>
      </dl>
      {activeSource.status === 'partial' && (
        <Alert
          className="mt-4"
          type="warning"
          showIcon
          title={`${activeSource.records - activeSource.indexed} 份资料索引失败`}
          description="失败资料不会参与回答；发布前应修复或明确接受部分可用状态。"
        />
      )}
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        <Button
          className={touchButtonClass}
          icon={<RotateCcw size={14} />}
          onClick={() => {
            const next = indexRevision + 1
            setIndexRevision(next)
            setAnnouncement(`已完成模拟重建，草稿索引升级为 revision-${next}`)
          }}
        >
          重新索引
        </Button>
        {publishedRevision === indexRevision ? (
          <Button
            className={touchButtonClass}
            onClick={() => {
              const previous = Math.max(1, publishedRevision - 1)
              setPublishedRevision(previous)
              setAnnouncement(`线上索引已回滚到 revision-${previous}`)
            }}
          >
            回滚上一版
          </Button>
        ) : (
          <Button
            type="primary"
            className={touchButtonClass}
            onClick={() => {
              setPublishedRevision(indexRevision)
              setAnnouncement(`revision-${indexRevision} 已人工发布`)
            }}
          >
            发布草稿索引
          </Button>
        )}
      </div>
      <p className="mt-3 flex gap-2 text-xs leading-5 text-zinc-500">
        <LockKeyhole className="mt-0.5 size-3.5 shrink-0" />
        ACL 在检索前过滤，向量相似度不能绕过资料权限。
      </p>
    </section>
  )

  const verificationPane = (
    <aside className={`${surfaceClass} flex h-full min-h-0 flex-col`}>
      <PaneTitle
        trailing={
          <Tag color="blue" icon={<ShieldCheck size={12} />}>
            引用可定位
          </Tag>
        }
      >
        检索验证
      </PaneTitle>
      <Conversations
        className="max-h-28 shrink-0 overflow-y-auto"
        items={RETRIEVAL_TESTS.map((test) => ({
          key: test.key,
          label: test.label,
          group: test.group,
          icon: <FolderSearch2 size={15} />,
        }))}
        activeKey={activeTest.key}
        onActiveChange={chooseTest}
        styles={{ item: { minHeight: 44 } }}
      />
      <div className="mt-3 min-h-48 flex-1 overflow-y-auto border-t border-zinc-100 pt-3">
        <Bubble.List
          items={bubbleItems}
          role={{
            user: {
              placement: 'end',
              variant: 'filled',
              styles: { content: { maxWidth: 520 } },
            },
            ai: {
              placement: 'start',
              variant: 'outlined',
              styles: { content: { maxWidth: 560 } },
            },
          }}
        />
        <Sources
          className="mt-3"
          title={`${citedSources.length} 条命中来源`}
          items={citedSources.map((source) => ({
            key: source.key,
            title: source.title,
            description: `${source.kind} · ${source.access}`,
          }))}
          activeKey={activeSource.key}
          defaultExpanded
          onClick={(source) => {
            const key = String(source.key)
            setActiveSourceKey(key)
            setAnnouncement(`已定位引用“${String(source.title)}”`)
          }}
        />
        <p className="mt-2 rounded-lg bg-indigo-50 p-3 text-xs leading-5 text-indigo-950">
          <strong>{activeSource.title}：</strong>
          {activeSource.excerpt}
        </p>
      </div>
      <div className="mt-3 border-t border-zinc-100 pt-3">
        <Sender
          value={query}
          onChange={setQuery}
          onSubmit={submitRetrievalTest}
          placeholder="输入一条检索回归问题…"
          autoSize={{ minRows: 1, maxRows: 3 }}
          suffix={(_, { components: { SendButton } }) => (
            <SendButton
              aria-label="运行检索测试"
              style={{ minWidth: 44, minHeight: 44 }}
            />
          )}
        />
      </div>
    </aside>
  )

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/80">
      <WorkspaceHeader
        icon={<Search size={18} />}
        eyebrow="KNOWLEDGE GOVERNANCE"
        title="企业知识库治理台"
        description="从来源接入、索引权限到检索验证与版本发布"
        action={
          <Tag color={publishedRevision === indexRevision ? 'green' : 'gold'}>
            {publishedRevision === indexRevision ? '草稿已发布' : '有待发布变更'}
          </Tag>
        }
      />
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <div className="hidden lg:block">
        <ResizablePanelGroup
          orientation="horizontal"
          className="h-[590px] w-full p-3"
        >
          <ResizablePanel defaultSize="24%" minSize="18%">
            {sourcePane}
          </ResizablePanel>
          <ResizableHandle withHandle className="mx-2 bg-zinc-200" />
          <ResizablePanel defaultSize="29%" minSize="22%">
            {indexPane}
          </ResizablePanel>
          <ResizableHandle withHandle className="mx-2 bg-zinc-200" />
          <ResizablePanel defaultSize="47%" minSize="34%">
            {verificationPane}
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <div className="grid min-w-0 gap-3 p-3 md:grid-cols-2 lg:hidden">
        <div>{sourcePane}</div>
        <div>{indexPane}</div>
        <div className="min-h-[560px] md:col-span-2">
          {verificationPane}
        </div>
      </div>
    </div>
  )
}

type VerificationField = {
  key: string
  label: string
  value: string
  confidence: number
  evidence: string
  page: number
}

const VERIFICATION_FIELDS: VerificationField[] = [
  {
    key: 'party',
    label: '供应商名称',
    value: '上海澄远数据服务有限公司',
    confidence: 98,
    evidence: '甲方：上海澄远数据服务有限公司',
    page: 1,
  },
  {
    key: 'amount',
    label: '合同金额',
    value: '¥ 286,000.00',
    confidence: 87,
    evidence: '合同总额：人民币贰拾捌万陆仟元整',
    page: 2,
  },
  {
    key: 'date',
    label: '履约截止日',
    value: '2026-09-30',
    confidence: 64,
    evidence: '应于二〇二六年九月三十日前完成交付',
    page: 3,
  },
  {
    key: 'account',
    label: '收款账户',
    value: '6222 **** **** 1028',
    confidence: 72,
    evidence: '账号：6222 88** **** 1028（敏感字段已脱敏）',
    page: 4,
  },
]

type FieldReviewStatus = 'pending' | 'confirmed' | 'corrected'

export function AiDocumentVerificationWorkspace() {
  const [activeFieldKey, setActiveFieldKey] = useState(
    VERIFICATION_FIELDS[0].key,
  )
  const [statuses, setStatuses] = useState<
    Record<string, FieldReviewStatus>
  >({})
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(
      VERIFICATION_FIELDS.map((field) => [field.key, field.value]),
    ),
  )
  const [draftValue, setDraftValue] = useState(VERIFICATION_FIELDS[0].value)
  const [announcement, setAnnouncement] = useState('文档解析完成，等待人工核验')

  const activeField =
    VERIFICATION_FIELDS.find((field) => field.key === activeFieldKey) ??
    VERIFICATION_FIELDS[0]
  const reviewedCount = VERIFICATION_FIELDS.filter(
    (field) => statuses[field.key],
  ).length
  const progress = Math.round(
    (reviewedCount / VERIFICATION_FIELDS.length) * 100,
  )

  const chooseField = (field: VerificationField) => {
    setActiveFieldKey(field.key)
    setDraftValue(values[field.key])
    setAnnouncement(
      `已定位“${field.label}”在第 ${field.page} 页的原文证据`,
    )
  }

  const confirmField = () => {
    setStatuses((current) => ({
      ...current,
      [activeField.key]: 'confirmed',
    }))
    setAnnouncement(`已人工确认“${activeField.label}”`)
  }

  const correctField = () => {
    const normalized = draftValue.trim()
    if (!normalized) return
    setValues((current) => ({ ...current, [activeField.key]: normalized }))
    setStatuses((current) => ({
      ...current,
      [activeField.key]: 'corrected',
    }))
    setAnnouncement(`已修正“${activeField.label}”，变更将进入审计记录`)
  }

  const previewPane = (
    <section className={`${surfaceClass} h-full overflow-y-auto`}>
      <PaneTitle
        trailing={
          <span className="text-xs text-zinc-500">
            第 {activeField.page} / 6 页
          </span>
        }
      >
        文档预览
      </PaneTitle>
      <div className="mx-auto min-h-[330px] max-w-md rounded-lg border border-zinc-200 bg-stone-50 p-5 text-sm leading-7 text-zinc-700 shadow-inner">
        <div className="mb-6 text-center">
          <p className="font-serif text-lg font-semibold text-zinc-900">
            企业服务采购合同
          </p>
          <p className="mt-1 text-xs text-zinc-400">合同编号 CY-2026-0418</p>
        </div>
        <p>
          本合同由双方在平等、自愿的基础上签订，用于约定数据服务采购与交付事项。
        </p>
        <p
          className="my-4 rounded-md border border-amber-300 bg-amber-50 px-2 py-1 text-zinc-950"
          aria-label={`当前字段原文证据：${activeField.evidence}`}
        >
          {activeField.evidence}
        </p>
        <p>
          交付物应满足附件一所列验收标准。涉及个人信息的数据须按双方安全规范完成脱敏。
        </p>
        <p className="mt-7 text-right text-xs text-zinc-400">
          当前高亮：{activeField.label}
        </p>
      </div>
    </section>
  )

  const fieldPane = (
    <section className={`${surfaceClass} h-full overflow-y-auto`}>
      <PaneTitle trailing={<Tag color="gold">{reviewedCount} / 4 已核验</Tag>}>
        结构化字段
      </PaneTitle>
      <Progress
        percent={progress}
        size="small"
        aria-label={`字段核验进度 ${progress}%`}
      />
      <div className="mt-3 space-y-2">
        {VERIFICATION_FIELDS.map((field) => {
          const status = statuses[field.key] ?? 'pending'
          const selected = field.key === activeField.key
          return (
            <button
              key={field.key}
              type="button"
              aria-pressed={selected}
              onClick={() => chooseField(field)}
              className={`min-h-11 w-full rounded-lg border p-3 text-left transition ${
                selected
                  ? 'border-indigo-300 bg-indigo-50'
                  : 'border-zinc-200 bg-white hover:border-zinc-300'
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-800">
                  {field.label}
                </span>
                <span className="flex items-center gap-1.5">
                  <Tag
                    color={
                      field.confidence >= 90
                        ? 'green'
                        : field.confidence >= 75
                          ? 'blue'
                          : 'gold'
                    }
                  >
                    {field.confidence}% 置信
                  </Tag>
                  {status !== 'pending' && (
                    <Check size={14} className="text-emerald-600" />
                  )}
                </span>
              </span>
              <span className="mt-1 block break-words text-xs text-zinc-600">
                {values[field.key]}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )

  const reviewPane = (
    <aside className={`${surfaceClass} h-full overflow-y-auto`}>
      <PaneTitle trailing={<Tag>人工确认</Tag>}>当前字段</PaneTitle>
      <p className="text-sm font-semibold text-zinc-900">
        {activeField.label}
      </p>
      <div className="mt-2 flex items-center gap-2">
        <Progress
          percent={activeField.confidence}
          size="small"
          showInfo={false}
          className="min-w-0 flex-1"
        />
        <span className="shrink-0 text-xs text-zinc-500">
          {activeField.confidence}% 置信度
        </span>
      </div>
      {activeField.confidence < 75 && (
        <Alert
          className="mt-3"
          type="warning"
          showIcon
          title="低置信字段，必须人工确认"
        />
      )}
      <label
        htmlFor={`verification-${activeField.key}`}
        className="mt-4 block text-xs font-medium text-zinc-700"
      >
        核验值
      </label>
      <Input
        id={`verification-${activeField.key}`}
        className="mt-1 min-h-11"
        value={draftValue}
        onChange={(event) => setDraftValue(event.target.value)}
      />
      <p className="mt-3 rounded-lg bg-zinc-50 p-3 text-xs leading-5 text-zinc-600">
        <strong className="text-zinc-800">原文：</strong>
        {activeField.evidence}
      </p>
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <Button
          className={touchButtonClass}
          icon={<RotateCcw size={14} />}
          onClick={correctField}
          disabled={draftValue.trim() === values[activeField.key]}
        >
          保存修正
        </Button>
        <Button
          type="primary"
          className={touchButtonClass}
          icon={<UserCheck size={14} />}
          onClick={confirmField}
        >
          确认原值
        </Button>
      </div>
      <p className="mt-3 flex gap-2 text-xs leading-5 text-zinc-500">
        <LockKeyhole className="mt-0.5 size-3.5 shrink-0" />
        收款账户按当前角色脱敏；写回业务系统仍需二次确认。
      </p>
    </aside>
  )

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/80">
      <WorkspaceHeader
        icon={<FileCheck2 size={18} />}
        eyebrow="DOCUMENT INTELLIGENCE"
        title="智能文档核验台"
        description="原文、抽取字段与人工确认始终可对照"
        action={
          <Tag color={progress === 100 ? 'green' : 'processing'}>
            {progress === 100 ? '核验完成' : `${VERIFICATION_FIELDS.length - reviewedCount} 项待处理`}
          </Tag>
        }
      />
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <div className="hidden lg:block">
        <ResizablePanelGroup
          orientation="horizontal"
          className="h-[560px] w-full p-3"
        >
          <ResizablePanel defaultSize="42%" minSize="30%">
            {previewPane}
          </ResizablePanel>
          <ResizableHandle withHandle className="mx-2 bg-zinc-200" />
          <ResizablePanel defaultSize="31%" minSize="24%">
            {fieldPane}
          </ResizablePanel>
          <ResizableHandle withHandle className="mx-2 bg-zinc-200" />
          <ResizablePanel defaultSize="27%" minSize="22%">
            {reviewPane}
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <div className="grid min-w-0 gap-3 p-3 md:grid-cols-2 lg:hidden">
        <div>{previewPane}</div>
        <div>{fieldPane}</div>
        <div className="md:col-span-2">{reviewPane}</div>
      </div>
    </div>
  )
}

type AgentPhase = 'running' | 'paused' | 'review' | 'approved'

type AgentRun = {
  key: string
  title: string
  owner: string
  artifact: string
  risk: string
}

const AGENT_RUNS: AgentRun[] = [
  {
    key: 'weekly-report',
    title: '经营周报编排 v4',
    owner: '增长运营组',
    artifact: '《第 30 周经营周报》草稿',
    risk: '对内文档，不自动发布',
  },
  {
    key: 'supplier-mail',
    title: '供应商异常处置 v7',
    owner: '采购履约组',
    artifact: '供应商延期沟通邮件',
    risk: '对外发送，必须人工批准',
  },
  {
    key: 'refund-audit',
    title: '退款预审工作流 v2',
    owner: '客户体验组',
    artifact: '32 笔退款风险分层清单',
    risk: '涉及资金，仅生成建议',
  },
]

export function AgentRunControlCenter() {
  const [activeRunKey, setActiveRunKey] = useState(AGENT_RUNS[0].key)
  const [phases, setPhases] = useState<Record<string, AgentPhase>>({
    'weekly-report': 'running',
    'supplier-mail': 'review',
    'refund-audit': 'paused',
  })
  const [toolMode, setToolMode] = useState('企业知识库')
  const [optionalReview, setOptionalReview] = useState(true)
  const [announcement, setAnnouncement] = useState(
    '智能体工作流编排与调试台已载入',
  )

  const activeRun =
    AGENT_RUNS.find((run) => run.key === activeRunKey) ?? AGENT_RUNS[0]
  const phase = phases[activeRun.key] ?? 'running'

  const updatePhase = (next: AgentPhase, message: string) => {
    setPhases((current) => ({ ...current, [activeRun.key]: next }))
    setAnnouncement(message)
  }

  const statusLabel: Record<AgentPhase, string> = {
    running: '执行中',
    paused: '已暂停',
    review: '等待批准',
    approved: '已批准',
  }

  const statusColor: Record<
    AgentPhase,
    'processing' | 'default' | 'gold' | 'green'
  > = {
    running: 'processing',
    paused: 'default',
    review: 'gold',
    approved: 'green',
  }

  const observableSteps = useMemo<ThoughtChainItemType[]>(() => {
    const running = phase === 'running'
    const paused = phase === 'paused'
    const reviewReady = phase === 'review' || phase === 'approved'
    return [
      {
        key: 'input',
        title: '触发器：校验模拟输入',
        description: '确认测试数据范围、角色权限与输出格式',
        status: 'success',
      },
      {
        key: 'retrieve',
        title: `工具节点：${toolMode}`,
        description: '记录工具参数摘要、耗时与返回状态',
        status: running
          ? 'loading'
          : paused
            ? 'abort'
            : 'success',
      },
      {
        key: 'quality',
        title: `可选节点：质量检查${optionalReview ? '' : '（已跳过）'}`,
        description: optionalReview
          ? '检查引用完整性与敏感内容'
          : '本轮模拟不运行该节点',
        status: optionalReview
          ? reviewReady
            ? 'success'
            : undefined
          : 'abort',
      },
      {
        key: 'artifact',
        title: '生成可审阅产物',
        description: '产物保留来源，不执行发布、付款或删除动作',
        status: reviewReady ? 'success' : undefined,
      },
      {
        key: 'approval',
        title: '人工批准门',
        description:
          phase === 'approved'
            ? '批准人：林晓 · 已记录操作审计'
            : '等待具备权限的业务负责人判断',
        status:
          phase === 'approved'
            ? 'success'
            : phase === 'review'
              ? 'loading'
              : undefined,
      },
    ]
  }, [optionalReview, phase, toolMode])

  const queuePane = (
    <section className={`${surfaceClass} h-full overflow-y-auto`}>
      <PaneTitle trailing={<Tag>{AGENT_RUNS.length} 个版本</Tag>}>
        工作流与节点
      </PaneTitle>
      <div className="space-y-2">
        {AGENT_RUNS.map((run) => {
          const selected = run.key === activeRun.key
          const itemPhase = phases[run.key] ?? 'running'
          return (
            <button
              type="button"
              key={run.key}
              aria-pressed={selected}
              onClick={() => {
                setActiveRunKey(run.key)
                setAnnouncement(`已切换到工作流“${run.title}”`)
              }}
              className={`min-h-11 w-full rounded-lg border p-3 text-left transition ${
                selected
                  ? 'border-indigo-300 bg-indigo-50'
                  : 'border-zinc-200 hover:border-zinc-300'
              }`}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-900">
                  {run.title}
                </span>
                <Tag color={statusColor[itemPhase]}>
                  {statusLabel[itemPhase]}
                </Tag>
              </span>
              <span className="mt-1 block text-xs text-zinc-500">
                {run.owner}
              </span>
            </button>
          )
        })}
      </div>
      <div className="mt-4 border-t border-zinc-100 pt-3">
        <p className="mb-2 text-xs font-semibold text-zinc-700">节点配置</p>
        <Select
          aria-label="选择模拟运行的数据工具"
          className="min-h-11 w-full"
          value={toolMode}
          onChange={(value) => {
            setToolMode(value)
            setAnnouncement(`工具节点已切换为“${value}”`)
          }}
          options={[
            { value: '企业知识库', label: '企业知识库' },
            { value: '订单查询 API', label: '订单查询 API' },
            { value: '数据仓库只读查询', label: '数据仓库只读查询' },
          ]}
        />
        <button
          type="button"
          aria-pressed={optionalReview}
          onClick={() => {
            setOptionalReview((current) => !current)
            setAnnouncement(
              `可选质量检查节点已${optionalReview ? '停用' : '启用'}`,
            )
          }}
          className="mt-2 min-h-11 w-full rounded-lg border border-zinc-200 px-3 text-left text-xs text-zinc-700"
        >
          可选节点：质量检查 · {optionalReview ? '已启用' : '已停用'}
        </button>
      </div>
    </section>
  )

  const tracePane = (
    <section className={`${surfaceClass} h-full overflow-y-auto`}>
      <PaneTitle
        trailing={<Tag color={statusColor[phase]}>{statusLabel[phase]}</Tag>}
      >
        可观察执行轨迹
      </PaneTitle>
      <Alert
        type="info"
        showIcon
        title="这里展示可审计事件，不展示模型隐藏推理"
        description="可见内容仅包括输入校验、工具调用、产物和审批状态。"
      />
      <ThoughtChain
        className="mt-4"
        items={observableSteps}
        line="solid"
        defaultExpandedKeys={['retrieve']}
      />
      <div className="mt-4 flex flex-wrap gap-2 border-t border-zinc-100 pt-3">
        {phase === 'running' && (
          <>
            <Button
              className={touchButtonClass}
              icon={<CirclePause size={15} />}
              onClick={() =>
                updatePhase('paused', `工作流“${activeRun.title}”模拟运行已暂停`)
              }
            >
              暂停模拟
            </Button>
            <Button
              type="primary"
              className={touchButtonClass}
              onClick={() =>
                updatePhase(
                  'review',
                  `工作流“${activeRun.title}”模拟运行已进入人工批准门`,
                )
              }
            >
              运行至审批
            </Button>
          </>
        )}
        {phase === 'paused' && (
          <Button
            type="primary"
            className={touchButtonClass}
            icon={<CirclePlay size={15} />}
            onClick={() =>
              updatePhase(
                'running',
                `工作流“${activeRun.title}”已从检查点继续`,
              )
            }
          >
            从检查点继续
          </Button>
        )}
        {(phase === 'review' || phase === 'approved') && (
          <Button
            className={touchButtonClass}
            icon={<RotateCcw size={14} />}
            onClick={() =>
              updatePhase(
                'running',
                `工作流“${activeRun.title}”已从产物检查点重试`,
              )
            }
          >
            从检查点重试
          </Button>
        )}
      </div>
    </section>
  )

  const artifactPane = (
    <aside className={`${surfaceClass} h-full overflow-y-auto`}>
      <PaneTitle trailing={<FileText size={16} className="text-zinc-400" />}>
        产物与批准
      </PaneTitle>
      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
        <p className="text-xs font-semibold text-zinc-900">
          {activeRun.artifact}
        </p>
        <p className="mt-2 text-xs leading-5 text-zinc-600">
          已生成结构化草稿，并附带数据范围、引用来源与未完成项。正式动作尚未执行。
        </p>
        <Button
          type="link"
          className="mt-1 min-h-11 px-0"
          icon={<SquareArrowOutUpRight size={14} />}
        >
          预览产物
        </Button>
      </div>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-950">
        <strong>风险边界：</strong>
        {activeRun.risk}
      </p>
      {phase === 'review' && (
        <div className="mt-4">
          <label
            htmlFor={`approval-note-${activeRun.key}`}
            className="text-xs font-medium text-zinc-700"
          >
            批准备注
          </label>
          <Input.TextArea
            id={`approval-note-${activeRun.key}`}
            className="mt-1"
            autoSize={{ minRows: 2, maxRows: 4 }}
            defaultValue="已核对数据范围与引用，可进入下一步。"
          />
          <Button
            block
            type="primary"
            className="mt-3 min-h-11"
            icon={<UserCheck size={15} />}
            onClick={() =>
              updatePhase(
                'approved',
                `工作流“${activeRun.title}”的风险动作已由人工批准`,
              )
            }
          >
            人工批准
          </Button>
        </div>
      )}
      {phase === 'approved' && (
        <Alert
          className="mt-4"
          type="success"
          showIcon
          title="已人工批准"
          description="批准记录已写入审计日志；演示不会执行真实外部动作。"
        />
      )}
      {phase !== 'review' && phase !== 'approved' && (
        <p className={`mt-4 ${mutedClass}`}>
          产物完成后会停在批准门；当前角色不能绕过人工判断。
        </p>
      )}
    </aside>
  )

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/80">
      <WorkspaceHeader
        icon={<Bot size={18} />}
        eyebrow="AGENT OPERATIONS"
        title="智能体工作流编排与调试"
        description="配置节点、模拟运行、检查产物并从检查点重试"
        action={
          <Tooltip title="工具参数与产物均保留审计摘要">
            <Tag icon={<ShieldCheck size={12} />} color="blue">
              可审计
            </Tag>
          </Tooltip>
        }
      />
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <div className="hidden lg:block">
        <ResizablePanelGroup
          orientation="horizontal"
          className="h-[550px] w-full p-3"
        >
          <ResizablePanel defaultSize="24%" minSize="19%">
            {queuePane}
          </ResizablePanel>
          <ResizableHandle withHandle className="mx-2 bg-zinc-200" />
          <ResizablePanel defaultSize="45%" minSize="34%">
            {tracePane}
          </ResizablePanel>
          <ResizableHandle withHandle className="mx-2 bg-zinc-200" />
          <ResizablePanel defaultSize="31%" minSize="24%">
            {artifactPane}
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <div className="grid min-w-0 gap-3 p-3 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)] lg:hidden">
        <div>{queuePane}</div>
        <div>{tracePane}</div>
        <div className="md:col-span-2">{artifactPane}</div>
      </div>
    </div>
  )
}

type ModelKey = 'atlas' | 'nova'
type ScoreMap = Record<ModelKey, number>

const SCORE_OPTIONS = [1, 2, 3, 4, 5]

export function ModelEvaluationWorkbench() {
  const [prompt, setPrompt] = useState(
    '请根据客户反馈生成一段不超过 100 字的改进建议，先说明证据，再提出行动。',
  )
  const [customerType, setCustomerType] = useState('企业管理员')
  const [tone, setTone] = useState('专业克制')
  const [runVersion, setRunVersion] = useState(3)
  const [baseline, setBaseline] = useState<ModelKey | null>('atlas')
  const [qualityScores, setQualityScores] = useState<ScoreMap>({
    atlas: 4,
    nova: 3,
  })
  const [factScores, setFactScores] = useState<ScoreMap>({
    atlas: 5,
    nova: 4,
  })
  const [announcement, setAnnouncement] = useState('第 3 轮评测结果已载入')

  const outputs: Record<ModelKey, string> = {
    atlas: `${customerType}反馈显示，权限配置入口较深、首次设置耗时。建议保持${tone}的说明方式，将常用权限模板前置，并在保存前展示影响范围。`,
    nova: `针对${customerType}，建议优化权限体验：增加引导、提供模板、简化步骤。整体表达采用${tone}语气，后续可结合更多样本验证效果。`,
  }

  const runEvaluation = () => {
    const next = runVersion + 1
    setRunVersion(next)
    setBaseline(null)
    setAnnouncement(`第 ${next} 轮双模型评测完成，原基线选择已清除`)
  }

  const setScore = (
    category: 'quality' | 'fact',
    model: ModelKey,
    score: number,
  ) => {
    if (category === 'quality') {
      setQualityScores((current) => ({ ...current, [model]: score }))
    } else {
      setFactScores((current) => ({ ...current, [model]: score }))
    }
    setAnnouncement(
      `${model === 'atlas' ? 'Atlas 2.1' : 'Nova Pro'} 的${
        category === 'quality' ? '质量' : '事实性'
      }评分已更新为 ${score} 分`,
    )
  }

  const promptPane = (
    <section className={`${surfaceClass} h-full overflow-y-auto`}>
      <PaneTitle trailing={<Tag>提示词 v7</Tag>}>提示词与变量</PaneTitle>
      <label
        htmlFor="evaluation-prompt"
        className="text-xs font-medium text-zinc-700"
      >
        测试提示词
      </label>
      <Input.TextArea
        id="evaluation-prompt"
        className="mt-1"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        autoSize={{ minRows: 5, maxRows: 8 }}
      />
      <div className="mt-4 grid gap-3">
        <label className="text-xs font-medium text-zinc-700">
          客户角色
          <Input
            className="mt-1 min-h-11"
            value={customerType}
            onChange={(event) => setCustomerType(event.target.value)}
          />
        </label>
        <label className="text-xs font-medium text-zinc-700">
          表达语气
          <Select
            className="mt-1 min-h-11 w-full"
            value={tone}
            onChange={setTone}
            options={[
              { value: '专业克制', label: '专业克制' },
              { value: '友好直接', label: '友好直接' },
              { value: '简洁审慎', label: '简洁审慎' },
            ]}
          />
        </label>
      </div>
      <Button
        block
        type="primary"
        className="mt-4 min-h-11"
        icon={<Sparkles size={15} />}
        disabled={!prompt.trim() || !customerType.trim()}
        onClick={runEvaluation}
      >
        同步运行两个模型
      </Button>
      <p className={`mt-3 ${mutedClass}`}>
        相同提示词、变量和采样参数；运行后原基线会被清除。
      </p>
    </section>
  )

  const outputCard = (model: ModelKey) => {
    const isAtlas = model === 'atlas'
    const modelName = isAtlas ? 'Atlas 2.1' : 'Nova Pro'
    return (
      <article
        key={model}
        className="flex min-w-0 flex-col rounded-xl border border-zinc-200 bg-white p-3"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
            <span
              className={`size-2 rounded-full ${
                isAtlas ? 'bg-indigo-500' : 'bg-emerald-500'
              }`}
              aria-hidden="true"
            />
            {modelName}
          </span>
          {baseline === model && <Tag color="green">当前基线</Tag>}
        </div>
        <p className="mt-1 text-[11px] text-zinc-400">
          model-{isAtlas ? 'a21-0718' : 'np-0709'} · 温度 0.2
        </p>
        <p className="mt-4 flex-1 rounded-lg bg-zinc-50 p-3 text-sm leading-6 text-zinc-700">
          {outputs[model]}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-zinc-500">
          <span>{isAtlas ? '1.2 秒 · ¥0.018' : '0.8 秒 · ¥0.012'}</span>
          <span>{outputs[model].length} 字</span>
        </div>
      </article>
    )
  }

  const outputsPane = (
    <section className={`${surfaceClass} h-full overflow-y-auto`}>
      <PaneTitle trailing={<Tag color="blue">第 {runVersion} 轮</Tag>}>
        双模型输出
      </PaneTitle>
      <div className="grid min-w-0 gap-3 md:grid-cols-2 lg:h-[calc(100%-2.75rem)]">
        {outputCard('atlas')}
        {outputCard('nova')}
      </div>
    </section>
  )

  const scoreControl = (
    label: string,
    category: 'quality' | 'fact',
    model: ModelKey,
    value: number,
  ) => (
    <div>
      <p className="mb-1 text-xs text-zinc-600">{label}</p>
      <div
        className="grid grid-cols-5 gap-1"
        role="group"
        aria-label={`${model === 'atlas' ? 'Atlas 2.1' : 'Nova Pro'} ${label}评分`}
      >
        {SCORE_OPTIONS.map((score) => (
          <button
            key={score}
            type="button"
            aria-pressed={score === value}
            onClick={() => setScore(category, model, score)}
            className={`min-h-11 min-w-11 rounded-md border text-xs font-medium transition ${
              score === value
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                : 'border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300'
            }`}
          >
            {score}
          </button>
        ))}
      </div>
    </div>
  )

  const scoringPane = (
    <aside className={`${surfaceClass} h-full overflow-y-auto`}>
      <PaneTitle trailing={<FlaskConical size={16} className="text-zinc-400" />}>
        评分与基线
      </PaneTitle>
      {(['atlas', 'nova'] as const).map((model) => (
        <div
          key={model}
          className="mb-3 rounded-lg border border-zinc-200 p-3 last:mb-0"
        >
          <p className="mb-3 text-xs font-semibold text-zinc-900">
            {model === 'atlas' ? 'Atlas 2.1' : 'Nova Pro'}
          </p>
          <div className="space-y-3">
            {scoreControl(
              '内容质量',
              'quality',
              model,
              qualityScores[model],
            )}
            {scoreControl(
              '事实性',
              'fact',
              model,
              factScores[model],
            )}
          </div>
          <Button
            block
            className="mt-3 min-h-11"
            type={baseline === model ? 'primary' : 'default'}
            icon={baseline === model ? <Check size={14} /> : undefined}
            onClick={() => {
              setBaseline(model)
              setAnnouncement(
                `${model === 'atlas' ? 'Atlas 2.1' : 'Nova Pro'} 已设为第 ${runVersion} 轮人工基线`,
              )
            }}
          >
            {baseline === model ? '已选为基线' : '设为人工基线'}
          </Button>
        </div>
      ))}
      <p className={`mt-3 ${mutedClass}`}>
        基线选择只作用于当前评测轮次；正式决策还需查看多样本汇总。
      </p>
    </aside>
  )

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/80">
      <WorkspaceHeader
        icon={<FlaskConical size={18} />}
        eyebrow="MODEL EVALUATION"
        title="模型评测对比台"
        description="相同输入并排比较，用量表选择可追溯基线"
        action={
          <Tag color={baseline ? 'green' : 'gold'}>
            {baseline ? '已选基线' : '等待选择'}
          </Tag>
        }
      />
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <div className="hidden lg:block">
        <ResizablePanelGroup
          orientation="horizontal"
          className="h-[590px] w-full p-3"
        >
          <ResizablePanel defaultSize="26%" minSize="22%">
            {promptPane}
          </ResizablePanel>
          <ResizableHandle withHandle className="mx-2 bg-zinc-200" />
          <ResizablePanel defaultSize="49%" minSize="38%">
            {outputsPane}
          </ResizablePanel>
          <ResizableHandle withHandle className="mx-2 bg-zinc-200" />
          <ResizablePanel defaultSize="25%" minSize="22%">
            {scoringPane}
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <div className="grid min-w-0 gap-3 p-3 md:grid-cols-2 lg:hidden">
        <div className="md:col-span-2">{promptPane}</div>
        <div className="md:col-span-2">{outputsPane}</div>
        <div className="md:col-span-2">{scoringPane}</div>
      </div>
    </div>
  )
}
