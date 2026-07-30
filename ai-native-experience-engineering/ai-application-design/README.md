# AI 应用前端设计、交互与心智模型框架

> 所属方法论：[AI 原生体验工程（AIXE）](../README.md)  
> 版本：1.0.0  
> 研究基准日期：2026-07-29  
> 状态：可使用的研究版

这是一套面向 AI 应用的完整前端方法：它把 OpenAI / ChatGPT、Anthropic / Claude、Google Gemini、Moonshot AI / Kimi 的公开产品证据，与 8 个代表性公开源码项目的工程证据连接起来，形成从产品心智、信息架构、交互状态、视觉、信任权限到前端架构和验证的统一框架。

## 结论先行

AI 应用的最小完整路径不是“输入 → 回答”，而是：

```mermaid
flowchart LR
    A["Intent 意图"] --> B["Context 上下文"]
    B --> C["Capability 能力"]
    C --> D["Plan 计划"]
    D --> E["Authority 授权"]
    E --> F["Execution 执行"]
    F --> G["Artifact 产物"]
    G --> H["Verification 核验"]
    H --> I["Version / Share / Recovery"]
```

简单问答可以折叠其中一些步骤，但不能让被折叠的复杂度变成隐形权限、未知上下文或不可恢复状态。

## 这套框架解决什么

- 如何用自然语言描述“高级、优雅”的前端，并把形容词转化为约束；
- 交互逻辑为何必须包含用户心智模型；
- Chat、Task、Run、Project、Artifact 和 Memory 如何分开；
- 即时回答、深度研究、代理执行和定时任务如何使用不同时间模型；
- 模型、模式、工具、连接和审批为何不是一个选择器；
- 流式、停止、重试、分支、部分完成和后台恢复如何设计；
- 生成结果如何成为可编辑、版本化、可分享的产物；
- 来源、记忆、权限和外部事务如何建立信任；
- 视觉高级感如何来自角色、层级和约束，而非“AI 风格”装饰；
- 如何将这些语义落入类型、事件协议、组件原语和测试。

## 最重要的十二条结论

1. **AI 前端不是聊天框外观，而是概率系统的确定性交互层。**
2. **用户心智模型是交互逻辑的一部分，不是设计完成后的解释文案。**
3. **先定义对象与作用域，再定义页面与导航。**
4. **Composer 是本次执行控制台，不只是文本输入框。**
5. **模式表达任务契约，模型表达执行能力，工具表达外部能力，三者应分离。**
6. **Run 是一等对象；Transport、Run、ToolCall、Approval 和 Artifact 有独立状态。**
7. **Stop、Detach、Cancel、Undo 和 Delete 是不同动作。**
8. **Approval 是绑定账户、目标、参数与风险的决策界面，不是通用弹窗。**
9. **Artifact 是有身份、版本、保存、权限和血缘的工作对象。**
10. **信任来自可预期、可检查、可控制和可恢复，不来自免责声明。**
11. **高级视觉来自稳定规则、精确层级和克制表达，不存在通用“AI 审美”。**
12. **AI 可以加速完整设计闭环，但不能成为自己的唯一评审者。**

## 四款产品给出的四种策略

| 产品 | 【推断】主导心智模型 | 适合研究 |
|---|---|---|
| ChatGPT | Chat / Work 双模式的持续执行空间 | 问答与办事分流、Projects、Scheduled、Plugins |
| Claude | 思考伙伴 + Artifact 创作工作台 | 对话协商、Artifact、项目和连接器 |
| Gemini | 统一助手 + 渐进披露 | 低门槛 Composer、Canvas、Research、动态响应 |
| Kimi | 对话入口 + 多交付物工作台 | 能力目录、Projects、Agent、Websites 与发布 |

详见[案例导航](./case-studies/README.md)和[四产品比较矩阵](./comparisons/cross-product-matrix.md)。

## 开源实现给出的工程证据

| 问题 | 重点参考 |
|---|---|
| typed stream / Artifact | Vercel Chatbot |
| 可恢复流、消息树、审批 | LibreChat |
| Headless 原语和 Runtime | assistant-ui |
| 多模型、上下文、沙箱 | Open WebUI |
| 跨会话 Approval 与 Policy | LobeHub |
| Workspace、RAG 与 Citation | AnythingLLM |
| Workflow / Node Run | Dify |
| 分布式 Stop 与 reattach | Hugging Face Chat UI |

完整固定提交、源码路径和许可边界见[公开源码研究](./research-notes/open-source.md)与[实现参考地图](./open-source/implementation-map.md)。

## 阅读路径

### 产品 / 设计负责人

