import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  Alert,
  Button,
  Drawer,
  Empty,
  Modal,
  Skeleton,
  Tag,
} from 'antd'
import {
  AlertTriangle,
  ArrowDownRight,
  Bot,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Database,
  FileSearch,
  Info,
  RotateCcw,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as ChartTooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useLabMode } from '@/business-lab/core/lab-mode'
import {
  EAST_DATA_GOVERNANCE_ACCOUNTS,
  EAST_MODULES,
  LARGE_REGIONS,
  METRIC_DEFINITIONS,
  NRR_TREND,
  SEGMENTS,
} from './data'
import type {
  AiReviewPhase,
  DataMode,
  DimensionBreakdown,
  FollowUpResult,
  RiskAccount,
} from './types'
import './saas-analytics.css'

type DimensionLevel = 'segment' | 'region' | 'module'
type MetricDefinitionKey = keyof typeof METRIC_DEFINITIONS

interface AnalysisPath {
  segment?: string
  region?: string
  module?: string
}

export interface SaasAnalyticsScenarioProps {
  initialDataMode?: DataMode
}

const DATA_MODES: Array<{ value: DataMode; label: string }> = [
  { value: 'normal', label: '正常' },
  { value: 'loading', label: '加载' },
  { value: 'partial', label: '部分数据' },
  { value: 'error', label: '区块错误' },
  { value: 'empty', label: '空结果' },
]

const GROUP_TREND_DELTA_RATIOS = [0.13, 0.2, 0.3, 0.44, 0.7, 1]

const ACTION_OWNERS = ['周言', '陈璐', '顾知远', '华东客户成功主管']

