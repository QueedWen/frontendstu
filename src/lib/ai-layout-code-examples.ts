export const KNOWLEDGE_GOVERNANCE_CODE_EXAMPLE = `import { useState } from "react"
import { Bubble, Conversations, Sender, Sources } from "@ant-design/x"

const knowledgeSources = [
  {
    key: "travel",
    title: "员工差旅制度 2026",
    description: "已索引 · 全员可见",
    excerpt: "单次住宿超过 600 元时，需要直属负责人补充审批。",
  },
  {
    key: "security",
    title: "信息安全响应手册",
    description: "解析失败 · 仅 IT 可见",
    excerpt: "该来源尚未完成解析，不能进入正式回答。",
  },
]

export function KnowledgeGovernanceWorkspace() {
  const [activeSource, setActiveSource] = useState("travel")
  const [question, setQuestion] = useState("上海出差住宿超过标准怎么办？")
  const [answer, setAnswer] = useState("需要直属负责人补充审批，并在报销时说明超标原因。")
  const selected = knowledgeSources.find((item) => item.key === activeSource)!

  function testRetrieval(nextQuestion: string) {
    setQuestion(nextQuestion)
    setAnswer("检索测试完成：已命中《员工差旅制度 2026》第 4.2 节。")
  }

  return (
    <section className="grid overflow-hidden rounded-xl border lg:grid-cols-[13rem_minmax(0,1fr)_19rem]">
      <nav aria-label="知识源与测试记录" className="border-b p-3 lg:border-b-0 lg:border-r">
        <Conversations
          activeKey="retrieval-01"
          items={[{ key: "retrieval-01", label: "差旅制度检索测试" }]}
          onActiveChange={() => undefined}
        />
      </nav>

      <main className="min-w-0 border-b p-4 lg:border-b-0 lg:border-r">
        <h3 className="text-sm font-semibold">来源与索引状态</h3>
        <Sources
          title="2 个知识源"
          activeKey={activeSource}
          items={knowledgeSources.map((item) => ({
            key: item.key,
            title: item.title,
            description: item.description,
          }))}
          onClick={(item) => setActiveSource(String(item.key))}
        />
        <p aria-live="polite" className="mt-3 rounded-lg bg-zinc-50 p-3 text-sm">
          <strong>{selected.title}：</strong>{selected.excerpt}
        </p>
      </main>

      <aside aria-label="检索验证" className="min-w-0 p-4">
        <Bubble.List
          items={[
            { key: "question", role: "user", content: question },
            { key: "answer", role: "assistant", content: answer },
          ]}
          role={{
            user: { placement: "end" },
            assistant: { placement: "start" },
          }}
        />
        <Sender
          value={question}
          onChange={setQuestion}
          onSubmit={testRetrieval}
          placeholder="输入问题验证召回结果"
        />
      </aside>
    </section>
  )
}`

