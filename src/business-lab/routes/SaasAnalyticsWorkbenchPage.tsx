import { getBusinessLabScenario } from '../catalog'
import { LabShell } from '../core'
import SaasAnalyticsScenario from '../scenarios/saas-analytics'

function requireSaasAnalyticsScenario() {
  const scenario = getBusinessLabScenario('saas-analytics-workbench')
  if (!scenario) {
    throw new Error('缺少中文客户续费诊断台场景配置')
  }
  return scenario
}

const scenario = requireSaasAnalyticsScenario()

export default function SaasAnalyticsWorkbenchPage() {
  return (
    <LabShell scenario={scenario}>
      <SaasAnalyticsScenario />
    </LabShell>
  )
}
