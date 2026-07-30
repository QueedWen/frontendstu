import { lazy, Suspense } from 'react'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { Routes, Route } from 'react-router'
import Home from './pages/Home'

const BusinessLabIndex = lazy(
  () => import('./business-lab/pages/BusinessLabIndex'),
)
const CustomerServiceWorkbenchPage = lazy(
  () => import('./business-lab/routes/CustomerServiceWorkbenchPage'),
)
const OrderOperationsWorkbenchPage = lazy(
  () => import('./business-lab/routes/OrderOperationsWorkbenchPage'),
)
const SaasAnalyticsWorkbenchPage = lazy(
  () => import('./business-lab/routes/SaasAnalyticsWorkbenchPage'),
)

export default function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/business-lab"
          element={
            <Suspense fallback={<PageLoading />}>
              <BusinessLabIndex />
            </Suspense>
          }
        />
        <Route
          path="/business-lab/customer-service-workbench"
          element={
            <Suspense fallback={<PageLoading />}>
              <CustomerServiceWorkbenchPage />
            </Suspense>
          }
        />
        <Route
          path="/business-lab/order-operations-workbench"
          element={
            <Suspense fallback={<PageLoading />}>
              <OrderOperationsWorkbenchPage />
            </Suspense>
          }
        />
        <Route
          path="/business-lab/saas-analytics-workbench"
          element={
            <Suspense fallback={<PageLoading />}>
              <SaasAnalyticsWorkbenchPage />
            </Suspense>
          }
        />
      </Routes>
    </ConfigProvider>
  )
}

function PageLoading() {
  return (
    <div className="grid min-h-screen place-items-center bg-stone-50 px-6 text-center">
      <div>
        <span className="mx-auto block h-8 w-8 animate-pulse rounded-xl bg-zinc-200" />
        <p className="mt-3 text-sm text-zinc-500">正在进入业务设计实验室…</p>
      </div>
    </div>
  )
}
