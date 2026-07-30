export type DataMode = 'normal' | 'loading' | 'partial' | 'error' | 'empty'

export type AiReviewPhase = 'idle' | 'loading' | 'ready' | 'adopted'

export interface TrendPoint {
  month: string
  current: number
  previous: number
  target: number
}

export interface DimensionBreakdown {
  key: string
  name: string
  nrr: number
  change: number
  arr: number
  accounts: number
  contribution: number
  note: string
}

export type RiskLevel = '高风险' | '需关注' | '健康'

export interface RiskAccount {
  id: string
  company: string
  industry: string
  region: string
  segment: string
  module: string
  arr: number
  nrr: number
  usageChange: number
  adoption: number
  tickets: number
  renewalDate: string
  owner: string
  contact: string
  risk: RiskLevel
  reason: string
  evidence: string[]
}

export interface FollowUpResult {
  created: RiskAccount[]
  excluded: Array<{
    account: RiskAccount
    reason: string
  }>
}
