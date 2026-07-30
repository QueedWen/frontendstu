import {
  Alert,
  Avatar,
  Badge,
  Button,
  Drawer,
  Empty,
  Grid,
  Input,
  Select,
  Segmented,
  Space,
  Spin,
  Tag,
  Timeline,
  Tooltip,
} from 'antd'
import {
  Bubble,
  Sender,
  Sources,
  ThoughtChain,
  type BubbleItemType,
  type ThoughtChainItemType,
} from '@ant-design/x'
import {
  ArrowLeft,
  Bot,
  Check,
  CircleAlert,
  Clock3,
  FileText,
  PanelRightOpen,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

import { useLabMode } from '@/business-lab/core/lab-mode'

import { CHANNELS, SUPPORT_TICKETS, TICKET_STATUSES } from './data'
import type {
  ApprovalState,
  SupportMessage,
  SupportTicket,
  TicketAiState,
  TicketStatus,
} from './types'
import './customer-service.css'

type QueueScope = '全部' | '待处理' | '等待中'

const MONEY_FORMATTER = new Intl.NumberFormat('zh-CN', {
  style: 'currency',
  currency: 'CNY',
  minimumFractionDigits: 2,
})

const STATUS_COLOR: Record<TicketStatus, string> = {
  待接入: 'gold',
  处理中: 'blue',
  待商家: 'purple',
  待用户: 'cyan',
  已升级: 'red',
  已解决: 'green',
}

const CHANNEL_COLOR: Record<SupportTicket['channel'], string> = {
  在线客服: 'blue',
  企业微信: 'green',
  微信小程序: 'cyan',
  淘宝: 'orange',
  抖音: 'magenta',
}

const INITIAL_MESSAGES = Object.fromEntries(
  SUPPORT_TICKETS.map((ticket) => [ticket.id, ticket.messages]),
) as Record<string, SupportMessage[]>

const INITIAL_AI_STATES = Object.fromEntries(
  SUPPORT_TICKETS.map((ticket, index) => [
    ticket.id,
    index === 0
      ? {
          phase: 'ready',
          draft: ticket.aiDraft,
          approval: 'pending',
          failedOnce: false,
          sent: false,
        }
      : {
          phase: 'idle',
          draft: '',
          approval: 'none',
          failedOnce: false,
          sent: false,
        },
  ]),
) as Record<string, TicketAiState>

const INITIAL_STATUSES = Object.fromEntries(
  SUPPORT_TICKETS.map((ticket) => [ticket.id, ticket.status]),
) as Record<string, TicketStatus>

function isWaitingStatus(status: TicketStatus) {
  return status === '待商家' || status === '待用户'
}

function isActionableStatus(status: TicketStatus) {
  return status === '待接入' || status === '处理中' || status === '已升级'
}

function createMessageTime(messageCount: number) {
  const minute = 34 + (messageCount % 20)
  return `14:${String(minute).padStart(2, '0')}`
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="cs-detail-row">
      <span className="cs-detail-label">{label}</span>
      <span className="cs-detail-value">{value}</span>
    </div>
  )
}

function approvalMeta(state: ApprovalState) {
  switch (state) {
    case 'pending':
      return {
        color: 'gold',
        label: '待人工确认',
        title: '发送前需要人工确认',
        description: '请检查金额、到账时效和对用户的承诺，再决定是否执行。',
      }
    case 'running':
      return {
        color: 'processing',
        label: '执行中',
        title: '正在执行已批准操作',
        description: '本地演示正在提交发送动作，请勿重复操作。',
      }
    case 'success':
      return {
        color: 'success',
        label: '执行成功',
        title: '回复已发送',
        description: '执行结果已写入会话记录，用户仍可继续追问。',
      }
    case 'failure':
      return {
        color: 'error',
        label: '执行失败',
        title: '发送未完成',
        description: '模拟通道暂时不可用，草稿已保留，可以安全重试。',
      }
    case 'rejected':
      return {
        color: 'default',
        label: '已拒绝',
        title: '本次建议未执行',
        description: '草稿已保留，你可以修改后重新提交，或重新生成建议。',
      }
    default:
      return {
        color: 'default',
        label: '未开始',
        title: '尚未生成建议',
        description: 'AI 仅在你主动请求时生成本地回复草稿。',
      }
  }
}

