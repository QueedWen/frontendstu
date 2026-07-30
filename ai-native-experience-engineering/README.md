# AI 原生体验工程

> AI-Native Experience Engineering（AIXE）  
> 版本：0.1.0  
> 状态：可实践的初始方法论

AIXE 是一套面向 AI 时代前端设计与开发的完整方法论。它将产品理解、用户心智模型、交互逻辑、视觉系统、工程实现和真实验证连接成一个可追踪的闭环。

它不把 AI 当作“一次性生成页面的工具”，而把 AI 放在持续协作的位置：

- 人负责目标、判断、取舍和责任；
- AI 负责探索、展开、实现、检查和加速；
- 真实用户与运行证据负责验证。

## 一句话定义

> 以用户目标和心智模型为起点，以体验状态契约为核心，以设计系统约束生成，以可运行产品承载设计，以真实证据驱动演化。

## 核心闭环

```text
理解上下文
  → 建立心智模型
  → 定义体验契约
  → 形成设计系统
  → 构建可运行体验
  → 收集验证证据
  → 修正上下文与模型
```

这套方法关注的不是孤立页面，而是用户能够理解、操作、恢复并长期信任的体验系统。

## 从哪里开始

第一次采用时，建议依次阅读：

1. [方法论章程](./00-methodology-charter.md)
2. [核心模型](./01-core-model.md)
3. [完整生命周期](./02-lifecycle.md)
4. [人机协作协议](./03-human-ai-collaboration.md)
5. [质量模型与门禁](./04-quality-model.md)
6. [项目采用指南](./05-adoption-guide.md)

随后复制 [`templates`](./templates/) 中的模板，为具体项目建立体验上下文。

可以直接使用：

- [设计评审检查表](./checklists/design-review.md)
- [发布准备检查表](./checklists/release-readiness.md)
- [当前项目应用示例](./examples/frontend-component-gallery.md)
- [AI 应用前端设计、交互与心智模型框架](./ai-application-design/README.md)

## 目录结构

```text
ai-native-experience-engineering/
├── README.md
├── 00-methodology-charter.md
├── 01-core-model.md
├── 02-lifecycle.md
├── 03-human-ai-collaboration.md
├── 04-quality-model.md
├── 05-adoption-guide.md
├── ai-application-design/
│   └── README.md
├── templates/
│   ├── 00-product-context.md
│   ├── 01-mental-model.md
│   ├── 02-experience-contract.md
│   ├── 03-design-direction.md
│   ├── 04-design-system.md
│   ├── 05-component-contract.md
│   ├── 06-validation-report.md
│   ├── 07-decision-log.md
│   └── ai-work-order.md
├── checklists/
│   ├── design-review.md
│   └── release-readiness.md
└── examples/
    └── frontend-component-gallery.md
```

## 最小实践方式

如果项目较小，不必一次填写所有文档。至少完成以下四项：

1. 产品上下文：用户、任务、目标和约束；
2. 体验契约：关键流程、状态、反馈和恢复；
3. 设计方向：视觉原则、禁止项和响应式要求；
4. 验证报告：用什么证据判断结果是否有效。

然后让 AI 依据这些文档完成一条端到端的核心任务，而不是直接生成整个站点。

## 方法论的完成标准

AIXE 不以“页面已经生成”作为完成标准。一个体验只有在以下条件成立后才可以进入发布判断：

- 用户目标与产品目标可以追踪到具体界面行为；
- 核心任务和关键异常状态已经定义；
- 视觉选择受到明确设计规则约束；
- 体验能够在真实浏览器和目标设备上运行；
- 无障碍、性能与错误恢复经过验证；
- 结论包含真实证据，而不只是设计者或 AI 的评价。

## 当前边界

0.1.0 是一套可以直接使用的初始体系，还不是行业标准或认证框架。它需要在不同类型的真实项目中持续验证、记录例外并迭代。方法论本身也必须遵循它所倡导的证据闭环。
