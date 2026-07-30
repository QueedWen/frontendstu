import {
  Alert,
  Button,
  Card,
  Checkbox,
  Descriptions,
  Drawer,
  Dropdown,
  Empty,
  Grid,
  Input,
  Modal,
  Popover,
  Result,
  Select,
  Skeleton,
  Space,
  Spin,
  Table,
  Tag,
  Timeline,
  Tooltip,
  type TableColumnsType,
} from 'antd'
import {
  Sources,
  ThoughtChain,
  type ThoughtChainItemType,
} from '@ant-design/x'
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Check,
  CircleEllipsis,
  Columns3,
  Filter,
  PackageCheck,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  ShieldAlert,
  Sparkles,
  UserRoundCheck,
  X,
} from 'lucide-react'
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'

import { useLabMode } from '@/business-lab/core/lab-mode'

import {
  AI_POLICY_SOURCES,
  BUILT_IN_VIEWS,
  FULFILLMENT_STATUSES,
  ORDER_CHANNELS,
  ORDER_RECORDS,
  ORDER_STATUSES,
  RISK_LEVELS,
  WAREHOUSES,
} from './data'
import type {
  AiReviewPhase,
  AssignmentResult,
  DataMode,
  FulfillmentStatus,
  OrderFilters,
  OrderRecord,
  OrderStatus,
  RiskLevel,
  SavedOrderView,
  UndoNotice,
} from './types'
import './order-operations.css'

const MONEY_FORMATTER = new Intl.NumberFormat('zh-CN', {
  style: 'currency',
  currency: 'CNY',
  minimumFractionDigits: 2,
})

const DEFAULT_VIEW = BUILT_IN_VIEWS[0]

const STATUS_COLOR: Record<OrderStatus, string> = {
  待发货: 'gold',
  已发货: 'blue',
  已完成: 'green',
  退款审批中: 'purple',
  已关闭: 'default',
}

const FULFILLMENT_COLOR: Record<FulfillmentStatus, string> = {
  正常: 'green',
  即将超时: 'gold',
  履约异常: 'red',
  售后处理中: 'purple',
  待人工复核: 'blue',
}

const RISK_COLOR: Record<RiskLevel, string> = {
  高: 'red',
  中: 'orange',
  低: 'gold',
  正常: 'default',
}

const COLUMN_OPTIONS = [
  { label: '客户', value: 'customer' },
  { label: '商品', value: 'goods' },
  { label: '实付金额', value: 'amount' },
  { label: '订单状态', value: 'orderStatus' },
  { label: '履约进度', value: 'fulfillment' },
  { label: '风险信号', value: 'risk' },
  { label: '支付时间', value: 'paymentAt' },
  { label: '负责人', value: 'owner' },
]

const INITIAL_VISIBLE_COLUMNS = COLUMN_OPTIONS.map((item) => item.value)

function isImeEvent(event: KeyboardEvent<HTMLElement>) {
  return (
    event.nativeEvent.isComposing ||
    event.nativeEvent.keyCode === 229
  )
}

function getPrimaryItem(order: OrderRecord) {
  const primary = order.items[0]
  if (!primary) return '商品信息待同步'
  return `${primary.name} × ${primary.quantity}`
}

function compactId(id: string) {
  return id.replace('SO20260729', 'SO…')
}

function DetailLine({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="oo-detail-line">
      <span>{label}</span>
      <strong>{children}</strong>
    </div>
  )
}

export interface OrderOperationsScenarioProps {
  /**
   * 用于独立预览或自动化测试；省略时跟随业务实验室的模式设置。
   */
  learningMode?: boolean
}