export const DOCUMENT_VERIFICATION_CODE_EXAMPLE = `import { useState } from "react"

const fields = [
  {
    id: "supplier",
    label: "供应商名称",
    value: "上海云帆科技有限公司",
    confidence: 98,
    evidence: "甲方：上海云帆科技有限公司",
  },
  {
    id: "amount",
    label: "合同金额",
    value: "¥ 286,000",
    confidence: 72,
    evidence: "合同含税总额：人民币贰拾捌万陆仟元整",
  },
]

export function DocumentVerificationWorkspace() {
  const [selectedField, setSelectedField] = useState(fields[1].id)
  const [confirmed, setConfirmed] = useState<string[]>([])
  const selected = fields.find((field) => field.id === selectedField)!

  function confirmField(id: string) {
    setConfirmed((current) => current.includes(id) ? current : [...current, id])
  }

  return (
    <section className="grid overflow-hidden rounded-xl border lg:grid-cols-[12rem_minmax(0,1fr)_17rem]">
      <nav aria-label="待核验文档" className="border-b p-3 lg:border-b-0 lg:border-r">
        <button type="button" aria-current="page" className="min-h-11 w-full rounded-lg bg-sky-50 p-3 text-left">
          采购合同-0729.pdf
          <span className="block text-xs">2 个字段待确认</span>
        </button>
      </nav>

      <main aria-label="合同原文 OCR" className="min-w-0 border-b bg-zinc-50 p-5 lg:border-b-0 lg:border-r">
        <p className="text-xs text-zinc-500">第 2 页 · OCR 文本替代</p>
        <article className="mt-4 rounded-lg bg-white p-5 shadow-sm">
          本合同由
          <mark className="mx-1 rounded bg-amber-100 px-1">{selected.evidence}</mark>
          共同确认，服务周期为十二个月。
        </article>
      </main>

      <aside aria-label="结构化字段核验" className="p-4">
        {fields.map((field) => (
          <button
            key={field.id}
            type="button"
            aria-pressed={selectedField === field.id}
            onClick={() => setSelectedField(field.id)}
            className="mb-2 min-h-11 w-full rounded-lg border p-3 text-left"
          >
            <span className="block text-xs">{field.label} · 置信度 {field.confidence}%</span>
            <strong>{field.value}</strong>
          </button>
        ))}
        <button
          type="button"
          onClick={() => confirmField(selected.id)}
          className="min-h-11 w-full rounded-lg bg-sky-600 px-4 text-white"
        >
          {confirmed.includes(selected.id) ? "已人工确认" : "确认当前字段"}
        </button>
        <p aria-live="polite" className="mt-2 text-xs">
          {confirmed.includes(selected.id) ? "人工确认已记录，原始 AI 值仍保留在审计日志中。" : ""}
        </p>
      </aside>
    </section>
  )
}`

export const AGENT_CONTROL_CODE_EXAMPLE = `import { useState } from "react"
import { ThoughtChain } from "@ant-design/x"

const workflow = [
  { key: "collect", title: "读取退款申请", description: "校验订单、金额与用户身份" },
  { key: "policy", title: "匹配退款规则", description: "调用已发布的售后政策" },
  { key: "approve", title: "人工审批退款", description: "高风险写操作必须暂停确认" },
  { key: "writeback", title: "回写业务系统", description: "记录结果与审计事件" },
]

export function AgentRunControlCenter() {
  const [activeNode, setActiveNode] = useState(0)
  const [running, setRunning] = useState(false)
  const [approved, setApproved] = useState(false)

  function runTest() {
    setRunning(true)
    setActiveNode(2)
    setApproved(false)
  }

  function approveRiskAction() {
    setApproved(true)
    setActiveNode(3)
    setRunning(false)
  }

  return (
    <section className="overflow-hidden rounded-xl border">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
        <div>
          <h3 className="font-semibold">售后退款 Agent · 草稿 v3</h3>
          <p className="text-xs text-zinc-500">输入契约 → 能力节点 → 测试运行 → 人工审批 → 发布</p>
        </div>
        <button type="button" onClick={runTest} className="min-h-11 rounded-lg bg-indigo-600 px-4 text-white">
          测试运行
        </button>
      </header>

      <div className="grid lg:grid-cols-[13rem_minmax(0,1fr)_17rem]">
        <nav aria-label="工作流节点" className="border-b p-3 lg:border-b-0 lg:border-r">
          {workflow.map((node, index) => (
            <button
              key={node.key}
              type="button"
              aria-current={activeNode === index ? "step" : undefined}
              onClick={() => setActiveNode(index)}
              className="min-h-11 w-full rounded-lg px-3 text-left"
            >
              {index + 1}. {node.title}
            </button>
          ))}
        </nav>

        <main className="min-w-0 border-b p-4 lg:border-b-0 lg:border-r">
          <h4 className="mb-3 font-medium">可观察运行记录</h4>
          <ThoughtChain
            line="solid"
            items={workflow.map((node, index) => ({
              ...node,
              ...(index < activeNode || approved
                ? { status: "success" as const }
                : index === activeNode && running
                  ? { status: "loading" as const }
                  : {}),
            }))}
          />
          <p className="mt-3 text-xs text-zinc-500">仅展示工具调用与业务事件，不展示模型隐藏推理。</p>
        </main>

        <aside aria-live="polite" className="p-4">
          <p className="text-xs text-zinc-500">当前节点</p>
          <strong>{workflow[activeNode].title}</strong>
          {activeNode === 2 && !approved && (
            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3">
              <p className="text-sm">将退款 ¥ 1,280 写入业务系统，需要人工确认。</p>
              <button type="button" onClick={approveRiskAction} className="mt-3 min-h-11 w-full rounded-lg bg-amber-600 px-4 text-white">
                批准并继续
              </button>
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}`

