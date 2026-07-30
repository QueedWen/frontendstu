export type OrderChannel = '微信小程序' | '淘宝' | '抖音' | '京东' | '品牌官网'

export type OrderStatus =
  | '待发货'
  | '已发货'
  | '已完成'
  | '退款审批中'
  | '已关闭'

export type FulfillmentStatus =
  | '正常'
  | '即将超时'
  | '履约异常'
  | '售后处理中'
  | '待人工复核'

export type RiskLevel = '高' | '中' | '低' | '正常'

export type Warehouse = '华东仓' | '华北仓' | '华南仓' | '西南仓'

export interface OrderItem {
  name: string
  specification: string
  quantity: number
}

export interface LogisticsNode {
  key: string
  title: string
  description: string
  time: string
  status: 'finish' | 'process' | 'wait' | 'error'
}

export interface OrderRecord {
  id: string
  customerName: string
  maskedPhone: string
  customerTier: string
  city: string
  channel: OrderChannel
  items: OrderItem[]
  amount: number
  orderStatus: OrderStatus
  fulfillmentStatus: FulfillmentStatus
  warehouse: Warehouse
  riskLevel: RiskLevel
  riskReason: string
  riskScore: number
  paymentAt: string
  promisedAt: string
  owner: string
  address: string
  paymentMethod: string
  logisticsNo: string
  tags: string[]
  logistics: LogisticsNode[]
  aiCause: string
  aiRecommendation: string
  aiConfidence: number
}

export type DataMode = 'normal' | 'loading' | 'partial' | 'error' | 'empty'

export type AiReviewPhase =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'approved'
  | 'rejected'

export interface OrderFilters {
  channel: '全部渠道' | OrderChannel
  orderStatus: '全部订单状态' | OrderStatus
  fulfillmentStatus: '全部履约状态' | FulfillmentStatus
  riskLevel: '全部风险' | RiskLevel
  warehouse: '全部仓库' | Warehouse
}

export interface SavedOrderView {
  key: string
  name: string
  description: string
  filters: OrderFilters
  builtIn?: boolean
}

export interface UndoNotice {
  label: string
  before: OrderRecord[]
}

export interface AssignmentResult {
  assignedIds: string[]
  failedIds: string[]
  owner: string
}
