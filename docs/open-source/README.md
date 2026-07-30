# 开源采用档案

业务实验室遵循“依赖优先、最小移植、参考与实现分离”的原则。每个业务场景必须在实现前建立来源清单，并锁定到官方仓库的 40 位 Commit SHA，不能只记录会移动的分支名或 `latest`。

## 文件约定

- [`LAYOUT_PATTERNS.md`](./LAYOUT_PATTERNS.md)：组件画廊中文业务布局的采用说明、锁定来源与扩展边界。
- [`TYPOGRAPHY_PATTERNS.md`](./TYPOGRAPHY_PATTERNS.md)：中文排版原型、公开 API、语义结构与动态 Markdown 边界。
- `source-manifest.schema.json`：所有场景来源清单的 JSON Schema。
- `THIRD_PARTY_NOTICES.md`：项目级第三方来源与署名索引。
- `src/business-lab/scenarios/<scenario>/sources/source-manifest.json`：场景级来源、采用模式、精确提交与许可证摘要。
- `src/business-lab/scenarios/<scenario>/sources/ADAPTATION.md`：中文业务化改造、保留项和排除项。
- `src/business-lab/scenarios/<scenario>/sources/licenses/`：从锁定提交取得的许可证原文副本。

## 当前场景

- [中文智能客服协作工作台](../../src/business-lab/scenarios/customer-service/sources/source-manifest.json)
- [中文电商订单运营工作台](../../src/business-lab/scenarios/order-operations/sources/source-manifest.json)
- [中文 B2B SaaS 客户续费诊断台](../../src/business-lab/scenarios/saas-analytics/sources/source-manifest.json)

## 采用模式

- `dependency`：通过包管理器使用公开 API，不复制仓库内部源码。
- `minimal-port/reference`：以参考为主；确有必要时只移植可审计的小片段，并逐文件登记。
- `reference-only`：只学习信息架构或交互模型，不复制代码、素材、品牌或数据。

## 更新流程

1. 从官方仓库核验默认分支和目标 Commit。
2. 阅读目标 Commit 内的许可证；单仓库存在多许可证时按目录明确边界。
3. 保存许可证原文，计算 SHA-256，并填写场景清单。
4. 任何直接复制或逐行移植都必须先加入 `copiedFiles`，写明上游和本地路径。
5. 上游升级时重新做许可证、兼容性和视觉回归审查，不能静默移动 Commit。

此档案用于工程合规和来源追溯，不替代专业法律意见。
