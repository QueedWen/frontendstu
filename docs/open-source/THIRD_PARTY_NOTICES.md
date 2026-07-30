# Third-Party Notices

本项目的中文业务设计实验室采用或研究了以下开源项目。精确来源、提交、采用边界和许可证校验值见各场景的 `source-manifest.json`。

## 中文智能客服协作工作台

场景清单：[`source-manifest.json`](../../src/business-lab/scenarios/customer-service/sources/source-manifest.json)

### Ant Design X

- 官方仓库：<https://github.com/ant-design/x>
- 锁定提交：[`2c3146a5c9148cff86c49979f3293750ece051a9`](https://github.com/ant-design/x/commit/2c3146a5c9148cff86c49979f3293750ece051a9)
- 采用方式：npm 依赖 `@ant-design/x@2.9.0`，仅使用公开 API。
- 许可证：`@ant-design/x` 包为 MIT。
- 版权声明：Copyright (c) 2015-present Ant UED, <https://xtech.antfin.com/>
- 本地许可证副本：[`ant-design-x-MIT.txt`](../../src/business-lab/scenarios/customer-service/sources/licenses/ant-design-x-MIT.txt)

### Ant Design Pro

- 官方仓库：<https://github.com/ant-design/ant-design-pro>
- 锁定提交：[`bb40867ae3ef943e06e48da6911ccc5900e638a1`](https://github.com/ant-design/ant-design-pro/commit/bb40867ae3ef943e06e48da6911ccc5900e638a1)
- 采用方式：最小移植 / 结构参考；不引入其 Umi 应用运行时。
- 许可证：MIT。
- 版权声明：Copyright (c) 2019-present Alipay.inc
- 本地许可证副本：[`ant-design-pro-MIT.txt`](../../src/business-lab/scenarios/customer-service/sources/licenses/ant-design-pro-MIT.txt)

### Chatwoot

- 官方仓库：<https://github.com/chatwoot/chatwoot>
- 锁定提交：[`0751175693f05e9ff05697dc74b212489f074518`](https://github.com/chatwoot/chatwoot/commit/0751175693f05e9ff05697dc74b212489f074518)
- 采用方式：仅研究客服工作台的信息架构和任务模型；没有复制代码、素材、品牌或数据。
- 许可证边界：仓库根许可证规定，`enterprise/` 之外的 Chatwoot 自有内容采用 MIT Expat；`enterprise/` 使用独立的 Chatwoot Enterprise License。该目录明确排除在本项目采用范围之外。
- 版权声明：Copyright (c) 2017-2026 Chatwoot Inc.
- 本地许可证副本：[`chatwoot-LICENSE.txt`](../../src/business-lab/scenarios/customer-service/sources/licenses/chatwoot-LICENSE.txt)；边界审计副本：[`chatwoot-enterprise-LICENSE.txt`](../../src/business-lab/scenarios/customer-service/sources/licenses/chatwoot-enterprise-LICENSE.txt)

## 中文电商订单运营工作台

场景清单：[`source-manifest.json`](../../src/business-lab/scenarios/order-operations/sources/source-manifest.json)

### Ant Design X

- 官方仓库：<https://github.com/ant-design/x>
- 锁定提交：[`2c3146a5c9148cff86c49979f3293750ece051a9`](https://github.com/ant-design/x/commit/2c3146a5c9148cff86c49979f3293750ece051a9)
- 采用方式：npm 依赖 `@ant-design/x@2.9.0`，仅使用公开 API。
- 许可证：`@ant-design/x` 包为 MIT。
- 本地许可证副本：[`ant-design-x-MIT.txt`](../../src/business-lab/scenarios/order-operations/sources/licenses/ant-design-x-MIT.txt)

### Ant Design Pro

- 官方仓库：<https://github.com/ant-design/ant-design-pro>
- 锁定提交：[`bb40867ae3ef943e06e48da6911ccc5900e638a1`](https://github.com/ant-design/ant-design-pro/commit/bb40867ae3ef943e06e48da6911ccc5900e638a1)
- 采用方式：最小移植 / 结构参考；当前没有复制上游文件，也不引入 Umi 应用运行时。
- 许可证：MIT。
- 本地许可证副本：[`ant-design-pro-MIT.txt`](../../src/business-lab/scenarios/order-operations/sources/licenses/ant-design-pro-MIT.txt)

### Ant Design ProComponents

- 官方仓库：<https://github.com/ant-design/pro-components>
- 锁定提交：[`4c1a9ea9deb430770ea6076b070a24acf8a03374`](https://github.com/ant-design/pro-components/commit/4c1a9ea9deb430770ea6076b070a24acf8a03374)
- 采用方式：仅评估查询、列设置与批量选择心智模型；未安装、未复制。
- 兼容性边界：npm 稳定版 `2.8.10` 只声明支持 Ant Design 4/5；支持 Ant Design 6 的 `3.1.14-5` 尚为 beta，因此本场景不引入该依赖。
- 许可证：MIT。
- 本地许可证副本：[`pro-components-MIT.txt`](../../src/business-lab/scenarios/order-operations/sources/licenses/pro-components-MIT.txt)

### Saleor Dashboard

- 官方仓库：<https://github.com/saleor/saleor-dashboard>
- 锁定提交：[`2b8944da43c5fd2864e92c7adecee0813c8dd944`](https://github.com/saleor/saleor-dashboard/commit/2b8944da43c5fd2864e92c7adecee0813c8dd944)
- 采用方式：仅研究订单列表、详情、履约、退款与高风险操作的信息架构；没有复制代码、GraphQL、素材、品牌或数据。
- 许可证：BSD-3-Clause。
- 本地许可证副本：[`saleor-dashboard-BSD-3-Clause.txt`](../../src/business-lab/scenarios/order-operations/sources/licenses/saleor-dashboard-BSD-3-Clause.txt)

## 中文 B2B SaaS 客户续费诊断台

场景清单：[`source-manifest.json`](../../src/business-lab/scenarios/saas-analytics/sources/source-manifest.json)

### Recharts

- 官方仓库：<https://github.com/recharts/recharts>
- 锁定提交：[`7baebfe02c196b52d725b82cbbbdc7cb3a235caa`](https://github.com/recharts/recharts/commit/7baebfe02c196b52d725b82cbbbdc7cb3a235caa)
- 采用方式：项目已有 npm 依赖 `recharts@2.15.4`，仅使用公开图表 API，没有复制包内部源码。
- 许可证：MIT。
- 本地许可证副本：[`recharts-MIT.txt`](../../src/business-lab/scenarios/saas-analytics/sources/licenses/recharts-MIT.txt)

### Apache Superset

- 官方仓库：<https://github.com/apache/superset>
- 锁定提交：[`dac69f9bcde078c5baa7d495bbad4c447294bf68`](https://github.com/apache/superset/commit/dac69f9bcde078c5baa7d495bbad4c447294bf68)
- 采用方式：仅研究全局筛选、交叉筛选、维度下钻和图表到明细的上下文连续性；未复制前后端源码、插件、样式、素材或配置。
- 许可证：Apache-2.0；当前严格 `reference-only`。
- 本地许可证副本：[`apache-superset-Apache-2.0.txt`](../../src/business-lab/scenarios/saas-analytics/sources/licenses/apache-superset-Apache-2.0.txt)

### Tremor Raw

- 官方仓库：<https://github.com/tremorlabs/tremor>
- 锁定提交：[`ca4d588f47820ff3d514d37fa4ee08a4222dec11`](https://github.com/tremorlabs/tremor/commit/ca4d588f47820ff3d514d37fa4ee08a4222dec11)
- 采用方式：仅评估指标卡、图表、表格与导航的简洁层级；未安装或复制其 React、Tailwind、Radix、Recharts 封装。
- 许可证：Apache-2.0，根许可证同时列出部分 UI 子组件的 MIT 来源；当前严格 `reference-only`。
- 本地许可证副本：[`tremor-raw-Apache-2.0.txt`](../../src/business-lab/scenarios/saas-analytics/sources/licenses/tremor-raw-Apache-2.0.txt)

### Ant Design Pro

- 官方仓库：<https://github.com/ant-design/ant-design-pro>
- 锁定提交：[`bb40867ae3ef943e06e48da6911ccc5900e638a1`](https://github.com/ant-design/ant-design-pro/commit/bb40867ae3ef943e06e48da6911ccc5900e638a1)
- 采用方式：最小移植 / 结构参考；当前没有复制上游文件，也不引入其 Umi、绘图库或 ProComponents 运行时。
- 许可证：MIT。
- 本地许可证副本：[`ant-design-pro-MIT.txt`](../../src/business-lab/scenarios/saas-analytics/sources/licenses/ant-design-pro-MIT.txt)

上述项目名称和商标仍归各权利人所有。本项目中的中文业务名称、模拟数据和视觉表达不代表原项目或其维护者背书。
