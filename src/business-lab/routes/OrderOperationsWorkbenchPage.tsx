import { getBusinessLabScenario } from '../catalog'
import { LabShell } from '../core'
import OrderOperationsScenario from '../scenarios/order-operations'

function requireOrderOperationsScenario() {
  const scenario = getBusinessLabScenario('order-operations-workbench')
  if (!scenario) {
    throw new Error('缺少中文订单运营工作台场景配置')
  }
  return scenario
}

const scenario = requireOrderOperationsScenario()

export default function OrderOperationsWorkbenchPage() {
  return (
    <LabShell scenario={scenario}>
      <OrderOperationsScenario />
    </LabShell>
  )
}
