export type SupportChannel = '在线客服' | '企业微信' | '微信小程序' | '淘宝' | '抖音'

export type TicketStatus = '待接入' | '处理中' | '待商家' | '待用户' | '已升级' | '已解决'

export type TicketPriority = '普通' | '紧急'

export type MessageAuthor = 'customer' | 'agent' | 'system'

export interface SupportMessage {
  key: string
  author: MessageAuthor
  content: string
  time: string
}

export interface KnowledgeSource {
  key: string
  title: string
  description: string
  excerpt: string
}

export interface CustomerProfile {
  name: string
  level: string
  phone: string
  city: string
  joinedAt: string
  totalSpent: number
  serviceCount: number
  riskLabel?: string
}

export interface OrderProfile {
  id: string
  product: string
  amount: number
  placedAt: string
  paidAt: string
  logistics: string
  address: string
  afterSaleStatus: string
}

export interface SupportTicket {
  id: string
  customer: CustomerProfile
  channel: SupportChannel
  status: TicketStatus
  priority: TicketPriority
  subject: string
  summary: string
  lastMessage: string
  updatedAt: string
  waitingMinutes: number
  unread: number
  assignee: string
  tags: string[]
  messages: SupportMessage[]
  order: OrderProfile
  aiDraft: string
  sources: KnowledgeSource[]
  firstApprovalFails?: boolean
}

export type AiPhase = 'idle' | 'generating' | 'ready'

export type ApprovalState =
  | 'none'
  | 'pending'
  | 'running'
  | 'success'
  | 'failure'
  | 'rejected'

export interface TicketAiState {
  phase: AiPhase
  draft: string
  approval: ApprovalState
  failedOnce: boolean
  sent: boolean
}