export function SaasAnalyticsScenario({
  initialDataMode = 'normal',
}: SaasAnalyticsScenarioProps) {
  const { isLearning } = useLabMode()
  const [dataMode, setDataMode] = useState<DataMode>(initialDataMode)
  const [path, setPath] = useState<AnalysisPath>({})
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [metricDefinition, setMetricDefinition] =
    useState<MetricDefinitionKey | null>(null)
  const [accountDetail, setAccountDetail] = useState<RiskAccount | null>(null)
  const [aiPhase, setAiPhase] = useState<AiReviewPhase>('idle')
  const [actionOwner, setActionOwner] = useState('')
  const [actionDate, setActionDate] = useState('')
  const [actionType, setActionType] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [followUpResult, setFollowUpResult] =
    useState<FollowUpResult | null>(null)
  const [announcement, setAnnouncement] = useState(
    '当前显示整体经营范围，共 792 家付费账户。',
  )
  const aiTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const selectedSegment = SEGMENTS.find((item) => item.key === path.segment)
  const selectedRegion = LARGE_REGIONS.find((item) => item.key === path.region)
  const selectedModule = EAST_MODULES.find((item) => item.key === path.module)
  const selectedFocus = selectedModule ?? selectedRegion ?? selectedSegment
  const pathComplete = Boolean(
    path.segment === 'enterprise' &&
      path.region === 'east' &&
      path.module === 'data-governance',
  )
  const visibleAccounts =
    pathComplete && dataMode !== 'empty'
      ? EAST_DATA_GOVERNANCE_ACCOUNTS
      : []
  const selectedAccounts = visibleAccounts.filter((account) =>
    selectedIds.includes(account.id),
  )
  const pathLabel = [
    '整体',
    selectedSegment?.name,
    selectedRegion?.name,
    selectedModule?.name,
  ]
    .filter(Boolean)
    .join(' / ')

  const chartData = useMemo(() => {
    const finalDelta =
      selectedFocus === undefined ? 0 : 92.4 - selectedFocus.nrr

    return NRR_TREND.map((point, index) => ({
      ...point,
      selected:
        selectedFocus === undefined
          ? undefined
          : Number(
              (
                point.current -
                finalDelta * GROUP_TREND_DELTA_RATIOS[index]
              ).toFixed(1),
            ),
    }))
  }, [selectedFocus])

  useEffect(
    () => () => {
      if (aiTimerRef.current) clearTimeout(aiTimerRef.current)
    },
    [],
  )

  const resetGeneratedAction = () => {
    if (aiTimerRef.current) clearTimeout(aiTimerRef.current)
    aiTimerRef.current = null
    setAiPhase('idle')
    setActionOwner('')
    setActionDate('')
    setActionType('')
    setFollowUpResult(null)
    setConfirmOpen(false)
  }

  const clearActionContext = () => {
    resetGeneratedAction()
    setSelectedIds([])
  }

  const updatePath = (level: DimensionLevel, key: string) => {
    clearActionContext()

    if (level === 'segment') {
      const item = SEGMENTS.find((candidate) => candidate.key === key)
      setPath({ segment: key })
      setAnnouncement(
        `已筛选至${item?.name ?? '所选客户规模'}，区域、产品模块、账户选择和 AI 结论已重置。`,
      )
      return
    }

    if (level === 'region') {
      const item = LARGE_REGIONS.find((candidate) => candidate.key === key)
      setPath((current) => ({ segment: current.segment, region: key }))
      setAnnouncement(
        `已筛选至${item?.name ?? '所选区域'}，产品模块、账户选择和 AI 结论已重置。`,
      )
      return
    }

    const item = EAST_MODULES.find((candidate) => candidate.key === key)
    setPath((current) => ({ ...current, module: key }))
    const accountCount = key === 'data-governance' ? 6 : 0
    setAnnouncement(
      `已筛选至${item?.name ?? '所选产品模块'}，共 ${accountCount} 家账户；账户选择和 AI 结论已重置。`,
    )
  }

  const rollbackPath = (level: 'overall' | DimensionLevel) => {
    clearActionContext()
    if (level === 'overall') {
      setPath({})
      setAnnouncement('已返回整体经营范围，下游筛选与行动上下文已清理。')
    } else if (level === 'segment') {
      setPath((current) => ({ segment: current.segment }))
      setAnnouncement('已返回客户规模层级，区域和产品模块上下文已清理。')
    } else if (level === 'region') {
      setPath((current) => ({
        segment: current.segment,
        region: current.region,
      }))
      setAnnouncement('已返回区域层级，产品模块上下文已清理。')
    }
  }

  const startAiReview = () => {
    if (!pathComplete || selectedAccounts.length === 0) return
    setAiPhase('loading')
    setFollowUpResult(null)
    aiTimerRef.current = setTimeout(() => {
      setAiPhase('ready')
      aiTimerRef.current = null
    }, 700)
  }

  const toggleAccount = (accountId: string) => {
    resetGeneratedAction()
    setSelectedIds((current) =>
      current.includes(accountId)
        ? current.filter((id) => id !== accountId)
        : [...current, accountId],
    )
  }

  const submitForReview = () => {
    const excluded =
      dataMode === 'partial'
        ? selectedAccounts
            .filter((account) => account.contact === '待补充')
            .map((account) => ({
              account,
              reason: '关键联系人资料缺失，需补齐后再创建行动。',
            }))
        : []
    const excludedIds = new Set(excluded.map((item) => item.account.id))
    setFollowUpResult({
      created: selectedAccounts.filter(
        (account) => !excludedIds.has(account.id),
      ),
      excluded,
    })
    setConfirmOpen(false)
  }

  const metric = metricDefinition
    ? METRIC_DEFINITIONS[metricDefinition]
    : null

  return (
    <section
      className="saas-workbench"
      aria-labelledby="saas-workbench-heading"
    >
      <div className="saas-workbench__inner">
        <div className="saas-context-bar">
          <div className="saas-context-bar__title">
            <p className="saas-eyebrow">2026年第二季度 · 虚构演示数据</p>
            <h2 id="saas-workbench-heading">续费异常诊断</h2>
            <p>
              对比 2026年第一季度 · 数据截至 7月28日 18:00（北京时间）
            </p>
          </div>
          <div className="saas-context-bar__actions">
            <Button
              icon={<CircleHelp size={16} aria-hidden="true" />}
              onClick={() => setMetricDefinition('nrr')}
            >
              查看 NRR 口径
            </Button>
            <Button
              icon={<RotateCcw size={16} aria-hidden="true" />}
              onClick={() => rollbackPath('overall')}
              disabled={!path.segment}
            >
              重置诊断
            </Button>
          </div>
        </div>

        {isLearning && (
          <aside className="saas-learning-state" aria-label="页面状态演练">
            <div>
              <strong>状态演练</strong>
              <span>观察局部失败、部分覆盖和空结果如何保留可信上下文。</span>
            </div>
            <div className="saas-learning-state__options">
              {DATA_MODES.map((mode) => (
                <button
                  type="button"
                  key={mode.value}
                  aria-pressed={dataMode === mode.value}
                  onClick={() => setDataMode(mode.value)}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </aside>
        )}

        <nav className="saas-path" aria-label="当前诊断路径">
          <span className="saas-path__label">当前路径</span>
          <button
            type="button"
            onClick={() => rollbackPath('overall')}
            aria-current={!path.segment ? 'page' : undefined}
          >
            整体
          </button>
          {selectedSegment && (
            <>
              <ChevronRight size={14} aria-hidden="true" />
              <button
                type="button"
                onClick={() => rollbackPath('segment')}
                aria-current={!path.region ? 'page' : undefined}
              >
                {selectedSegment.name}
              </button>
            </>
          )}
          {selectedRegion && (
            <>
              <ChevronRight size={14} aria-hidden="true" />
              <button
                type="button"
                onClick={() => rollbackPath('region')}
                aria-current={!path.module ? 'page' : undefined}
              >
                {selectedRegion.name}
              </button>
            </>
          )}
          {selectedModule && (
            <>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{selectedModule.name}</span>
            </>
          )}
        </nav>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>

        {dataMode === 'partial' && (
          <Alert
            showIcon
            type="warning"
            title="产品模块映射覆盖率为 94.2%"
            description="¥46 万 ARR 暂归入“未归属”；账户岚序消费科技缺少关键联系人。页面保留这些缺口，提交行动时不会静默忽略。"
          />
        )}

        <section className="saas-metrics" aria-labelledby="metric-heading">
          <div className="saas-section-heading saas-section-heading--full">
            <div>
              <p className="saas-step">01 · 发现信号</p>
              <h3 id="metric-heading">先确认异常与口径</h3>
            </div>
            <span>每张卡只保留一个主指标、比较值和分母</span>
          </div>

          {dataMode === 'loading' ? (
            Array.from({ length: 3 }, (_, index) => (
              <div className="saas-metric-card" key={index}>
                <Skeleton active paragraph={{ rows: 2 }} />
              </div>
            ))
          ) : (
            <>
              <MetricCard
                active
                icon={<Target size={18} aria-hidden="true" />}
                label="净收入留存率 NRR"
                value="92.4%"
                comparison="较上季度 -4.4 个百分点"
                denominator="期初 ARR ¥8,000 万"
                onDefinition={() => setMetricDefinition('nrr')}
              />
              <MetricCard
                icon={<CalendarClock size={18} aria-hidden="true" />}
                label="到期 ARR 续费率"
                value="83.6%"
                comparison="较上季度 -5.1 个百分点"
                denominator="到期 ARR ¥2,180 万"
                onDefinition={() => setMetricDefinition('renewal')}
              />
              <MetricCard
                icon={<ArrowDownRight size={18} aria-hidden="true" />}
                label="流失 ARR"
                value="¥488 万"
                comparison="较上季度增加 ¥126 万"
                denominator="占期初 ARR 6.1%"
                onDefinition={() => setMetricDefinition('churn')}
              />
            </>
          )}
        </section>

        <div className="saas-diagnostic-grid">
          <section
            className="saas-panel saas-trend-panel"
            aria-labelledby="trend-heading"
          >
            <div className="saas-section-heading">
              <div>
                <p className="saas-step">02 · 保留基线</p>
                <h3 id="trend-heading">整体与当前群组趋势</h3>
              </div>
              <Tag color={selectedFocus ? 'red' : 'default'}>
                {selectedFocus
                  ? `当前群组 ${selectedFocus.nrr}%`
                  : '整体 92.4%'}
              </Tag>
            </div>

            {dataMode === 'error' ? (
              <div className="saas-local-state">
                <Alert
                  type="error"
                  showIcon
                  title="趋势区块暂时不可用"
                  description="指标卡与下钻数据仍可信。可单独重试趋势查询，不需要刷新整页。"
                  action={
                    <Button size="small" onClick={() => setDataMode('normal')}>
                      重试趋势
                    </Button>
                  }
                />
              </div>
            ) : dataMode === 'loading' ? (
              <div className="saas-chart-skeleton">
                <Skeleton active paragraph={{ rows: 7 }} title={false} />
              </div>
            ) : (
              <>
                <p className="saas-chart-summary">
                  整体 NRR 从 2025年第一季度的 99.1% 降至
                  2026年第二季度的 92.4%。选择完整路径后，数据治理群组为
                  76.8%，但整体基线始终保留，二者差异不代表单一原因。
                </p>
                <div
                  className="saas-chart-frame"
                  role="img"
                  aria-label={`NRR 趋势图。当前诊断路径为${pathLabel}。整体最新值 92.4%，${selectedFocus ? `当前群组最新值 ${selectedFocus.nrr}%。` : '尚未选择群组。'}`}
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={chartData}
                      margin={{ top: 12, right: 12, left: -12, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#e4e4e7"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="month"
                        tick={{ fill: '#71717a', fontSize: 11 }}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        domain={[70, 102]}
                        tickFormatter={(value) => `${value}%`}
                        tick={{ fill: '#71717a', fontSize: 11 }}
                        tickLine={false}
                        axisLine={false}
                      />
                      <ChartTooltip
                        formatter={(value) => [`${Number(value).toFixed(1)}%`]}
                        labelFormatter={(label) => `${label}`}
                      />
                      <Legend
                        wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="target"
                        name="经营目标"
                        stroke="#a1a1aa"
                        strokeDasharray="5 5"
                        dot={false}
                        strokeWidth={1.5}
                      />
                      <Line
                        type="monotone"
                        dataKey="current"
                        name="整体 NRR"
                        stroke="#71717a"
                        dot={{ r: 3 }}
                        activeDot={{ r: 5 }}
                        strokeWidth={2}
                      />
                      {path.segment && (
                        <Line
                          type="monotone"
                          dataKey="selected"
                          name="当前群组"
                          stroke="#2563eb"
                          dot={{ r: 3 }}
                          activeDot={{ r: 5 }}
                          strokeWidth={2.5}
                        />
                      )}
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <details className="saas-chart-table">
                  <summary>查看图表数据表</summary>
                  <div className="saas-table-scroll">
                    <table>
                      <thead>
                        <tr>
                          <th>周期</th>
                          <th>整体 NRR</th>
                          <th>当前群组</th>
                          <th>经营目标</th>
                        </tr>
                      </thead>
                      <tbody>
                        {chartData.map((point) => (
                          <tr key={point.month}>
                            <td>{point.month}</td>
                            <td>{point.current.toFixed(1)}%</td>
                            <td>
                              {point.selected === undefined
                                ? '未选择'
                                : `${point.selected.toFixed(1)}%`}
                            </td>
                            <td>{point.target.toFixed(1)}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              </>
            )}
          </section>

          <section
            className="saas-panel saas-drivers-panel"
            aria-labelledby="drivers-heading"
          >
            <div className="saas-section-heading">
              <div>
                <p className="saas-step">03 · 逐层下钻</p>
                <h3 id="drivers-heading">负向驱动排行</h3>
              </div>
              <span>选择上游会清理下游</span>
            </div>

            {dataMode === 'loading' ? (
              <Skeleton active paragraph={{ rows: 9 }} />
            ) : dataMode === 'empty' ? (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="当前筛选没有匹配群组，不代表经营值为 0"
              >
                <Button onClick={() => rollbackPath('overall')}>
                  移除筛选
                </Button>
              </Empty>
            ) : (
              <div className="saas-driver-stack">
                <DriverGroup
                  label="客户规模"
                  items={SEGMENTS}
                  selectedKey={path.segment}
                  onSelect={(key) => updatePath('segment', key)}
                />
                {path.segment && (
                  <DriverGroup
                    label="区域"
                    items={LARGE_REGIONS}
                    selectedKey={path.region}
                    onSelect={(key) => updatePath('region', key)}
                  />
                )}
                {path.region && (
                  <DriverGroup
                    label="产品模块"
                    items={EAST_MODULES}
                    selectedKey={path.module}
                    onSelect={(key) => updatePath('module', key)}
                  />
                )}
              </div>
            )}
          </section>
        </div>

        <section
          className="saas-panel saas-accounts-panel"
          aria-labelledby="accounts-heading"
        >
          <div className="saas-section-heading">
            <div>
              <p className="saas-step">04 · 定位账户</p>
              <h3 id="accounts-heading">风险账户与可核对证据</h3>
            </div>
            <div className="saas-account-summary">
              <Users size={16} aria-hidden="true" />
              <span>{visibleAccounts.length} 家账户</span>
              {visibleAccounts.length > 0 && (
                <Button
                  size="small"
                  onClick={() => {
                    resetGeneratedAction()
                    setSelectedIds(
                      selectedIds.length === visibleAccounts.length
                        ? []
                        : visibleAccounts.map((account) => account.id),
                    )
                  }}
                >
                  {selectedIds.length === visibleAccounts.length
                    ? '取消全选'
                    : '人工选择全部'}
                </Button>
              )}
            </div>
          </div>

          {!pathComplete || dataMode === 'empty' ? (
            <div className="saas-empty-step">
              <FileSearch size={28} aria-hidden="true" />
              <strong>完成“大型客户 / 华东 / 数据治理”路径后查看账户</strong>
              <span>
                账户不会被 AI 自动选择；请先沿驱动排行完成交叉筛选。
              </span>
            </div>
          ) : dataMode === 'loading' ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : (
            <>
              <div className="saas-desktop-table saas-table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th className="saas-selection-cell">
                        <span className="sr-only">选择</span>
                      </th>
                      <th>账户</th>
                      <th>ARR</th>
                      <th>模块采用</th>
                      <th>续费日期</th>
                      <th>风险信号</th>
                      <th>负责人</th>
                      <th>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleAccounts.map((account) => (
                      <tr key={account.id}>
                        <td className="saas-selection-cell">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(account.id)}
                            onChange={() => toggleAccount(account.id)}
                            aria-label={`选择${account.company}`}
                          />
                        </td>
                        <td>
                          <strong>{account.company}</strong>
                          <span>{account.industry} · {account.id}</span>
                        </td>
                        <td>¥{account.arr} 万</td>
                        <td>
                          {account.adoption}%
                          <span>使用 {account.usageChange}%</span>
                        </td>
                        <td>{formatDate(account.renewalDate)}</td>
                        <td>
                          <RiskTag risk={account.risk} />
                          <span>{account.reason}</span>
                        </td>
                        <td>{account.owner}</td>
                        <td>
                          <button
                            type="button"
                            className="saas-link-button"
                            onClick={() => setAccountDetail(account)}
                          >
                            查看证据
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="saas-mobile-accounts">
                {visibleAccounts.map((account) => (
                  <article className="saas-account-card" key={account.id}>
                    <div className="saas-account-card__top">
                      <label>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(account.id)}
                          onChange={() => toggleAccount(account.id)}
                          aria-label={`选择${account.company}`}
                        />
                        <span>选择账户</span>
                      </label>
                      <RiskTag risk={account.risk} />
                    </div>
                    <strong>{account.company}</strong>
                    <p>{account.reason}</p>
                    <dl>
                      <div>
                        <dt>ARR</dt>
                        <dd>¥{account.arr} 万</dd>
                      </div>
                      <div>
                        <dt>模块采用</dt>
                        <dd>{account.adoption}%</dd>
                      </div>
                      <div>
                        <dt>续费日期</dt>
                        <dd>{formatDate(account.renewalDate)}</dd>
                      </div>
                    </dl>
                    <Button block onClick={() => setAccountDetail(account)}>
                      查看账户证据
                    </Button>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>

        <section
          className="saas-panel saas-ai-panel"
          aria-labelledby="ai-heading"
        >
          <div className="saas-section-heading">
            <div>
              <p className="saas-step">05 · 证据到行动</p>
              <h3 id="ai-heading">AI 辅助解释与人工确认</h3>
            </div>
            <Tag color="blue">不会自动执行客户动作</Tag>
          </div>

          {aiPhase === 'idle' && (
            <div className="saas-ai-intro">
              <div className="saas-ai-icon" aria-hidden="true">
                <Bot size={22} />
              </div>
              <div>
                <strong>先由人选择账户，再生成当前路径的证据摘要</strong>
                <p>
                  AI 只使用页面中的虚构指标、产品采用与服务记录，不会推断真实流失原因，也不会修改续费预测。
                </p>
              </div>
              <Button
                type="primary"
                icon={<Sparkles size={16} aria-hidden="true" />}
                disabled={!pathComplete || selectedAccounts.length === 0}
                onClick={startAiReview}
              >
                生成证据摘要
              </Button>
            </div>
          )}

          {aiPhase === 'loading' && (
            <div className="saas-ai-loading" aria-live="polite">
              <Sparkles size={20} aria-hidden="true" />
              <div>
                <strong>正在整理 {selectedAccounts.length} 家账户的可见证据…</strong>
                <p>指标：NRR · 周期：2026年第二季度 · 路径：{pathLabel}</p>
              </div>
              <Button
                onClick={() => {
                  if (aiTimerRef.current) clearTimeout(aiTimerRef.current)
                  aiTimerRef.current = null
                  setAiPhase('idle')
                }}
              >
                取消
              </Button>
            </div>
          )}

          {(aiPhase === 'ready' || aiPhase === 'adopted') && (
            <>
              <div className="saas-ai-evidence">
                <EvidenceBlock title="已观察事实" icon={<Database size={17} />}>
                  <ul>
                    <li>
                      当前群组 NRR 为 76.8%，较上季度下降 16.8
                      个百分点；对整体 NRR 的净影响约为 -2.4 个百分点。
                    </li>
                    <li>
                      已选 {selectedAccounts.length} 家账户，合计 ARR ¥
                      {sumArr(selectedAccounts)} 万；关键流程使用均出现下降。
                    </li>
                  </ul>
                </EvidenceBlock>
                <EvidenceBlock title="可能线索" icon={<FileSearch size={17} />}>
                  <ul>
                    <li>
                      使用下降与高优工单在部分账户中同时出现，值得优先核对，但不能据此认定因果关系。
                    </li>
                    <li>
                      续费日期较近的账户可优先安排内部复盘。
                    </li>
                  </ul>
                </EvidenceBlock>
                <EvidenceBlock
                  title="证据与数据缺口"
                  icon={<AlertTriangle size={17} />}
                >
                  <ul>
                    <li>
                      模块映射覆盖率 94.2%，仍有 ¥46 万 ARR 未归属。
                    </li>
                    <li>
                      客户沟通意愿、合同谈判和竞品情况未进入当前数据，不能输出确定性流失原因。
                    </li>
                  </ul>
                </EvidenceBlock>
                <EvidenceBlock title="建议行动" icon={<Target size={17} />}>
                  <ul>
                    <li>
                      创建内部续费风险复盘，核对服务问题闭环、管理员变更和产品采用计划。
                    </li>
                    <li>由客户成功主管审核后再联系客户，不自动发送消息。</li>
                  </ul>
                </EvidenceBlock>
              </div>

              {aiPhase === 'ready' && (
                <div className="saas-ai-adopt">
                  <span>采纳仅会创建内部草稿，不会写入真实 CRM。</span>
                  <Button type="primary" onClick={() => setAiPhase('adopted')}>
                    加入行动草稿
                  </Button>
                </div>
              )}
            </>
          )}

          {aiPhase === 'adopted' && (
            <div className="saas-action-form">
              <div className="saas-action-form__heading">
                <div>
                  <strong>内部续费风险复盘</strong>
                  <p>{selectedAccounts.length} 家账户 · {pathLabel}</p>
                </div>
                <Tag>待人工补齐</Tag>
              </div>
              <div className="saas-action-fields">
                <label>
                  <span>行动类型 *</span>
                  <select
                    value={actionType}
                    onChange={(event) => setActionType(event.target.value)}
                  >
                    <option value="">请选择</option>
                    <option value="risk-review">续费风险复盘</option>
                    <option value="adoption-review">产品采用复盘</option>
                    <option value="service-review">服务问题复盘</option>
                  </select>
                </label>
                <label>
                  <span>负责人 *</span>
                  <select
                    value={actionOwner}
                    onChange={(event) => setActionOwner(event.target.value)}
                  >
                    <option value="">请选择</option>
                    {ACTION_OWNERS.map((owner) => (
                      <option key={owner} value={owner}>
                        {owner}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>截止日期 *</span>
                  <input
                    type="date"
                    min="2026-07-29"
                    value={actionDate}
                    onChange={(event) => setActionDate(event.target.value)}
                  />
                </label>
              </div>
              <div className="saas-action-form__footer">
                <span>
                  主管确认前，不发送客户消息，不修改合同、价格或续费预测。
                </span>
                <Button
                  type="primary"
                  disabled={!actionType || !actionOwner || !actionDate}
                  onClick={() => setConfirmOpen(true)}
                >
                  提交主管审核
                </Button>
              </div>
            </div>
          )}

          {followUpResult && (
            <Alert
              className="saas-submit-result"
              type={
                followUpResult.excluded.length > 0 ? 'warning' : 'success'
              }
              showIcon
              title={
                followUpResult.excluded.length > 0
                  ? `已创建 ${followUpResult.created.length} 项，另有 ${followUpResult.excluded.length} 项待补资料`
                  : `已提交主管审核 · 行动编号 CS-2026-0729-018`
              }
              description={
                followUpResult.excluded.length > 0
                  ? followUpResult.excluded
                      .map(
                        (item) =>
                          `${item.account.company}：${item.reason}`,
                      )
                      .join('；')
                  : '这是一条本地模拟结果，没有写入真实系统或联系客户。'
              }
              action={
                followUpResult.excluded.length > 0 ? (
                  <Button
                    size="small"
                    onClick={() =>
                      setAccountDetail(followUpResult.excluded[0].account)
                    }
                  >
                    补齐资料
                  </Button>
                ) : undefined
              }
            />
          )}
        </section>
      </div>

      <Drawer
        open={Boolean(metric)}
        onClose={() => setMetricDefinition(null)}
        size="min(480px, 100vw)"
        title={metric?.title ?? '指标口径'}
        aria-label="指标口径说明"
      >
        {metric && (
          <div className="saas-definition">
            <DefinitionRow label="计算公式">{metric.formula}</DefinitionRow>
            <DefinitionRow label="分母与范围">
              {metric.denominator}
            </DefinitionRow>
            <DefinitionRow label="排除项">{metric.exclusions}</DefinitionRow>
            <DefinitionRow label="周期与更新">{metric.time}</DefinitionRow>
            {metricDefinition === 'nrr' && (
              <div className="saas-definition__check">
                <strong>本期可核对计算</strong>
                <code>
                  (8,000 + 240 − 360 − 488) ÷ 8,000 = 92.4%
                </code>
                <span>
                  “较上季度 -4.4 个百分点”描述两个比率的差值，不写作
                  -4.4%。
                </span>
              </div>
            )}
          </div>
        )}
      </Drawer>

      <Drawer
        open={Boolean(accountDetail)}
        onClose={() => setAccountDetail(null)}
        size="min(520px, 100vw)"
        title={accountDetail?.company ?? '账户证据'}
        aria-label="账户证据详情"
      >
        {accountDetail && (
          <AccountEvidence account={accountDetail} />
        )}
      </Drawer>

      <Modal
        open={confirmOpen}
        closable={{ 'aria-label': '关闭' }}
        onCancel={() => setConfirmOpen(false)}
        onOk={submitForReview}
        okText="确认提交主管审核"
        cancelText="返回补充"
        title="确认内部行动草稿"
        aria-label="确认提交主管审核"
      >
        <div className="saas-confirmation">
          <Alert
            type="info"
            showIcon
            title="这一步只提交内部审核"
            description="不会发送客户消息，也不会修改合同、折扣、健康评分或续费预测。"
          />
          <dl>
            <div>
              <dt>影响账户</dt>
              <dd>{selectedAccounts.length} 家</dd>
            </div>
            <div>
              <dt>诊断路径</dt>
              <dd>{pathLabel}</dd>
            </div>
            <div>
              <dt>负责人</dt>
              <dd>{actionOwner}</dd>
            </div>
            <div>
              <dt>截止日期</dt>
              <dd>{formatDate(actionDate)}</dd>
            </div>
            <div>
              <dt>数据时间</dt>
              <dd>2026年7月28日 18:00（北京时间）</dd>
            </div>
          </dl>
        </div>
      </Modal>
    </section>
  )
}

function MetricCard({
  active = false,
  icon,
  label,
  value,
  comparison,
  denominator,
  onDefinition,
}: {
  active?: boolean
  icon: ReactNode
  label: string
  value: string
  comparison: string
  denominator: string
  onDefinition: () => void
}) {
  return (
    <article
      className={`saas-metric-card${active ? ' saas-metric-card--active' : ''}`}
    >
      <div className="saas-metric-card__label">
        <span>{icon}</span>
        {label}
      </div>
      <strong>{value}</strong>
      <p className="saas-negative">
        <ArrowDownRight size={14} aria-hidden="true" />
        {comparison}
      </p>
      <div className="saas-metric-card__footer">
        <span>{denominator}</span>
        <button type="button" onClick={onDefinition}>
          查看口径
        </button>
      </div>
    </article>
  )
}

function DriverGroup({
  label,
  items,
  selectedKey,
  onSelect,
}: {
  label: string
  items: DimensionBreakdown[]
  selectedKey?: string
  onSelect: (key: string) => void
}) {
  return (
    <fieldset className="saas-driver-group">
      <legend>{label}</legend>
      <div className="saas-driver-list">
        {items.map((item) => {
          const selected = item.key === selectedKey
          return (
            <button
              type="button"
              key={item.key}
              className={selected ? 'is-selected' : undefined}
              aria-pressed={selected}
              onClick={() => onSelect(item.key)}
            >
              <span className="saas-driver-list__name">
                <strong>{item.name}</strong>
                <small>{item.note}</small>
              </span>
              <span className="saas-driver-list__metric">
                <strong>{item.nrr}%</strong>
                <small>{item.change} 个百分点</small>
              </span>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

function EvidenceBlock({
  title,
  icon,
  children,
}: {
  title: string
  icon: ReactNode
  children: ReactNode
}) {
  return (
    <section className="saas-evidence-block">
      <h4>
        <span aria-hidden="true">{icon}</span>
        {title}
      </h4>
      {children}
    </section>
  )
}

function DefinitionRow({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <section>
      <h3>{label}</h3>
      <p>{children}</p>
    </section>
  )
}

function RiskTag({ risk }: { risk: RiskAccount['risk'] }) {
  const color = risk === '高风险' ? 'red' : risk === '需关注' ? 'orange' : 'green'
  return <Tag color={color}>{risk}</Tag>
}

function AccountEvidence({ account }: { account: RiskAccount }) {
  return (
    <div className="saas-account-evidence">
      <div className="saas-account-evidence__summary">
        <RiskTag risk={account.risk} />
        <span>{account.id} · {account.industry}</span>
      </div>
      <dl>
        <div>
          <dt>当前 ARR</dt>
          <dd>¥{account.arr} 万</dd>
        </div>
        <div>
          <dt>续费日期</dt>
          <dd>{formatDate(account.renewalDate)}</dd>
        </div>
        <div>
          <dt>产品模块</dt>
          <dd>{account.module}</dd>
        </div>
        <div>
          <dt>模块采用率</dt>
          <dd>{account.adoption}%</dd>
        </div>
        <div>
          <dt>客户成功负责人</dt>
          <dd>{account.owner}</dd>
        </div>
        <div>
          <dt>关键联系人</dt>
          <dd>{account.contact}</dd>
        </div>
      </dl>
      <section>
        <h3>已观察证据</h3>
        <ul>
          {account.evidence.map((item) => (
            <li key={item}>
              <CheckCircle2 size={15} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>
      {account.contact === '待补充' && (
        <Alert
          type="warning"
          showIcon
          title="关键联系人资料不完整"
          description="在“部分数据”演练状态下，该账户不会被静默创建行动。"
        />
      )}
      <div className="saas-account-evidence__boundary">
        <Info size={16} aria-hidden="true" />
        <span>
          以上是页面内确定性演示记录，不足以证明流失原因，也不包含真实客户隐私数据。
        </span>
      </div>
    </div>
  )
}

function sumArr(accounts: RiskAccount[]) {
  return accounts
    .reduce((total, account) => total + account.arr, 0)
    .toFixed(0)
}

function formatDate(value: string) {
  if (!value) return '待补充'
  const [year, month, day] = value.split('-')
  return `${year}年${Number(month)}月${Number(day)}日`
}

export default SaasAnalyticsScenario