export function OrderOperationsScenario({
  learningMode,
}: OrderOperationsScenarioProps) {
  const { isLearning } = useLabMode()
  const screens = Grid.useBreakpoint()
  const resolvedLearningMode = learningMode ?? isLearning
  const isMobile = screens.md === false
  const isWide = Boolean(screens.xl)
  const showInlineFilters = Boolean(screens.xxl)

  const [orders, setOrders] = useState<OrderRecord[]>(ORDER_RECORDS)
  const [savedViews, setSavedViews] =
    useState<SavedOrderView[]>(BUILT_IN_VIEWS)
  const [activeViewKey, setActiveViewKey] = useState(DEFAULT_VIEW.key)
  const [filters, setFilters] = useState<OrderFilters>(DEFAULT_VIEW.filters)
  const [query, setQuery] = useState('')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [visibleColumns, setVisibleColumns] = useState<string[]>(
    INITIAL_VISIBLE_COLUMNS,
  )
  const [detailOrderId, setDetailOrderId] = useState<string>()
  const [filterOpen, setFilterOpen] = useState(false)
  const [saveViewOpen, setSaveViewOpen] = useState(false)
  const [saveViewName, setSaveViewName] = useState('')
  const [mobileBatchMode, setMobileBatchMode] = useState(false)
  const [dataMode, setDataMode] = useState<DataMode>('normal')
  const [aiPhase, setAiPhase] = useState<AiReviewPhase>('idle')
  const [aiTargetIds, setAiTargetIds] = useState<string[]>([])
  const [activeSourceKey, setActiveSourceKey] = useState(
    AI_POLICY_SOURCES[0].key,
  )
  const [assignmentOpen, setAssignmentOpen] = useState(false)
  const [assignmentOwner, setAssignmentOwner] = useState('华东履约专班')
  const [assignmentAttempted, setAssignmentAttempted] = useState(false)
  const [assignmentResult, setAssignmentResult] =
    useState<AssignmentResult>()
  const [undoNotice, setUndoNotice] = useState<UndoNotice>()
  const [riskTargetIds, setRiskTargetIds] = useState<string[]>([])
  const [riskConfirmText, setRiskConfirmText] = useState('')
  const [riskFeedback, setRiskFeedback] = useState('')
  const timerIds = useRef<number[]>([])
  const aiRunId = useRef(0)
  const composingRef = useRef(false)

  useEffect(
    () => () => {
      timerIds.current.forEach((timerId) => window.clearTimeout(timerId))
    },
    [],
  )

  const schedule = (callback: () => void, delay: number) => {
    const timerId = window.setTimeout(callback, delay)
    timerIds.current.push(timerId)
  }

  const availableOrders = useMemo(() => {
    if (dataMode === 'empty') return []
    if (dataMode === 'partial') return orders.slice(0, 7)
    return orders
  }, [dataMode, orders])

  const filteredOrders = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('zh-CN')
    return availableOrders.filter((order) => {
      const matchesQuery =
        !normalizedQuery ||
        [
          order.id,
          order.customerName,
          order.maskedPhone,
          order.city,
          order.items.map((item) => item.name).join(' '),
          order.logisticsNo,
        ]
          .join(' ')
          .toLocaleLowerCase('zh-CN')
          .includes(normalizedQuery)

      return (
        matchesQuery &&
        (filters.channel === '全部渠道' ||
          order.channel === filters.channel) &&
        (filters.orderStatus === '全部订单状态' ||
          order.orderStatus === filters.orderStatus) &&
        (filters.fulfillmentStatus === '全部履约状态' ||
          order.fulfillmentStatus === filters.fulfillmentStatus) &&
        (filters.riskLevel === '全部风险' ||
          order.riskLevel === filters.riskLevel) &&
        (filters.warehouse === '全部仓库' ||
          order.warehouse === filters.warehouse)
      )
    })
  }, [availableOrders, filters, query])

  const selectedOrders = useMemo(
    () => orders.filter((order) => selectedIds.includes(order.id)),
    [orders, selectedIds],
  )

  const aiOrders = useMemo(
    () => orders.filter((order) => aiTargetIds.includes(order.id)),
    [aiTargetIds, orders],
  )

  const activeView =
    savedViews.find((view) => view.key === activeViewKey) ?? savedViews[0]
  const detailOrder = orders.find((order) => order.id === detailOrderId)
  const selectedAmount = selectedOrders.reduce(
    (sum, order) => sum + order.amount,
    0,
  )
  const activeFilterCount = Object.values(filters).filter(
    (value) => !String(value).startsWith('全部'),
  ).length

  const aiCauseSummary = useMemo(() => {
    const counts = new Map<string, number>()
    aiOrders.forEach((order) => {
      counts.set(order.aiCause, (counts.get(order.aiCause) ?? 0) + 1)
    })
    return [...counts.entries()].sort((a, b) => b[1] - a[1])
  }, [aiOrders])

  const resetAiReview = () => {
    aiRunId.current += 1
    setAiPhase('idle')
    setAiTargetIds([])
    setAssignmentResult(undefined)
  }

  const changeSelection = (ids: string[]) => {
    setSelectedIds(ids)
    resetAiReview()
  }

  const updateFilter = <Key extends keyof OrderFilters>(
    key: Key,
    value: OrderFilters[Key],
  ) => {
    setFilters((current) => ({ ...current, [key]: value }))
    setActiveViewKey('')
    setSelectedIds([])
    resetAiReview()
  }

  const applyView = (key: string) => {
    const view = savedViews.find((item) => item.key === key)
    if (!view) return
    setActiveViewKey(key)
    setFilters(view.filters)
    setQuery('')
    setSelectedIds([])
    resetAiReview()
  }

  const clearFilters = () => {
    const allView = savedViews.find((view) => view.key === 'all')
    if (allView) applyView(allView.key)
    setFilterOpen(false)
  }

  const saveCurrentView = () => {
    const name = saveViewName.trim()
    if (!name) return
    const key = `custom-${Date.now()}`
    const view: SavedOrderView = {
      key,
      name,
      description: '当前会话保存的自定义筛选',
      filters,
    }
    setSavedViews((current) => [...current, view])
    setActiveViewKey(key)
    setSaveViewName('')
    setSaveViewOpen(false)
  }

  const setDemoState = (mode: DataMode) => {
    setDataMode(mode)
    if (mode === 'loading') {
      schedule(() => setDataMode('normal'), 950)
    }
  }

  const retryData = () => {
    setDataMode('loading')
    schedule(() => setDataMode('normal'), 850)
  }

  const startAiReview = () => {
    if (!selectedIds.length) return
    const currentRunId = aiRunId.current + 1
    aiRunId.current = currentRunId
    setAiTargetIds(selectedIds)
    setAiPhase('loading')
    setAssignmentResult(undefined)
    setAssignmentAttempted(false)
    schedule(() => {
      if (aiRunId.current === currentRunId) {
        setAiPhase('ready')
      }
    }, 850)
  }

  const approveAiReview = () => {
    setAiPhase('approved')
  }

  const markForReview = (ids: string[]) => {
    if (!ids.length) return
    const before = orders.filter((order) => ids.includes(order.id))
    setOrders((current) =>
      current.map((order) =>
        ids.includes(order.id)
          ? {
              ...order,
              fulfillmentStatus: '待人工复核',
              owner:
                order.owner === '未分派' ? '订单运营组' : order.owner,
            }
          : order,
      ),
    )
    setUndoNotice({
      label: `已将 ${ids.length} 笔订单加入人工复核队列`,
      before,
    })
    setSelectedIds([])
    resetAiReview()
  }

  const undoLastSafeAction = () => {
    if (!undoNotice) return
    const beforeById = new Map(
      undoNotice.before.map((order) => [order.id, order]),
    )
    setOrders((current) =>
      current.map((order) => {
        const before = beforeById.get(order.id)
        if (!before) return order
        // 只回滚“标记复核”实际修改的安全字段，不能覆盖之后发生的退款审批等高风险状态。
        return {
          ...order,
          fulfillmentStatus: before.fulfillmentStatus,
          owner: before.owner,
        }
      }),
    )
    setUndoNotice(undefined)
  }

  const confirmAssignment = () => {
    const targetIds = aiTargetIds.filter((id) =>
      selectedIds.includes(id),
    )
    if (!targetIds.length) {
      setAssignmentOpen(false)
      return
    }

    const failedIds =
      !assignmentAttempted && targetIds.length > 1
        ? [targetIds[targetIds.length - 1]]
        : []
    const assignedIds = targetIds.filter((id) => !failedIds.includes(id))

    setOrders((current) =>
      current.map((order) =>
        assignedIds.includes(order.id)
          ? {
              ...order,
              owner: assignmentOwner,
              fulfillmentStatus: '待人工复核',
            }
          : order,
      ),
    )
    setAssignmentResult({
      assignedIds,
      failedIds,
      owner: assignmentOwner,
    })
    setAssignmentAttempted(true)
    setAssignmentOpen(false)

    if (failedIds.length) {
      setSelectedIds(failedIds)
    } else {
      setSelectedIds([])
      setAiPhase('idle')
      setAiTargetIds([])
    }
  }

  const retryFailedAssignment = () => {
    if (!assignmentResult?.failedIds.length) return
    const failedIds = assignmentResult.failedIds
    setOrders((current) =>
      current.map((order) =>
        failedIds.includes(order.id)
          ? {
              ...order,
              owner: assignmentResult.owner,
              fulfillmentStatus: '待人工复核',
            }
          : order,
      ),
    )
    setAssignmentResult({
      assignedIds: [
        ...assignmentResult.assignedIds,
        ...failedIds,
      ],
      failedIds: [],
      owner: assignmentResult.owner,
    })
    setSelectedIds([])
    setAiPhase('idle')
    setAiTargetIds([])
  }

  const openRiskApproval = (ids: string[]) => {
    setRiskTargetIds(ids)
    setRiskConfirmText('')
  }

  const confirmRiskApproval = () => {
    if (riskConfirmText !== '提交审批') return
    setOrders((current) =>
      current.map((order) =>
        riskTargetIds.includes(order.id)
          ? { ...order, orderStatus: '退款审批中' }
          : order,
      ),
    )
    setRiskFeedback(
      `已提交 ${riskTargetIds.length} 笔退款审批；资金尚未退回，需由有权限人员继续审核。`,
    )
    setRiskTargetIds([])
    setRiskConfirmText('')
    setSelectedIds([])
    resetAiReview()
  }

  const filterControls = (
    <div className="oo-filter-controls">
      <Select
        aria-label="按渠道筛选"
        disabled={selectedIds.length > 0}
        value={filters.channel}
        onChange={(value) => updateFilter('channel', value)}
        options={[
          { label: '全部渠道', value: '全部渠道' },
          ...ORDER_CHANNELS.map((channel) => ({
            label: channel,
            value: channel,
          })),
        ]}
      />
      <Select
        aria-label="按履约状态筛选"
        disabled={selectedIds.length > 0}
        value={filters.fulfillmentStatus}
        onChange={(value) =>
          updateFilter('fulfillmentStatus', value)
        }
        options={[
          { label: '全部履约状态', value: '全部履约状态' },
          ...FULFILLMENT_STATUSES.map((status) => ({
            label: status,
            value: status,
          })),
        ]}
      />
      <Select
        aria-label="按仓库筛选"
        disabled={selectedIds.length > 0}
        value={filters.warehouse}
        onChange={(value) => updateFilter('warehouse', value)}
        options={[
          { label: '全部仓库', value: '全部仓库' },
          ...WAREHOUSES.map((warehouse) => ({
            label: warehouse,
            value: warehouse,
          })),
        ]}
      />
      <Select
        aria-label="按订单状态筛选"
        disabled={selectedIds.length > 0}
        value={filters.orderStatus}
        onChange={(value) => updateFilter('orderStatus', value)}
        options={[
          { label: '全部订单状态', value: '全部订单状态' },
          ...ORDER_STATUSES.map((status) => ({
            label: status,
            value: status,
          })),
        ]}
      />
      <Select
        aria-label="按风险等级筛选"
        disabled={selectedIds.length > 0}
        value={filters.riskLevel}
        onChange={(value) => updateFilter('riskLevel', value)}
        options={[
          { label: '全部风险', value: '全部风险' },
          ...RISK_LEVELS.map((level) => ({
            label: `${level}风险`,
            value: level,
          })),
        ]}
      />
    </div>
  )

  const allColumns: TableColumnsType<OrderRecord> = [
    {
      key: 'order',
      title: '订单',
      width: 174,
      fixed: isWide ? 'left' : undefined,
      render: (_, order) => (
        <button
          className="oo-order-link"
          type="button"
          onClick={() => setDetailOrderId(order.id)}
        >
          <strong>{order.id}</strong>
          <span>{order.channel} · {order.warehouse}</span>
        </button>
      ),
    },
    {
      key: 'customer',
      title: '客户',
      width: 116,
      render: (_, order) => (
        <div className="oo-table-stack">
          <strong>{order.customerName}</strong>
          <span>{order.maskedPhone}</span>
        </div>
      ),
    },
    {
      key: 'goods',
      title: '商品',
      width: 168,
      render: (_, order) => (
        <div className="oo-table-stack">
          <strong title={getPrimaryItem(order)}>
            {getPrimaryItem(order)}
          </strong>
          <span>
            {order.items.length > 1
              ? `另有 ${order.items.length - 1} 件商品`
              : order.items[0]?.specification}
          </span>
        </div>
      ),
    },
    {
      key: 'amount',
      title: '实付金额',
      width: 112,
      sorter: (a, b) => a.amount - b.amount,
      render: (_, order) => (
        <strong className="oo-money">
          {MONEY_FORMATTER.format(order.amount)}
        </strong>
      ),
    },
    {
      key: 'orderStatus',
      title: '订单状态',
      width: 108,
      render: (_, order) => (
        <Tag
          color={STATUS_COLOR[order.orderStatus]}
          variant="filled"
          className="oo-table-tag"
        >
          {order.orderStatus}
        </Tag>
      ),
    },
    {
      key: 'fulfillment',
      title: '履约进度',
      width: 126,
      render: (_, order) => (
        <div className="oo-table-stack">
          <Tag
            color={FULFILLMENT_COLOR[order.fulfillmentStatus]}
            variant="filled"
            className="oo-table-tag"
          >
            {order.fulfillmentStatus}
          </Tag>
          <span>承诺 {order.promisedAt.slice(11)}</span>
        </div>
      ),
    },
    {
      key: 'risk',
      title: '风险信号',
      width: 174,
      sorter: (a, b) => a.riskScore - b.riskScore,
      defaultSortOrder: 'descend',
      render: (_, order) => (
        <div className="oo-risk-cell">
          <Tag
            color={RISK_COLOR[order.riskLevel]}
            variant="filled"
            className="oo-table-tag"
          >
            {order.riskLevel === '正常'
              ? '正常'
              : `${order.riskLevel}风险`}
          </Tag>
          <Tooltip title={order.riskReason}>
            <span>{order.riskReason}</span>
          </Tooltip>
        </div>
      ),
    },
    {
      key: 'paymentAt',
      title: '支付时间',
      width: 140,
      sorter: (a, b) => a.paymentAt.localeCompare(b.paymentAt),
      render: (_, order) => (
        <div className="oo-table-stack">
          <strong>{order.paymentAt.slice(5, 16)}</strong>
          <span>北京时间</span>
        </div>
      ),
    },
    {
      key: 'owner',
      title: '负责人',
      width: 126,
      render: (_, order) => (
        <span className={order.owner === '未分派' ? 'oo-unassigned' : ''}>
          {order.owner}
        </span>
      ),
    },
    {
      key: 'actions',
      title: '',
      width: 54,
      fixed: isWide ? 'right' : undefined,
      render: (_, order) => (
        <Tooltip title="查看订单详情">
          <Button
            type="text"
            size="small"
            aria-label={`查看订单 ${order.id}`}
            icon={<ArrowRight size={15} />}
            onClick={() => setDetailOrderId(order.id)}
          />
        </Tooltip>
      ),
    },
  ]

  const columns = allColumns.filter((column) => {
    const key = String(column.key)
    if (key === 'order' || key === 'actions') return true
    if (!visibleColumns.includes(key)) return false
    if (!isWide && ['goods', 'paymentAt', 'owner'].includes(key)) {
      return false
    }
    return true
  })

  const processingItems: ThoughtChainItemType[] = [
    {
      key: 'scope',
      title: '限定分析范围',
      description: `${aiOrders.length} 笔已勾选订单，不扩展到其他用户`,
      status: 'success',
    },
    {
      key: 'signals',
      title: '聚合可验证信号',
      description: `${aiCauseSummary.length} 类异常，结合仓配快照`,
      status: aiPhase === 'loading' ? 'loading' : 'success',
    },
    {
      key: 'proposal',
      title: '生成处置建议',
      description: '只生成建议，等待运营人员批准',
      status:
        aiPhase === 'loading'
          ? 'loading'
          : aiPhase === 'rejected'
            ? 'error'
            : 'success',
    },
  ]

  const activeSource =
    AI_POLICY_SOURCES.find((source) => source.key === activeSourceKey) ??
    AI_POLICY_SOURCES[0]

  const renderAiPanel = () => {
    if (aiPhase === 'idle') return null
    return (
      <section className="oo-ai-panel" aria-label="AI 异常归因与处置建议">
        {resolvedLearningMode && (
          <span className="oo-learning-badge">
            3 · AI 建议 / 人工批准
          </span>
        )}
        <div className="oo-ai-heading">
          <div>
            <span className="oo-eyebrow">
              <Bot size={14} /> 确定性本地演示
            </span>
            <h2>异常归因与批量处置建议</h2>
            <p>AI 不会自动改负责人、状态、退款或取消订单。</p>
          </div>
          <Tag
            color={
              aiPhase === 'approved'
                ? 'green'
                : aiPhase === 'rejected'
                  ? 'default'
                  : 'gold'
            }
            variant="filled"
          >
            {aiPhase === 'approved'
              ? '已人工采纳'
              : aiPhase === 'rejected'
                ? '已拒绝'
                : '待人工判断'}
          </Tag>
        </div>

        {aiPhase === 'loading' ? (
          <div className="oo-ai-loading">
            <Spin size="small" />
            <span>正在聚合所选订单、仓配快照与履约规则…</span>
          </div>
        ) : (
          <div className="oo-ai-grid">
            <div className="oo-ai-findings">
              <h3>可核验的归因结果</h3>
              <div className="oo-cause-list">
                {aiCauseSummary.map(([cause, count]) => (
                  <div key={cause}>
                    <strong>{cause}</strong>
                    <span>{count} 笔</span>
                  </div>
                ))}
              </div>
              <Alert
                type="info"
                showIcon
                title="建议：分派至华东履约专班"
                description="保持原订单承诺边界，先进入人工复核；涉及退款或取消的订单仍需单独审批。"
              />
              <div className="oo-ai-actions">
                {aiPhase === 'ready' && (
                  <>
                    <Button onClick={() => setAiPhase('rejected')}>
                      拒绝建议
                    </Button>
                    <Button
                      type="primary"
                      icon={<Check size={14} />}
                      onClick={approveAiReview}
                    >
                      人工采纳建议
                    </Button>
                  </>
                )}
                {aiPhase === 'rejected' && (
                  <Button
                    icon={<RefreshCw size={14} />}
                    onClick={startAiReview}
                  >
                    重新分析
                  </Button>
                )}
                {aiPhase === 'approved' && (
                  <Button
                    type="primary"
                    icon={<UserRoundCheck size={14} />}
                    onClick={() => setAssignmentOpen(true)}
                  >
                    进入批量分派
                  </Button>
                )}
              </div>
            </div>
            <div className="oo-ai-evidence">
              <h3>处理节点</h3>
              <ThoughtChain items={processingItems} line="solid" />
              <Sources
                title={`${AI_POLICY_SOURCES.length} 条业务依据`}
                items={AI_POLICY_SOURCES.map((source) => ({
                  key: source.key,
                  title: source.title,
                  description: source.description,
                }))}
                activeKey={activeSource.key}
                defaultExpanded
                onClick={(source) =>
                  setActiveSourceKey(String(source.key))
                }
              />
              <p className="oo-source-excerpt">
                <strong>{activeSource.title}：</strong>
                {activeSource.excerpt}
              </p>
            </div>
          </div>
        )}
      </section>
    )
  }

  const renderBulkActions = (mobile = false) => (
    <div
      className={mobile ? 'oo-mobile-batch-dock' : 'oo-bulk-bar'}
      aria-label="批量操作"
    >
      <div className="oo-bulk-summary">
        <strong>已选 {selectedIds.length} 单</strong>
        <span>
          {MONEY_FORMATTER.format(selectedAmount)} · 筛选已锁定
        </span>
      </div>
      <div className="oo-bulk-actions">
        <Button
          size={mobile ? 'small' : 'middle'}
          icon={<Sparkles size={14} />}
          loading={aiPhase === 'loading'}
          onClick={startAiReview}
        >
          AI 归因
        </Button>
        <Button
          size={mobile ? 'small' : 'middle'}
          onClick={() => markForReview(selectedIds)}
        >
          标记复核
        </Button>
        {aiPhase === 'approved' && (
          <Button
            type="primary"
            size={mobile ? 'small' : 'middle'}
            onClick={() => setAssignmentOpen(true)}
          >
            批量分派
          </Button>
        )}
        <Button
          danger
          size={mobile ? 'small' : 'middle'}
          onClick={() => openRiskApproval(selectedIds)}
        >
          退款审批
        </Button>
        {!mobile && (
          <Button
            type="text"
            aria-label="清除已选订单"
            icon={<X size={15} />}
            onClick={() => changeSelection([])}
          />
        )}
      </div>
    </div>
  )

  const renderDesktopTable = () => (
    <div
      className={`oo-table-card ${
        selectedIds.length ? 'has-selection' : ''
      }`}
    >
      {resolvedLearningMode && (
        <span className="oo-learning-badge">
          2 · 主任务 / 批量判断
        </span>
      )}
      <div className="oo-table-caption">
        <div>
          <strong>{activeView?.name ?? '自定义筛选'}</strong>
          <span>
            {activeView?.description ?? '当前筛选尚未保存'}
          </span>
        </div>
        <span>
          {filteredOrders.length} 笔订单 · 异常金额{' '}
          {MONEY_FORMATTER.format(
            filteredOrders
              .filter((order) => order.fulfillmentStatus !== '正常')
              .reduce((sum, order) => sum + order.amount, 0),
          )}
        </span>
      </div>
      <Table<OrderRecord>
        rowKey="id"
        size="small"
        columns={columns}
        dataSource={filteredOrders}
        scroll={{ x: isWide ? 1180 : 760 }}
        rowSelection={{
          selectedRowKeys: selectedIds,
          preserveSelectedRowKeys: true,
          getTitleCheckboxProps: () => ({
            'aria-label': `全选当前页 ${filteredOrders.length} 笔订单`,
          }),
          onChange: (keys) => changeSelection(keys.map(String)),
          getCheckboxProps: (order) => ({
            'aria-label': `选择订单 ${order.id}`,
          }),
        }}
        pagination={{
          pageSize: 6,
          disabled: selectedIds.length > 0,
          showSizeChanger: false,
          showTotal: (total) => `共 ${total} 笔`,
        }}
      />
      {selectedIds.length > 0 && renderBulkActions()}
    </div>
  )

  const renderMobileCards = () => {
    const visibleIds = filteredOrders.map((order) => order.id)
    const selectedVisibleCount = visibleIds.filter((id) =>
      selectedIds.includes(id),
    ).length
    const allVisibleSelected =
      visibleIds.length > 0 &&
      selectedVisibleCount === visibleIds.length

    return (
      <div className="oo-mobile-list">
        <div className="oo-mobile-list-heading">
          {mobileBatchMode ? (
            <>
              <Checkbox
                checked={allVisibleSelected}
                indeterminate={
                  selectedVisibleCount > 0 && !allVisibleSelected
                }
                onChange={(event) =>
                  changeSelection(
                    event.target.checked
                      ? visibleIds
                      : selectedIds.filter(
                          (id) => !visibleIds.includes(id),
                        ),
                  )
                }
              >
                全选当前 {filteredOrders.length} 单
              </Checkbox>
              <Button
                type="text"
                size="small"
                onClick={() => {
                  setMobileBatchMode(false)
                  changeSelection([])
                }}
              >
                完成
              </Button>
            </>
          ) : (
            <>
              <div>
                <strong>{activeView?.name ?? '自定义筛选'}</strong>
                <span>{filteredOrders.length} 笔订单</span>
              </div>
              <Button
                size="small"
                icon={<PackageCheck size={14} />}
                onClick={() => setMobileBatchMode(true)}
              >
                批量管理
              </Button>
            </>
          )}
        </div>

        {mobileBatchMode &&
          selectedIds.length > 0 &&
          renderBulkActions(true)}

        <div className="oo-mobile-card-grid">
          {filteredOrders.map((order) => (
            <Card
              key={order.id}
              size="small"
              className={`oo-order-card ${
                selectedIds.includes(order.id) ? 'is-selected' : ''
              }`}
            >
              <div className="oo-order-card-head">
                {mobileBatchMode && (
                  <Checkbox
                    aria-label={`选择订单 ${order.id}`}
                    checked={selectedIds.includes(order.id)}
                    onChange={(event) =>
                      changeSelection(
                        event.target.checked
                          ? [...selectedIds, order.id]
                          : selectedIds.filter((id) => id !== order.id),
                      )
                    }
                  />
                )}
                <button
                  type="button"
                  onClick={() => setDetailOrderId(order.id)}
                >
                  <strong>{compactId(order.id)}</strong>
                  <span>
                    {order.channel} · {order.warehouse}
                  </span>
                </button>
                <Tag
                  color={RISK_COLOR[order.riskLevel]}
                  variant="filled"
                >
                  {order.riskLevel === '正常'
                    ? '正常'
                    : `${order.riskLevel}风险`}
                </Tag>
              </div>
              <button
                type="button"
                className="oo-order-card-body"
                onClick={() => setDetailOrderId(order.id)}
              >
                <h3>{getPrimaryItem(order)}</h3>
                <p>{order.riskReason}</p>
                <div className="oo-card-facts">
                  <DetailLine label="客户">
                    {order.customerName} · {order.maskedPhone}
                  </DetailLine>
                  <DetailLine label="实付">
                    {MONEY_FORMATTER.format(order.amount)}
                  </DetailLine>
                  <DetailLine label="状态">
                    {order.fulfillmentStatus}
                  </DetailLine>
                  <DetailLine label="负责人">{order.owner}</DetailLine>
                </div>
              </button>
              <div className="oo-order-card-foot">
                <Tag
                  color={FULFILLMENT_COLOR[order.fulfillmentStatus]}
                  variant="filled"
                >
                  {order.fulfillmentStatus}
                </Tag>
                <Button
                  type="link"
                  size="small"
                  onClick={() => setDetailOrderId(order.id)}
                >
                  查看详情
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  const renderDataContent = () => {
    if (dataMode === 'loading') {
      return (
        <div className="oo-state-card" aria-live="polite">
          <Skeleton active paragraph={{ rows: 7 }} />
          <span>正在同步订单、仓配与风险信号…</span>
        </div>
      )
    }

    if (dataMode === 'error') {
      return (
        <div className="oo-state-card">
          <Result
            status="error"
            title="订单数据暂时无法载入"
            subTitle="筛选条件已保留。你可以重试，不需要重新配置视图。"
            extra={
              <Button
                type="primary"
                icon={<RefreshCw size={14} />}
                onClick={retryData}
              >
                重新载入
              </Button>
            }
          />
        </div>
      )
    }

    if (!filteredOrders.length) {
      return (
        <div className="oo-state-card">
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              dataMode === 'empty'
                ? '当前数据源没有订单'
                : '没有符合条件的订单'
            }
          >
            <Button onClick={clearFilters}>查看全部订单</Button>
          </Empty>
        </div>
      )
    }

    return isMobile ? renderMobileCards() : renderDesktopTable()
  }

  return (
    <section
      className="order-operations-scenario"
      data-learning-mode={resolvedLearningMode}
    >
      <header className="oo-page-header">
        <div>
          <div className="oo-title-row">
            <h2>当班订单任务</h2>
            <Tag color="blue" variant="filled">
              北京时间 14:36
            </Tag>
          </div>
          <p>
            从异常识别到人工批准与批量处置，保持列表任务连续。
          </p>
        </div>
        <Dropdown
          trigger={['click']}
          menu={{
            selectedKeys: [dataMode],
            items: [
              { key: 'normal', label: '正常数据' },
              { key: 'loading', label: '加载中' },
              { key: 'partial', label: '部分数据' },
              { key: 'error', label: '载入失败' },
              { key: 'empty', label: '空数据' },
            ],
            onClick: ({ key }) => setDemoState(key as DataMode),
          }}
        >
          <Button
            type="text"
            aria-label="切换数据演示状态"
            disabled={selectedIds.length > 0}
            icon={<CircleEllipsis size={18} />}
          />
        </Dropdown>
      </header>

      {resolvedLearningMode && (
        <Alert
          className="oo-learning-note"
          type="info"
          showIcon
          title="心智模型：先缩小工作集，再选择对象，最后才出现批量动作"
          description="高风险动作单独确认；AI 负责组织证据与建议，最终决策仍由运营人员完成。"
        />
      )}

      <div className="oo-toolbar">
        {resolvedLearningMode && (
          <span className="oo-learning-badge">
            1 · 检索 / 保存工作集
          </span>
        )}
        <div className="oo-toolbar-main">
          <Select
            className="oo-view-select"
            aria-label="选择保存的订单视图"
            disabled={selectedIds.length > 0}
            value={activeViewKey || undefined}
            placeholder="自定义筛选"
            onChange={applyView}
            options={savedViews.map((view) => ({
              label: view.name,
              value: view.key,
            }))}
          />
          <Input
            className="oo-search"
            value={query}
            disabled={selectedIds.length > 0}
            allowClear
            prefix={<Search size={15} color="#98a2b3" />}
            placeholder="订单号、客户、商品或物流单号"
            aria-label="搜索订单"
            onCompositionStart={() => {
              composingRef.current = true
            }}
            onCompositionEnd={() => {
              composingRef.current = false
            }}
            onChange={(event) => setQuery(event.target.value)}
            onPressEnter={(event) => {
              if (composingRef.current || isImeEvent(event)) {
                event.preventDefault()
              }
            }}
          />
          {!isMobile && showInlineFilters && filterControls}
          {(!showInlineFilters || isMobile) && (
            <Button
              icon={<Filter size={15} />}
              disabled={selectedIds.length > 0}
              onClick={() => setFilterOpen(true)}
            >
              筛选{activeFilterCount ? ` ${activeFilterCount}` : ''}
            </Button>
          )}
        </div>
        <div className="oo-toolbar-actions">
          <Button
            icon={<Save size={15} />}
            onClick={() => {
              setSaveViewName('')
              setSaveViewOpen(true)
            }}
          >
            保存视图
          </Button>
          {!isMobile && (
            <Popover
              trigger="click"
              placement="bottomRight"
              title="显示字段"
              content={
                <Checkbox.Group
                  className="oo-column-options"
                  value={visibleColumns}
                  options={COLUMN_OPTIONS}
                  onChange={(values) =>
                    setVisibleColumns(values.map(String))
                  }
                />
              }
            >
              <Button
                aria-label="设置表格显示字段"
                icon={<Columns3 size={15} />}
              >
                列设置
              </Button>
            </Popover>
          )}
          {(activeFilterCount > 0 || query) && (
            <Button
              type="text"
              disabled={selectedIds.length > 0}
              onClick={clearFilters}
            >
              清除
            </Button>
          )}
        </div>
      </div>

      <div className="oo-content">
        {dataMode === 'partial' && (
          <Alert
            type="warning"
            showIcon
            closable
            title="部分仓配数据暂未同步"
            description="当前显示 7 笔已确认订单；华南仓最近 3 分钟的变更可能缺失，不影响处理华东仓任务。"
          />
        )}
        {undoNotice && (
          <Alert
            type="success"
            showIcon
            closable
            title={undoNotice.label}
            onClose={() => setUndoNotice(undefined)}
            action={
              <Button
                size="small"
                icon={<RotateCcw size={13} />}
                onClick={undoLastSafeAction}
              >
                撤销
              </Button>
            }
          />
        )}
        {riskFeedback && (
          <Alert
            type="success"
            showIcon
            closable
            title={riskFeedback}
            description="这是高风险审批动作，当前页面不提供撤销；审批人仍可在资金执行前驳回。"
            onClose={() => setRiskFeedback('')}
          />
        )}
        {assignmentResult?.failedIds.length ? (
          <Alert
            type="warning"
            showIcon
            title={`已分派 ${assignmentResult.assignedIds.length} 笔，${assignmentResult.failedIds.length} 笔失败`}
            description={`失败订单 ${assignmentResult.failedIds.join('、')} 的仓配任务锁已过期；成功项不会重复提交。`}
            action={
              <Button
                size="small"
                type="primary"
                icon={<RefreshCw size={13} />}
                onClick={retryFailedAssignment}
              >
                仅重试失败项
              </Button>
            }
          />
        ) : assignmentResult ? (
          <Alert
            type="success"
            showIcon
            closable
            title={`全部 ${assignmentResult.assignedIds.length} 笔订单已分派至 ${assignmentResult.owner}`}
            onClose={() => setAssignmentResult(undefined)}
          />
        ) : null}

        {renderAiPanel()}
        {renderDataContent()}
      </div>

      <Drawer
        rootClassName="oo-filter-drawer"
        title="筛选订单"
        placement={isMobile ? 'bottom' : 'right'}
        size="default"
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        destroyOnHidden
        extra={
          <Button type="link" onClick={clearFilters}>
            重置
          </Button>
        }
      >
        {filterControls}
        <Button
          type="primary"
          block
          onClick={() => setFilterOpen(false)}
        >
          查看 {filteredOrders.length} 笔订单
        </Button>
      </Drawer>

      <Drawer
        rootClassName="oo-detail-drawer"
        title="订单详情"
        placement="right"
        size="large"
        open={Boolean(detailOrder)}
        onClose={() => setDetailOrderId(undefined)}
        destroyOnHidden
      >
        {detailOrder && (
          <div className="oo-detail">
            <div className="oo-detail-hero">
              <div>
                <span>订单号</span>
                <h2>{detailOrder.id}</h2>
                <p>
                  {detailOrder.channel} · {detailOrder.warehouse} ·{' '}
                  {detailOrder.paymentAt}（北京时间）
                </p>
              </div>
              <strong>{MONEY_FORMATTER.format(detailOrder.amount)}</strong>
            </div>
            <Space size={[6, 8]} wrap>
              <Tag
                color={STATUS_COLOR[detailOrder.orderStatus]}
                variant="filled"
              >
                {detailOrder.orderStatus}
              </Tag>
              <Tag
                color={
                  FULFILLMENT_COLOR[detailOrder.fulfillmentStatus]
                }
                variant="filled"
              >
                {detailOrder.fulfillmentStatus}
              </Tag>
              <Tag
                color={RISK_COLOR[detailOrder.riskLevel]}
                variant="filled"
              >
                {detailOrder.riskLevel === '正常'
                  ? '风险正常'
                  : `${detailOrder.riskLevel}风险`}
              </Tag>
              {detailOrder.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </Space>

            {detailOrder.riskLevel !== '正常' && (
              <Alert
                className="oo-detail-alert"
                type={
                  detailOrder.riskLevel === '高' ? 'error' : 'warning'
                }
                showIcon
                title={detailOrder.riskReason}
                description={`风险分 ${detailOrder.riskScore} · AI 初步归因：${detailOrder.aiCause}（仍需人工判断）`}
              />
            )}

            <section className="oo-detail-section">
              <h3>客户与履约信息</h3>
              <Descriptions
                column={1}
                size="small"
                items={[
                  {
                    key: 'customer',
                    label: '客户',
                    children: `${detailOrder.customerName} · ${detailOrder.customerTier}`,
                  },
                  {
                    key: 'phone',
                    label: '手机号',
                    children: detailOrder.maskedPhone,
                  },
                  {
                    key: 'address',
                    label: '收货地址',
                    children: detailOrder.address,
                  },
                  {
                    key: 'payment',
                    label: '支付方式',
                    children: detailOrder.paymentMethod,
                  },
                  {
                    key: 'logistics',
                    label: '物流单号',
                    children: detailOrder.logisticsNo,
                  },
                  {
                    key: 'owner',
                    label: '当前负责人',
                    children: detailOrder.owner,
                  },
                ]}
              />
            </section>

            <section className="oo-detail-section">
              <h3>商品明细</h3>
              {detailOrder.items.map((item) => (
                <div
                  className="oo-product-line"
                  key={`${item.name}-${item.specification}`}
                >
                  <div className="oo-product-thumb">
                    {item.name.slice(0, 1)}
                  </div>
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.specification}</span>
                  </div>
                  <span>× {item.quantity}</span>
                </div>
              ))}
            </section>

            <section className="oo-detail-section">
              <h3>履约节点</h3>
              <Timeline
                items={detailOrder.logistics.map((node) => ({
                  color:
                    node.status === 'error'
                      ? 'red'
                      : node.status === 'process'
                        ? 'blue'
                        : node.status === 'finish'
                          ? 'green'
                          : 'gray',
                  content: (
                    <div className="oo-timeline-item">
                      <strong>{node.title}</strong>
                      <span>{node.description}</span>
                      <time>{node.time}（北京时间）</time>
                    </div>
                  ),
                }))}
              />
            </section>

            <div className="oo-detail-actions">
              <Button
                onClick={() => {
                  markForReview([detailOrder.id])
                  setDetailOrderId(undefined)
                }}
              >
                标记人工复核
              </Button>
              <Button
                danger
                icon={<ShieldAlert size={14} />}
                onClick={() => openRiskApproval([detailOrder.id])}
              >
                提交退款审批
              </Button>
            </div>
          </div>
        )}
      </Drawer>

      <Modal
        title="保存当前视图"
        open={saveViewOpen}
        closable={{ 'aria-label': '关闭保存视图对话框' }}
        okText="保存视图"
        cancelText="取消"
        okButtonProps={{ disabled: !saveViewName.trim() }}
        onOk={saveCurrentView}
        onCancel={() => setSaveViewOpen(false)}
      >
        <p className="oo-modal-copy">
          保存当前渠道、履约、仓库、订单状态与风险筛选，方便下次直接进入相同工作集。
        </p>
        <Input
          autoFocus
          maxLength={20}
          showCount
          value={saveViewName}
          placeholder="例如：华东仓晚班复核"
          aria-label="视图名称"
          onCompositionStart={() => {
            composingRef.current = true
          }}
          onCompositionEnd={() => {
            composingRef.current = false
          }}
          onChange={(event) => setSaveViewName(event.target.value)}
          onPressEnter={(event) => {
            if (composingRef.current || isImeEvent(event)) {
              event.preventDefault()
              return
            }
            saveCurrentView()
          }}
        />
      </Modal>

      <Modal
        title="批量分派订单"
        open={assignmentOpen}
        closable={{ 'aria-label': '关闭批量分派对话框' }}
        okText="确认分派"
        cancelText="取消"
        onOk={confirmAssignment}
        onCancel={() => setAssignmentOpen(false)}
      >
        <Alert
          type="info"
          showIcon
          title={`将 ${selectedIds.length} 笔已批准订单分派给处理组`}
          description="本地演示会在首次提交时模拟一笔仓配任务锁过期，便于学习部分失败与安全重试。"
        />
        <label className="oo-modal-field">
          <span>处理组</span>
          <Select
            value={assignmentOwner}
            onChange={setAssignmentOwner}
            options={[
              { label: '华东履约专班', value: '华东履约专班' },
              { label: '订单运营组', value: '订单运营组' },
              { label: '仓配协同组', value: '仓配协同组' },
            ]}
          />
        </label>
      </Modal>

      <Modal
        title={
          <Space>
            <AlertTriangle size={18} color="#d92d20" />
            提交退款审批
          </Space>
        }
        open={riskTargetIds.length > 0}
        closable={{ 'aria-label': '关闭退款审批对话框' }}
        okText="提交审批"
        cancelText="返回检查"
        okButtonProps={{
          danger: true,
          disabled: riskConfirmText !== '提交审批',
        }}
        onOk={confirmRiskApproval}
        onCancel={() => {
          setRiskTargetIds([])
          setRiskConfirmText('')
        }}
      >
        <Alert
          type="error"
          showIcon
          title={`将 ${riskTargetIds.length} 笔订单送入退款审批`}
          description="此步骤不会直接退款，但会创建高风险审批记录。提交后不能在当前列表撤销，审批人仍可在资金执行前驳回。"
        />
        <label className="oo-modal-field">
          <span>输入“提交审批”以确认</span>
          <Input
            value={riskConfirmText}
            placeholder="提交审批"
            aria-label="退款审批确认文字"
            onCompositionStart={() => {
              composingRef.current = true
            }}
            onCompositionEnd={() => {
              composingRef.current = false
            }}
            onChange={(event) => setRiskConfirmText(event.target.value)}
            onPressEnter={(event) => {
              if (composingRef.current || isImeEvent(event)) {
                event.preventDefault()
              }
            }}
          />
        </label>
      </Modal>
    </section>
  )
}

export default OrderOperationsScenario
