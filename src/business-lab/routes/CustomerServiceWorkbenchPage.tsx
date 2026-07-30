import { getBusinessLabScenario } from '../catalog'
import { LabShell } from '../core'
import CustomerServiceScenario from '../scenarios/customer-service'

function requireCustomerServiceScenario() {
  const scenario = getBusinessLabScenario('customer-service-workbench')
  if (!scenario) {
    throw new Error('缺少中文智能客服协作台场景配置')
  }
  return scenario
}

const scenario = requireCustomerServiceScenario()

export default function CustomerServiceWorkbenchPage() {
  return (
    <LabShell scenario={scenario}>
      <CustomerServiceScenario />
    </LabShell>
  )
}
