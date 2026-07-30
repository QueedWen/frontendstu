export type BusinessLabScenarioStatus = 'available' | 'planned'

export type BusinessLabViewport = 'desktop' | 'tablet' | 'mobile'

export interface BusinessLabResponsiveStrategy {
  desktop: string
  tablet: string
  mobile: string
}

export interface BusinessLabLayoutModel {
  name: string
  zones: string[]
}

export interface BusinessLabSourceStrategy {
  label: string
  summary: string
}

export interface BusinessLabScenario {
  id: string
  slug: string
  path: string
  status: BusinessLabScenarioStatus
  category: string
  title: string
  subtitle: string
  summary: string
  userRole: string
  primaryTask: string
  businessOutcome: string
  layoutModel: BusinessLabLayoutModel
  learningPoints: string[]
  responsive: BusinessLabResponsiveStrategy
  sourceStrategy: BusinessLabSourceStrategy
}

export const BUSINESS_LAB_SCENARIOS: readonly BusinessLabScenario[] = [
  {
    id: 'customer-service-workbench',
    slug: 'customer-service-workbench',
    path: '/business-lab/customer-service-workbench',
    status: 'available',
    category: '电商售后',
    title: '智能客服协作台',
    subtitle: '让队列、会话与业务上下文保持在同一任务流中',
    summary:
      '面向中文电商售后场景，客服可以快速判断工单优先级、核对订单依据，并在人工确认后发送 AI 回复草稿。',
    userRole: '一线客服、值班主管',
    primaryTask: '在不离开当前会话的情况下，处理高优先级退款与物流异常工单。',
    businessOutcome: '缩短首次响应时间，同时保留客服对关键回复与业务动作的最终控制权。',
    layoutModel: {
      name: '队列—会话—业务上下文',
      zones: ['会话队列', '沟通主区', '订单与 AI 上下文'],
    },
    learningPoints: ['列表—详情布局', '渐进披露', 'AI 人工确认', '响应式任务连续性'],
    responsive: {
      desktop: '三栏并行，持续保留业务上下文',
      tablet: '聚焦会话，上下文按需展开',
      mobile: '队列与会话逐层进入，保留任务位置',
    },
    sourceStrategy: {
      label: '开源代码 · 中文业务化',
      summary: '优先复用成熟开源布局与交互，仅对业务语言、数据和关键流程做最小调整。',
    },
  },
  {
    id: 'order-operations-workbench',
    slug: 'order-operations-workbench',
    path: '/business-lab/order-operations-workbench',
    status: 'available',
    category: '电商运营',
    title: '订单运营工作台',
    subtitle: '让筛选、批量决策与风险确认保持在同一数据任务流中',
    summary:
      '面向中文电商订单运营场景，运营人员可以识别履约异常、组织批量处理，并在执行高风险动作前核对影响范围与业务依据。',
    userRole: '订单运营、售后主管',
    primaryTask: '从大量订单中定位履约异常，完成可审计的批量标记、改派或退款处理。',
    businessOutcome: '提升异常订单处理效率，同时降低误选订单、越权承诺和不可逆批量操作的风险。',
    layoutModel: {
      name: '视图与筛选—订单列表—上下文动作',
      zones: ['任务视图', '订单工作区', '详情与批量决策'],
    },
    learningPoints: ['数据密度分层', '批量操作状态', '风险确认与撤销', 'AI 建议的人机边界'],
    responsive: {
      desktop: '高密度数据网格与详情抽屉并行',
      tablet: '保留关键列，筛选与详情按需展开',
      mobile: '订单卡片列表与底部任务操作',
    },
    sourceStrategy: {
      label: '开源组件 · 运营业务化',
      summary: '使用兼容当前技术栈的公开组件 API，参考成熟后台任务模型并保留可审计来源。',
    },
  },
  {
    id: 'saas-analytics-workbench',
    slug: 'saas-analytics-workbench',
    path: '/business-lab/saas-analytics-workbench',
    status: 'available',
    category: 'B2B SaaS',
    title: '客户续费诊断台',
    subtitle: '从经营异常下钻到账户证据，再形成可审核的客户成功行动',
    summary:
      '面向中文 B2B SaaS 客户成功场景，运营负责人可以发现 NRR 与续费异常，沿客户规模、区域和产品模块下钻，并基于账户证据创建待确认行动。',
    userRole: '客户成功运营、续费负责人',
    primaryTask: '解释 NRR 低于目标的主要驱动因素，找到受影响账户，并形成可由负责人审核的客户成功行动。',
    businessOutcome: '缩短续费异常的诊断周期，同时避免错误归因、口径混用和未经确认的客户动作。',
    layoutModel: {
      name: '信号—证据—账户—行动',
      zones: ['经营信号与口径', '驱动下钻与对比', '账户明细与行动确认'],
    },
    learningPoints: ['指标口径与时间基线', 'Cross-filter 与诊断路径', 'Focus + Context', 'AI 证据边界与人工确认'],
    responsive: {
      desktop: '指标上下文、驱动分析和账户行动保持连续',
      tablet: '图表纵向排列，账户详情按需展开',
      mobile: '单指标诊断、排行式下钻和账户卡片逐层进入',
    },
    sourceStrategy: {
      label: '开源图表 · 分析任务化',
      summary: '复用现有图表与组件公开 API，参考成熟开源分析产品的下钻模型并记录采用边界。',
    },
  },
]

export const BUSINESS_LAB_ROADMAP = [
  '内容创作与 AI 审核',
] as const

export function getBusinessLabScenario(slug: string) {
  return BUSINESS_LAB_SCENARIOS.find((scenario) => scenario.slug === slug)
}