1. [设计原则](./framework/00-design-principles.md)
2. [用户心智模型](./framework/01-mental-model.md)
3. [四产品比较](./comparisons/cross-product-matrix.md)
4. [端到端方法](./framework/07-end-to-end-method.md)
5. [体验规格模板](./templates/ai-app-experience-spec.md)

### 交互设计师

1. [信息架构](./framework/02-information-architecture.md)
2. [交互状态机](./framework/03-interaction-state-machine.md)
3. [模式库](./patterns/pattern-library.md)
4. [信任、权限与安全](./framework/05-trust-permission-safety.md)
5. [状态契约模板](./templates/ai-interaction-state-contract.md)

### 视觉 / 设计系统

1. [视觉设计系统](./framework/04-visual-design-system.md)
2. [四产品视觉对照](./comparisons/cross-product-matrix.md#13-视觉系统对照)
3. [模式库](./patterns/pattern-library.md)
4. [质量门禁](./validation/quality-checklist.md)

### 前端 / 平台工程

1. [前端架构](./framework/06-frontend-architecture.md)
2. [公开源码实现地图](./open-source/implementation-map.md)
3. [交互状态机](./framework/03-interaction-state-machine.md)
4. [场景压力测试](./validation/scenario-stress-test.md)
5. [状态契约模板](./templates/ai-interaction-state-contract.md)

### 研究 / 审计

1. [研究方法](./research-method.md)
2. [证据登记](./evidence/evidence-register.md)
3. [ChatGPT / Claude 原始研究](./research-notes/openai-anthropic.md)
4. [Gemini / Kimi 原始研究](./research-notes/gemini-kimi.md)
5. [公开源码原始研究](./research-notes/open-source.md)

## 文档地图

```text
ai-application-design/
├── README.md
├── research-method.md
├── evidence/
│   └── evidence-register.md
├── research-notes/
│   ├── openai-anthropic.md
│   ├── gemini-kimi.md
│   └── open-source.md
├── case-studies/
│   └── README.md
├── comparisons/
│   └── cross-product-matrix.md
├── framework/
│   ├── 00-design-principles.md
│   ├── 01-mental-model.md
│   ├── 02-information-architecture.md
│   ├── 03-interaction-state-machine.md
│   ├── 04-visual-design-system.md
│   ├── 05-trust-permission-safety.md
│   ├── 06-frontend-architecture.md
│   └── 07-end-to-end-method.md
├── patterns/
│   └── pattern-library.md
├── open-source/
│   └── implementation-map.md
├── templates/
│   ├── ai-app-experience-spec.md
│   └── ai-interaction-state-contract.md
└── validation/
    ├── scenario-stress-test.md
    └── quality-checklist.md
```

## 最小使用方式

若要为一个新 AI 功能开始设计：

1. 复制[体验规格模板](./templates/ai-app-experience-spec.md)；
2. 只选择一个核心用户任务；
3. 定义 AI 角色和完成标准；
4. 画出对象地图；
5. 明确本轮、Thread、Project 与全局上下文；
6. 复制[状态契约模板](./templates/ai-interaction-state-contract.md)；
7. 标出工具、外部影响和审批；
8. 选择 5–8 个必要[交互模式](./patterns/pattern-library.md)；
9. 建立视觉原则与状态语义；
10. 构建一条真实垂直切片；
11. 用[压力场景](./validation/scenario-stress-test.md)和[质量门禁](./validation/quality-checklist.md)验证。

## 证据标签

文档中的案例结论使用：

- **【观察】**：当前界面、官方资料或代码可直接确认；
- **【推断】**：由一个或多个观察形成的解释，不代表厂商内部意图；
- **【建议】**：本框架基于目标与风险提出的选择；
- **【未知】**：公开证据不足。

框架文档本身主要是【建议】；案例和研究笔记承担产品事实证据。

## 当前边界

- 研究是 2026-07-29 的时间切片；
- 登录、套餐、地区、组织策略与实验可能造成差异；
- 本轮没有对四款产品执行统一的真实外部写任务；
- 移动端、读屏、400% 缩放和故障注入仍需在目标产品中实测；
- 公开源码只证明实现存在，不证明适合当前产品；
- 许可证分类仅用于研究提示，不构成法律意见；
- 这是一套可实践的研究版方法，不是行业认证标准；
- “完美”被定义为当前证据范围内可理解、可控制、可恢复、可验证，而非一次生成永远正确。

## 下一轮建议

在真实项目中选择同一条端到端任务，使用本框架完成：

- 规格；
- 可运行原型；
- 真实状态与工具沙箱；
- 桌面 / 移动 / 键盘 / 读屏走查；
- 3–5 位目标用户心智验证；
- 指标与故障证据；
- 对方法论的反例和修订。

框架只有在真实项目中经受反证，才会从“完整”变成“可靠”。
