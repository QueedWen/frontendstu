export const WIZARD_CODE_EXAMPLE = `import { useState } from "react"

const steps = ["申请信息", "预算条款", "确认提交"]

export function ApplicationWizard() {
  const [step, setStep] = useState(0)
  const [amount, setAmount] = useState("128000")
  const [confirming, setConfirming] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handlePrimaryAction() {
    if (step < steps.length - 1) return setStep(step + 1)
    if (Number(amount) <= 0) return setStep(1)
    if (!confirming) return setConfirming(true)
    setSubmitted(true)
  }

  return (
    <section className="grid overflow-hidden rounded-xl border md:grid-cols-[minmax(0,1fr)_14rem] lg:grid-cols-[11rem_minmax(0,1fr)_14rem]">
      <nav aria-label="申请步骤" className="border-b p-3 md:col-span-2 lg:col-span-1 lg:border-b-0 lg:border-r">
        <ol className="grid grid-cols-3 gap-2 lg:grid-cols-1">
          {steps.map((label, index) => (
            <li key={label}>
              <button
                type="button"
                disabled={submitted || index > step + 1}
                aria-current={step === index ? "step" : undefined}
                onClick={() => setStep(index)}
                className="min-h-11 w-full rounded-lg px-3 py-2 text-left"
              >
                {index + 1}. {label}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <form className="min-w-0 p-5" onSubmit={(event) => event.preventDefault()}>
        <h3 className="text-base font-semibold">{steps[step]}</h3>
        <label className="mt-5 block text-sm" htmlFor="budget-amount">
          申请金额
        </label>
        <input
          id="budget-amount"
          inputMode="decimal"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          className="mt-2 h-11 w-full rounded-lg border px-3"
        />
        <div className="mt-6 flex justify-between">
          <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>
            上一步
          </button>
          <button
            type="button"
            disabled={submitted}
            onClick={handlePrimaryAction}
          >
            {submitted ? "已提交" : step < steps.length - 1 ? "下一步" : confirming ? "最终确认提交" : "提交审批"}
          </button>
        </div>
        <p aria-live="polite">
          {submitted ? "申请已提交，等待部门负责人审批。" : confirming ? "请再次确认提交。" : ""}
        </p>
      </form>

      <aside aria-label="申请实时摘要" className="border-t bg-zinc-50 p-5 md:border-l md:border-t-0">
        <p className="text-xs text-zinc-500">申请金额</p>
        <strong>¥ {Number(amount || 0).toLocaleString("zh-CN")}</strong>
        <p className="mt-4 text-xs text-zinc-500">当前进度</p>
        <p>{steps[step]}</p>
      </aside>
    </section>
  )
}`

export const SCHEDULING_CODE_EXAMPLE = `import { useState } from "react"

const days = ["周一", "周二", "周三", "周四", "周五"]
const schedules = {
  "产线 A": {
    rows: [
      { name: "装配机 A-03", slots: ["批次 071", "批次 071", "保养冲突", "批次 074", null] },
      { name: "操作一组", slots: ["早班", "早班", "人员缺口", "早班", "早班"] },
    ],
    conflicts: [{ id: "machine", title: "设备保养与生产冲突", day: "周三" }],
  },
  "产线 B": {
    rows: [{ name: "包装机 B-02", slots: ["包装", "包装", null, "换线", "包装"] }],
    conflicts: [{ id: "staff", title: "操作二组人员缺口", day: "周三" }],
  },
}

export function SchedulingWorkbench() {
  const [line, setLine] = useState<keyof typeof schedules>("产线 A")
  const [dayIndex, setDayIndex] = useState(2)
  const [selectedConflict, setSelectedConflict] = useState(schedules[line].conflicts[0])
  const schedule = schedules[line]

  function changeLine(nextLine: keyof typeof schedules) {
    setLine(nextLine)
    setSelectedConflict(schedules[nextLine].conflicts[0])
  }

  return (
    <section className="overflow-hidden rounded-xl border">
      <header className="flex flex-wrap justify-between gap-3 border-b p-4">
        <h3>华东工厂 · 周排班</h3>
        <div aria-label="选择产线">
          {(Object.keys(schedules) as Array<keyof typeof schedules>).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={line === item}
              onClick={() => changeLine(item)}
              className="min-h-11 rounded-lg px-4"
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="min-w-0 p-4">
          <div className="hidden grid-cols-[9rem_repeat(5,minmax(5.5rem,1fr))] md:grid" role="grid">
            <div role="columnheader">资源</div>
            {days.map((day) => <div key={day} role="columnheader">{day}</div>)}
            {schedule.rows.map((row) => (
              <div key={row.name} className="contents" role="row">
                <div role="rowheader">{row.name}</div>
                {row.slots.map((slot, index) => (
                  <div key={days[index]} role="gridcell">{slot ?? "空档"}</div>
                ))}
              </div>
            ))}
          </div>

          <div className="space-y-3 md:hidden">
            <div className="grid grid-cols-5 gap-1" aria-label="选择排班日期">
              {days.map((day, index) => (
                <button
                  key={day}
                  type="button"
                  aria-pressed={dayIndex === index}
                  onClick={() => setDayIndex(index)}
                  className="min-h-11 rounded-lg"
                >
                  {day}
                </button>
              ))}
            </div>
            <section className="rounded-lg border p-3">
              <h4>{days[dayIndex]}</h4>
              {schedule.rows.map((row) => (
                <p key={row.name}>{row.name}：{row.slots[dayIndex] ?? "空档"}</p>
              ))}
            </section>
          </div>
        </div>

        <aside aria-live="polite" className="border-t p-4 xl:border-l xl:border-t-0">
          <p>{selectedConflict.title}</p>
          <p>{selectedConflict.day} · 建议先调整非关键任务</p>
          <button type="button" onClick={() => setSelectedConflict(schedule.conflicts[0])}>
            聚焦当前冲突
          </button>
        </aside>
      </div>
    </section>
  )
}`