export const MODEL_EVALUATION_CODE_EXAMPLE = `import { useState } from "react"

const cases = [
  {
    id: "refund",
    label: "退款政策解释",
    prompt: "请解释订单超过七天后的退款处理方式。",
    outputA: "超过七天后，需根据商品状态与售后政策进入人工复核。",
    outputB: "所有订单超过七天后都不能退款。",
  },
  {
    id: "invoice",
    label: "发票补开指引",
    prompt: "如何为企业订单补开发票？",
    outputA: "在订单详情提交抬头和税号，审核后开具。",
    outputB: "请联系客服补开发票。",
  },
]

export function ModelEvaluationWorkbench() {
  const [caseId, setCaseId] = useState(cases[0].id)
  const [winner, setWinner] = useState<"A" | "B" | null>(null)
  const [revealed, setRevealed] = useState(false)
  const activeCase = cases.find((item) => item.id === caseId)!

  function selectCase(id: string) {
    setCaseId(id)
    setWinner(null)
    setRevealed(false)
  }

  return (
    <section className="grid overflow-hidden rounded-xl border lg:grid-cols-[12rem_minmax(0,1fr)_16rem]">
      <nav aria-label="评测用例" className="border-b p-3 lg:border-b-0 lg:border-r">
        {cases.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-current={caseId === item.id ? "page" : undefined}
            onClick={() => selectCase(item.id)}
            className="min-h-11 w-full rounded-lg px-3 text-left"
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main className="min-w-0 border-b p-4 lg:border-b-0 lg:border-r">
        <p className="rounded-lg bg-zinc-50 p-3 text-sm">{activeCase.prompt}</p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {(["A", "B"] as const).map((label) => (
            <article key={label} className="rounded-lg border p-4">
              <p className="text-xs text-zinc-500">盲测输出 {label}</p>
              <p className="mt-3 text-sm">{label === "A" ? activeCase.outputA : activeCase.outputB}</p>
              <button
                type="button"
                aria-pressed={winner === label}
                onClick={() => setWinner(label)}
                className="mt-4 min-h-11 w-full rounded-lg border px-3"
              >
                选择 {label}
              </button>
            </article>
          ))}
        </div>
      </main>

      <aside aria-live="polite" className="p-4">
        <h4 className="font-medium">评价量表</h4>
        <ul className="mt-3 space-y-2 text-sm">
          <li>准确性：是否符合政策原文</li>
          <li>完整性：是否说明必要条件</li>
          <li>合规性：是否避免绝对化承诺</li>
        </ul>
        <button
          type="button"
          disabled={!winner}
          onClick={() => setRevealed(true)}
          className="mt-4 min-h-11 w-full rounded-lg bg-violet-600 px-4 text-white disabled:opacity-50"
        >
          提交裁决并揭晓
        </button>
        {revealed && <p className="mt-3 text-sm">输出 A：模型 v2.4；输出 B：基线模型 v2.2。</p>}
      </aside>
    </section>
  )
}`