function CustomerContext({
  ticket,
  compact = false,
}: {
  ticket: SupportTicket
  compact?: boolean
}) {
  const [activeTab, setActiveTab] = useState<'customer' | 'order'>('customer')

  const customerPanel = (
    <div>
      <section className="cs-context-section">
        <div className="cs-profile">
          <Badge dot={Boolean(ticket.customer.riskLabel)} color="#f04438">
            <Avatar size={42} style={{ background: '#eaf2ff', color: '#175cd3' }}>
              {ticket.customer.name.slice(0, 1)}
            </Avatar>
          </Badge>
          <div>
            <p className="cs-profile-name">{ticket.customer.name}</p>
            <p className="cs-profile-meta">
              {ticket.customer.level} · {ticket.customer.city}
            </p>
          </div>
        </div>
        <div className="cs-detail-list">
          <DetailRow label="手机号" value={ticket.customer.phone} />
          <DetailRow label="注册时间" value={ticket.customer.joinedAt} />
          <DetailRow
            label="累计消费"
            value={MONEY_FORMATTER.format(ticket.customer.totalSpent)}
          />
          <DetailRow label="服务记录" value={`${ticket.customer.serviceCount} 次`} />
          <DetailRow label="当前归属" value={ticket.assignee} />
        </div>
      </section>

      <section className="cs-context-section">
        <div className="cs-context-section-title">
          <h3>本次诉求</h3>
          {ticket.priority === '紧急' && <Tag color="red">紧急</Tag>}
        </div>
        <p className="cs-summary">{ticket.summary}</p>
        <Space size={[4, 6]} wrap style={{ marginTop: 12 }}>
          {ticket.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </Space>
        {ticket.customer.riskLabel && (
          <Alert
            style={{ marginTop: 12 }}
            type="warning"
            showIcon
            title={ticket.customer.riskLabel}
          />
        )}
      </section>
    </div>
  )

  const orderPanel = (
    <div>
      <section className="cs-context-section">
        <div className="cs-order-card">
          <div className="cs-order-heading">
            <div>
              <h3>{ticket.order.product}</h3>
              <p>{ticket.order.id}</p>
            </div>
            <span className="cs-order-amount">
              {MONEY_FORMATTER.format(ticket.order.amount)}
            </span>
          </div>
          <div className="cs-order-divider" />
          <div className="cs-detail-list">
            <DetailRow label="下单时间" value={`${ticket.order.placedAt}（北京时间）`} />
            <DetailRow label="支付时间" value={`${ticket.order.paidAt}（北京时间）`} />
            <DetailRow label="配送状态" value={ticket.order.logistics} />
            <DetailRow label="收货地址" value={ticket.order.address} />
            <DetailRow label="售后状态" value={ticket.order.afterSaleStatus} />
          </div>
        </div>
      </section>

      <section className="cs-context-section">
        <div className="cs-context-section-title">
          <h3>订单节点</h3>
          <Tag variant="filled">北京时间</Tag>
        </div>
        <Timeline
          items={[
            {
              color: 'green',
              content: `已支付 · ${ticket.order.paidAt}`,
            },
            {
              color: 'blue',
              content: ticket.order.logistics,
            },
            {
              color: 'gray',
              content: ticket.order.afterSaleStatus,
            },
          ]}
        />
      </section>
    </div>
  )

  return (
    <>
      {!compact && (
        <header className="cs-context-header">
          <div className="cs-context-title-row">
            <h2>客户与订单</h2>
            <Tooltip title="信息已脱敏">
              <ShieldCheck size={16} color="#667085" aria-label="信息已脱敏" />
            </Tooltip>
          </div>
          <p className="cs-queue-subtitle">决策所需信息保持在当前任务旁</p>
        </header>
      )}
      <div className="cs-context-scroll">
        <div className="cs-context-tabs">
          <Segmented
            block
            value={activeTab}
            onChange={(value) => setActiveTab(value as 'customer' | 'order')}
            options={[
              {
                label: (
                  <span>
                    <UserRound size={13} style={{ marginRight: 5, verticalAlign: -2 }} />
                    客户资料
                  </span>
                ),
                value: 'customer',
              },
              {
                label: (
                  <span>
                    <FileText size={13} style={{ marginRight: 5, verticalAlign: -2 }} />
                    关联订单
                  </span>
                ),
                value: 'order',
              },
            ]}
          />
        </div>
        {activeTab === 'customer' ? customerPanel : orderPanel}
      </div>
    </>
  )
}

export interface CustomerServiceScenarioProps {
  /**
   * 用于独立预览或测试；省略时跟随 LabShell 的学习模式。
   */
  learningMode?: boolean
}

export function CustomerServiceScenario({
  learningMode,
}: CustomerServiceScenarioProps) {
  const { isLearning } = useLabMode()
  const screens = Grid.useBreakpoint()
  const resolvedLearningMode = learningMode ?? isLearning
  const isMobile = screens.md === false
  const hasInlineContext = Boolean(screens.xl)

  const [selectedId, setSelectedId] = useState(SUPPORT_TICKETS[0].id)
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState<QueueScope>('全部')
  const [channel, setChannel] = useState<string>('全部渠道')
  const [statuses, setStatuses] =
    useState<Record<string, TicketStatus>>(INITIAL_STATUSES)
  const [messagesByTicket, setMessagesByTicket] =
    useState<Record<string, SupportMessage[]>>(INITIAL_MESSAGES)
  const [aiStates, setAiStates] =
    useState<Record<string, TicketAiState>>(INITIAL_AI_STATES)
  const [composerValue, setComposerValue] = useState('')
  const [activeSourceKey, setActiveSourceKey] = useState<string>()
  const [contextOpen, setContextOpen] = useState(false)
  const [mobileConversationOpen, setMobileConversationOpen] = useState(false)
  const isComposingRef = useRef(false)
  const timerIds = useRef<number[]>([])

  useEffect(
    () => () => {
      timerIds.current.forEach((timerId) => window.clearTimeout(timerId))
    },
    [],
  )

  const ticketsWithStatus = useMemo(
    () =>
      SUPPORT_TICKETS.map((ticket) => ({
        ...ticket,
        status: statuses[ticket.id] ?? ticket.status,
      })),
    [statuses],
  )

  const selectedTicket =
    ticketsWithStatus.find((ticket) => ticket.id === selectedId) ??
    ticketsWithStatus[0]
  const selectedMessages = messagesByTicket[selectedTicket.id] ?? []
  const selectedAi = aiStates[selectedTicket.id]

  const filteredTickets = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('zh-CN')
    return ticketsWithStatus.filter((ticket) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [
          ticket.customer.name,
          ticket.customer.phone,
          ticket.subject,
          ticket.id,
          ticket.order.id,
          ticket.lastMessage,
        ]
          .join(' ')
          .toLocaleLowerCase('zh-CN')
          .includes(normalizedQuery)
      const matchesChannel =
        channel === '全部渠道' || ticket.channel === channel
      const matchesScope =
        scope === '全部' ||
        (scope === '待处理' && isActionableStatus(ticket.status)) ||
        (scope === '等待中' && isWaitingStatus(ticket.status))
      return matchesQuery && matchesChannel && matchesScope
    })
  }, [channel, query, scope, ticketsWithStatus])

  const schedule = (callback: () => void, delay: number) => {
    const timerId = window.setTimeout(callback, delay)
    timerIds.current.push(timerId)
  }

  const selectTicket = (ticketId: string) => {
    setSelectedId(ticketId)
    setComposerValue('')
    setActiveSourceKey(undefined)
    setMobileConversationOpen(true)
  }

  const updateSelectedAi = (
    updater: (current: TicketAiState) => TicketAiState,
  ) => {
    setAiStates((current) => ({
      ...current,
      [selectedTicket.id]: updater(current[selectedTicket.id]),
    }))
  }

  const generateDraft = () => {
    const ticketId = selectedTicket.id
    setActiveSourceKey(undefined)
    setAiStates((current) => ({
      ...current,
      [ticketId]: {
        ...current[ticketId],
        phase: 'generating',
        draft: '',
        approval: 'none',
        sent: false,
      },
    }))

    schedule(() => {
      setAiStates((current) => ({
        ...current,
        [ticketId]: {
          ...current[ticketId],
          phase: 'ready',
          draft: SUPPORT_TICKETS.find((ticket) => ticket.id === ticketId)?.aiDraft ?? '',
          approval: 'pending',
        },
      }))
    }, 850)
  }

  const appendAgentMessage = (ticketId: string, content: string, key: string) => {
    setMessagesByTicket((current) => {
      const messages = current[ticketId] ?? []
      if (messages.some((message) => message.key === key)) return current
      return {
        ...current,
        [ticketId]: [
          ...messages,
          {
            key,
            author: 'agent',
            content,
            time: createMessageTime(messages.length),
          },
        ],
      }
    })
  }

  const approveDraft = (forceSuccess = false) => {
    const ticketId = selectedTicket.id
    const draft = selectedAi.draft
    const shouldFail =
      Boolean(selectedTicket.firstApprovalFails) &&
      !selectedAi.failedOnce &&
      !forceSuccess

    setAiStates((current) => ({
      ...current,
      [ticketId]: {
        ...current[ticketId],
        approval: 'running',
      },
    }))

    schedule(() => {
      if (shouldFail) {
        setAiStates((current) => ({
          ...current,
          [ticketId]: {
            ...current[ticketId],
            approval: 'failure',
            failedOnce: true,
          },
        }))
        return
      }

      setAiStates((current) => ({
        ...current,
        [ticketId]: {
          ...current[ticketId],
          approval: 'success',
          sent: true,
        },
      }))
      setStatuses((current) => ({ ...current, [ticketId]: '待用户' }))
      appendAgentMessage(ticketId, draft, `ai-approved-${ticketId}`)
    }, 900)
  }

  const rejectDraft = () => {
    updateSelectedAi((current) => ({ ...current, approval: 'rejected' }))
  }

  const submitManualMessage = (message: string) => {
    if (isComposingRef.current || !message.trim()) return
    appendAgentMessage(
      selectedTicket.id,
      message.trim(),
      `manual-${selectedTicket.id}-${selectedMessages.length}`,
    )
    setStatuses((current) => ({
      ...current,
      [selectedTicket.id]: '待用户',
    }))
    setComposerValue('')
  }

  const bubbleItems: BubbleItemType[] = selectedMessages.map((message) => ({
    key: message.key,
    role: message.author,
    content: message.content,
    header: (
      <span className="cs-message-header">
        {message.author === 'customer'
          ? `${selectedTicket.customer.name} · ${message.time}`
          : message.author === 'agent'
            ? `客服 ${selectedTicket.assignee} · ${message.time}`
            : message.time}
      </span>
    ),
    avatar:
      message.author === 'customer' ? (
        <Avatar size={30} style={{ background: '#f2f4f7', color: '#475467' }}>
          {selectedTicket.customer.name.slice(0, 1)}
        </Avatar>
      ) : message.author === 'agent' ? (
        <Avatar
          size={30}
          icon={<UserRound size={15} />}
          style={{ background: '#1677ff' }}
        />
      ) : undefined,
  }))

  const processingItems: ThoughtChainItemType[] =
    selectedAi.phase === 'generating'
      ? [
          {
            key: 'context',
            title: '读取当前工单',
            description: '订单、会话与用户诉求',
            status: 'success',
          },
          {
            key: 'knowledge',
            title: '匹配业务规则',
            description: `${selectedTicket.sources.length} 条本地依据`,
            status: 'success',
          },
          {
            key: 'draft',
            title: '生成回复建议',
            description: '检查金额与承诺边界',
            status: 'loading',
          },
        ]
      : [
          {
            key: 'context',
            title: '读取当前工单',
            description: '已限定在当前会话与订单',
            status: 'success',
          },
          {
            key: 'knowledge',
            title: '匹配业务规则',
            description: `采用 ${selectedTicket.sources.length} 条本地依据`,
            status: 'success',
          },
          {
            key: 'draft',
            title: '生成回复建议',
            description: '等待人工确认后执行',
            status: 'success',
          },
        ]

  const activeSource =
    selectedTicket.sources.find((source) => source.key === activeSourceKey) ??
    selectedTicket.sources[0]

  const approval = approvalMeta(selectedAi.approval)

  const renderAiWorkspace = () => {
    if (selectedAi.phase === 'idle') {
      return (
        <div className="cs-ai-workspace">
          <div className="cs-ai-idle">
            <div>
              <p className="cs-ai-idle-title">让 AI 基于当前业务上下文起草回复</p>
              <p className="cs-ai-idle-desc">
                仅使用页面内的模拟订单与知识库，不连接真实模型或网络。
              </p>
            </div>
            <Button type="primary" icon={<Sparkles size={14} />} onClick={generateDraft}>
              生成回复草稿
            </Button>
          </div>
        </div>
      )
    }

    return (
      <div className="cs-ai-workspace" aria-label="AI 回复工作区">
        <div className="cs-ai-panel">
          <div className="cs-ai-panel-head">
            <div className="cs-draft-heading">
              <strong>
                <Bot size={15} style={{ marginRight: 6, verticalAlign: -3 }} />
                AI 回复建议
              </strong>
              <span>本地确定性演示 · 不会自动发送</span>
            </div>
          </div>

          <div className="cs-ai-panel-body">
            <div className="cs-ai-draft">
              {selectedAi.phase === 'generating' ? (
                <div style={{ padding: '24px 0', textAlign: 'center' }}>
                  <Spin size="small" />
                  <p className="cs-ai-idle-desc">正在组合业务依据与回复草稿…</p>
                </div>
              ) : (
                <>
                  <Input.TextArea
                    aria-label="可编辑的 AI 回复草稿"
                    value={selectedAi.draft}
                    autoSize={{ minRows: 5, maxRows: 9 }}
                    onChange={(event) =>
                      updateSelectedAi((current) => ({
                        ...current,
                        draft: event.target.value,
                        approval:
                          current.approval === 'success' ? 'pending' : current.approval,
                      }))
                    }
                  />
                  <div className="cs-source-block">
                    <p className="cs-source-title">采用依据</p>
                    <Sources
                      title={`${selectedTicket.sources.length} 条知识与业务依据`}
                      items={selectedTicket.sources.map((source) => ({
                        key: source.key,
                        title: source.title,
                        description: source.description,
                      }))}
                      activeKey={activeSource.key}
                      defaultExpanded
                      onClick={(source) => setActiveSourceKey(String(source.key))}
                    />
                    <div className="cs-source-excerpt" aria-live="polite">
                      <strong>{activeSource.title}：</strong>
                      {activeSource.excerpt}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="cs-ai-progress">
              <h3>处理进度</h3>
              <ThoughtChain items={processingItems} line="solid" />
              <p className="cs-process-note">
                此处只展示可验证的处理节点，不展示模型内部推理过程。
              </p>
            </div>
          </div>

          {selectedAi.phase === 'ready' && (
            <div className="cs-approval" aria-live="polite">
              <div className="cs-approval-row">
                <div className="cs-approval-copy">
                  <strong>
                    <Tag color={approval.color} variant="filled">
                      {approval.label}
                    </Tag>
                    {approval.title}
                  </strong>
                  <p>{approval.description}</p>
                </div>
                <div className="cs-approval-actions">
                  {selectedAi.approval === 'pending' && (
                    <>
                      <Button icon={<X size={13} />} onClick={rejectDraft}>
                        拒绝
                      </Button>
                      <Button
                        type="primary"
                        icon={<Check size={13} />}
                        disabled={!selectedAi.draft.trim()}
                        onClick={() => approveDraft()}
                      >
                        确认并发送
                      </Button>
                    </>
                  )}
                  {selectedAi.approval === 'running' && (
                    <Button loading disabled>
                      正在执行
                    </Button>
                  )}
                  {selectedAi.approval === 'failure' && (
                    <Button
                      type="primary"
                      icon={<RefreshCw size={13} />}
                      onClick={() => approveDraft(true)}
                    >
                      重试发送
                    </Button>
                  )}
                  {selectedAi.approval === 'rejected' && (
                    <Button icon={<RefreshCw size={13} />} onClick={generateDraft}>
                      重新生成
                    </Button>
                  )}
                  {selectedAi.approval === 'success' && (
                    <Button
                      icon={<Sparkles size={13} />}
                      onClick={generateDraft}
                    >
                      生成新建议
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <section
      className="customer-service-scenario"
      data-testid="customer-service-scenario"
      data-learning-mode={resolvedLearningMode ? 'true' : 'false'}
      aria-label="中文智能客服协作工作台"
    >
      <div className="cs-workbench-grid">
        <aside
          className={`cs-pane cs-queue-pane ${
            isMobile && mobileConversationOpen ? 'cs-mobile-hidden' : ''
          }`}
          aria-label="工单队列"
        >
          {resolvedLearningMode && (
            <span className="cs-learning-badge">1 · 对象列表 / 定位</span>
          )}
          <header className="cs-queue-header">
            <div className="cs-queue-title-row">
              <div>
                <h2 className="cs-queue-title">客户服务</h2>
                <p className="cs-queue-subtitle">
                  {filteredTickets.length} 个会话 · 2026-07-29 北京时间
                </p>
              </div>
              <Badge
                count={ticketsWithStatus.reduce(
                  (total, ticket) => total + ticket.unread,
                  0,
                )}
                overflowCount={99}
              >
                <Avatar
                  size={32}
                  icon={<UserRound size={15} />}
                  style={{ background: '#101828' }}
                />
              </Badge>
            </div>
            <div className="cs-queue-filters">
              <Input.Search
                allowClear
                value={query}
                aria-label="搜索工单"
                placeholder="搜索客户、订单或问题"
                enterButton={<Search aria-label="执行搜索" size={14} />}
                onChange={(event) => setQuery(event.target.value)}
              />
              <div className="cs-filter-row">
                <Segmented
                  block
                  size="small"
                  value={scope}
                  options={[
                    { label: '全部', value: '全部' },
                    { label: '处理', value: '待处理' },
                    { label: '等待', value: '等待中' },
                  ]}
                  onChange={(value) => setScope(value as QueueScope)}
                />
                <Select
                  size="small"
                  value={channel}
                  aria-label="筛选渠道"
                  onChange={setChannel}
                  options={[
                    { label: '全部渠道', value: '全部渠道' },
                    ...CHANNELS.map((item) => ({ label: item, value: item })),
                  ]}
                />
              </div>
            </div>
          </header>

          <div className="cs-ticket-list">
            {filteredTickets.length > 0 ? (
              <div role="list">
                {filteredTickets.map((ticket) => (
                  <div className="cs-ticket-item" role="listitem" key={ticket.id}>
                    <button
                      type="button"
                      className={`cs-ticket-button ${
                        selectedTicket.id === ticket.id ? 'is-active' : ''
                      }`}
                      aria-current={selectedTicket.id === ticket.id ? 'true' : undefined}
                      onClick={() => selectTicket(ticket.id)}
                    >
                      <div className="cs-ticket-primary">
                        <Badge dot={ticket.unread > 0} color="#1677ff">
                          <Avatar
                            size={30}
                            style={{ background: '#f2f4f7', color: '#475467' }}
                          >
                            {ticket.customer.name.slice(0, 1)}
                          </Avatar>
                        </Badge>
                        <span className="cs-ticket-customer">
                          {ticket.customer.name}
                        </span>
                        <span className="cs-ticket-time">{ticket.updatedAt}</span>
                      </div>
                      <div className="cs-ticket-subject">{ticket.subject}</div>
                      <div className="cs-ticket-preview">{ticket.lastMessage}</div>
                      <div className="cs-ticket-meta">
                        <Space size={4}>
                          <Tag
                            variant="filled"
                            color={CHANNEL_COLOR[ticket.channel]}
                            style={{ marginInlineEnd: 0 }}
                          >
                            {ticket.channel}
                          </Tag>
                          <Tag
                            variant="filled"
                            color={STATUS_COLOR[ticket.status]}
                            style={{ marginInlineEnd: 0 }}
                          >
                            {ticket.status}
                          </Tag>
                        </Space>
                        {ticket.waitingMinutes > 0 && (
                          <span className="cs-waiting">
                            <Clock3 size={11} style={{ marginRight: 3, verticalAlign: -2 }} />
                            等待 {ticket.waitingMinutes} 分
                          </span>
                        )}
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="cs-queue-empty">
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description="没有符合条件的工单"
                >
                  <Button
                    size="small"
                    onClick={() => {
                      setQuery('')
                      setScope('全部')
                      setChannel('全部渠道')
                    }}
                  >
                    清除筛选
                  </Button>
                </Empty>
              </div>
            )}
          </div>
        </aside>

        <section
          className={`cs-pane cs-conversation-pane ${
            isMobile && !mobileConversationOpen ? 'cs-mobile-hidden' : ''
          }`}
          aria-label="当前客户会话"
        >
          {resolvedLearningMode && (
            <span className="cs-learning-badge">2 · 主任务 / 连续处理</span>
          )}
          <header className="cs-conversation-header">
            <div className="cs-conversation-title-row">
              {isMobile && (
                <Button
                  type="text"
                  aria-label="返回工单队列"
                  icon={<ArrowLeft size={17} />}
                  onClick={() => setMobileConversationOpen(false)}
                />
              )}
              <Avatar
                size={36}
                style={{ background: '#eaf2ff', color: '#175cd3' }}
              >
                {selectedTicket.customer.name.slice(0, 1)}
              </Avatar>
              <div className="cs-conversation-title">
                <h2>{selectedTicket.customer.name}</h2>
                <p>
                  {selectedTicket.channel} · {selectedTicket.id} · 更新于{' '}
                  {selectedTicket.updatedAt}
                </p>
              </div>
            </div>
            <div className="cs-conversation-actions">
              <Select
                className="cs-status-select"
                size="small"
                value={selectedTicket.status}
                aria-label="更新工单状态"
                onChange={(value: TicketStatus) =>
                  setStatuses((current) => ({
                    ...current,
                    [selectedTicket.id]: value,
                  }))
                }
                options={TICKET_STATUSES.map((status) => ({
                  label: status,
                  value: status,
                }))}
              />
              {!hasInlineContext && (
                <Button
                  type="text"
                  aria-label="查看客户与订单"
                  icon={<PanelRightOpen size={17} />}
                  onClick={() => setContextOpen(true)}
                />
              )}
            </div>
          </header>

          <div className="cs-message-area">
            <Bubble.List
              autoScroll
              items={bubbleItems}
              role={{
                customer: {
                  placement: 'start',
                  variant: 'filled',
                  styles: { content: { maxWidth: 560 } },
                },
                agent: {
                  placement: 'end',
                  variant: 'filled',
                  styles: {
                    content: {
                      maxWidth: 560,
                      background: '#eaf2ff',
                      color: '#102a56',
                    },
                  },
                },
              }}
            />
            {renderAiWorkspace()}
          </div>

          <div
            className="cs-composer"
            onCompositionStartCapture={() => {
              isComposingRef.current = true
            }}
            onCompositionEndCapture={() => {
              isComposingRef.current = false
            }}
          >
            <div className="cs-composer-tools">
              <Button
                size="small"
                type="text"
                icon={<Sparkles size={13} />}
                loading={selectedAi.phase === 'generating'}
                onClick={generateDraft}
              >
                AI 起草
              </Button>
              <span className="cs-composer-hint">
                Enter 发送 · Shift + Enter 换行 · AI 不会自动执行
              </span>
            </div>
            <Sender
              value={composerValue}
              submitType="enter"
              placeholder={`回复 ${selectedTicket.customer.name}…`}
              autoSize={{ minRows: 1, maxRows: 4 }}
              onChange={setComposerValue}
              onSubmit={submitManualMessage}
              suffix={(_, { components: { SendButton } }) => (
                <SendButton aria-label="发送回复" />
              )}
              onKeyDown={(event) => {
                const nativeEvent = event.nativeEvent
                if (
                  event.key === 'Enter' &&
                  (isComposingRef.current ||
                    nativeEvent.isComposing ||
                    nativeEvent.keyCode === 229)
                ) {
                  event.preventDefault()
                  event.stopPropagation()
                  return false
                }
              }}
            />
          </div>
        </section>

        <aside className="cs-pane cs-context-pane" aria-label="客户与订单上下文">
          {resolvedLearningMode && (
            <span className="cs-learning-badge">3 · 上下文 / 就地决策</span>
          )}
          <CustomerContext ticket={selectedTicket} />
        </aside>
      </div>

      <Drawer
        rootClassName="cs-drawer-context"
        title="客户与订单"
        placement="right"
        size="default"
        closable={{
          'aria-label': '关闭客户与订单',
          closeIcon: <X aria-hidden="true" size={18} />,
        }}
        open={contextOpen}
        onClose={() => setContextOpen(false)}
        destroyOnHidden
        extra={
          selectedTicket.priority === '紧急' ? (
            <Tag color="red" icon={<CircleAlert size={12} />}>
              紧急工单
            </Tag>
          ) : undefined
        }
      >
        <CustomerContext ticket={selectedTicket} compact />
      </Drawer>
    </section>
  )
}

export default CustomerServiceScenario