export const EDITORIAL_CODE_EXAMPLE = `import { useState } from "react"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

const blocks = [
  { id: "lead", title: "开篇", body: "让每一次客户决策都有数据依据。", check: "需补充数据来源。" },
  { id: "value", title: "核心价值", body: "统一客户信号与行动建议。", check: "表述清晰。" },
]

function Outline({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  return (
    <nav aria-label="文章大纲" className="h-full bg-zinc-50 p-3">
      {blocks.map((block) => (
        <button
          key={block.id}
          type="button"
          aria-pressed={selectedId === block.id}
          onClick={() => onSelect(block.id)}
          className="min-h-11 w-full rounded-lg px-3 text-left"
        >
          {block.title}
        </button>
      ))}
    </nav>
  )
}

function Canvas({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  return (
    <section aria-label="文章画布" className="h-full overflow-y-auto p-5">
      {blocks.map((block) => (
        <button
          key={block.id}
          type="button"
          aria-pressed={selectedId === block.id}
          onClick={() => onSelect(block.id)}
          className="min-h-11 w-full rounded-xl border p-4 text-left"
        >
          <strong>{block.title}</strong>
          <span className="mt-2 block">{block.body}</span>
        </button>
      ))}
    </section>
  )
}

function Inspector({ selectedId }: { selectedId: string }) {
  const block = blocks.find((item) => item.id === selectedId) ?? blocks[0]
  return <aside aria-live="polite" className="h-full bg-zinc-50 p-4">{block.check}</aside>
}

export function EditorialWorkbench() {
  const [selectedId, setSelectedId] = useState(blocks[0].id)

  return (
    <section className="overflow-hidden rounded-xl border">
      <div className="hidden h-[30rem] lg:block">
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize="21%">
            <Outline selectedId={selectedId} onSelect={setSelectedId} />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="53%">
            <Canvas selectedId={selectedId} onSelect={setSelectedId} />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="26%">
            <Inspector selectedId={selectedId} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
      <div className="grid lg:hidden">
        <Outline selectedId={selectedId} onSelect={setSelectedId} />
        <Canvas selectedId={selectedId} onSelect={setSelectedId} />
        <Inspector selectedId={selectedId} />
      </div>
    </section>
  )
}`

export const DELIVERY_CODE_EXAMPLE = `import { useState } from "react"

const stages = ["方案确认", "实施交付", "客户验收"] as const
const tasks = [
  { id: "scope", stage: "方案确认", title: "确认迁移范围", owner: "周晴", blocked: false },
  { id: "migration", stage: "实施交付", title: "客户主数据迁移", owner: "李琦", blocked: true },
  { id: "uat", stage: "客户验收", title: "UAT 场景回归", owner: "王珂", blocked: true },
]

export function DeliveryBoard() {
  const [selectedId, setSelectedId] = useState("migration")
  const [mobileStage, setMobileStage] = useState<(typeof stages)[number]>("实施交付")
  const selected = tasks.find((task) => task.id === selectedId) ?? tasks[0]

  return (
    <section className="overflow-hidden rounded-xl border">
      <header className="flex flex-wrap justify-between gap-3 border-b p-4">
        <div>
          <h3>云帆集团 · 客户平台交付</h3>
          <p>2 项阻塞 · 计划 9 月 10 日验收</p>
        </div>
        <span>项目健康度 76</span>
      </header>

      <ol aria-label="项目里程碑" className="grid gap-3 border-b p-4 sm:grid-cols-3">
        {stages.map((stage, index) => (
          <li key={stage}>{index + 1}. {stage}</li>
        ))}
      </ol>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="p-4" aria-label="阶段泳道">
          <div className="mb-3 grid grid-cols-3 gap-1 md:hidden">
            {stages.map((stage) => (
              <button key={stage} type="button" onClick={() => setMobileStage(stage)}>
                {stage}
              </button>
            ))}
          </div>
          <div className="grid items-start gap-3 md:grid-cols-3">
          {stages.map((stage) => (
            <section
              key={stage}
              className={mobileStage === stage ? "rounded-xl bg-zinc-100 p-3" : "hidden rounded-xl bg-zinc-100 p-3 md:block"}
            >
              <h4 className="min-h-11">{stage}</h4>
              <div className="space-y-2">
                {tasks.filter((task) => task.stage === stage).map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    aria-pressed={selectedId === task.id}
                    onClick={() => setSelectedId(task.id)}
                    className="min-h-24 w-full rounded-lg border bg-white p-3 text-left"
                  >
                    <strong>{task.title}</strong>
                    <span className="mt-3 block">
                      {task.owner} · {task.blocked ? "阻塞" : "正常"}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          ))}
          </div>
        </div>

        <aside aria-live="polite" className="border-t p-4 xl:border-l xl:border-t-0">
          <h4>{selected.title}</h4>
          <p>{selected.blocked ? "等待客户补齐统一客户编码。" : "当前无阻塞。"}</p>
          <button type="button" className="mt-4 min-h-11">查看完整记录</button>
        </aside>
      </div>
    </section>
  )
}`
