<div align="center">

# 🎨 前端组件学习画廊

**Frontend Component Gallery —— 从组件到真实业务页面的前端学习手册**

汇集四大主流 React 组件库、经典布局模式与动画特效的实时演示，
并通过中文业务设计实验室呈现可操作的完整页面、交互与 AI 协作心智模型。

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Ant Design](https://img.shields.io/badge/Ant%20Design-6-1677FF?logo=antdesign&logoColor=white)](https://ant.design)
[![Arco Design](https://img.shields.io/badge/Arco%20Design-2.66-165DFF)](https://arco.design)
[![MUI](https://img.shields.io/badge/MUI-9-007FFF?logo=mui&logoColor=white)](https://mui.com)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-FF0080?logo=framer&logoColor=white)](https://motion.dev)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

</div>

---

## ✨ 项目特色

- 🧩 **100+ 组件实时演示** —— 覆盖按钮、表单、表格、导航、反馈等日常开发全场景
- 🏷️ **中英文双语标注** —— 每张卡片顶部标注组件的中文名与英文名，对照文档零障碍
- 🔎 **搜索与学习导航** —— 支持中英文检索、组件库 / 专题 / 难度筛选，以及 `Ctrl / Cmd + K` 快速跳转
- 🆚 **四大组件库横向对比** —— 同一类组件，看 shadcn/ui、Ant Design、Arco Design、MUI 的不同写法与风格
- 📐 **布局模式线框图** —— 圣杯布局、瀑布流、响应式栅格等经典页面结构迷你演示
- ✍️ **中文文字排版专题** —— 从页面标题、长文阅读到引用、条款、修订与技术混排
- 🎬 **CSS + Framer Motion 双方案动效** —— 从 transition/keyframes 到弹簧物理动画
- 🖱️ **全部可交互** —— 对话框可点开、滑块可拖动、穿梭框可穿梭，不是静态截图
- 🤖 **代码示例 + AI Prompt** —— 每张卡片都能查看真实用法源码，并复制或编辑面向大模型的业务化提示词
- 🧭 **中文业务设计实验室** —— 在完整业务任务中学习布局、渐进披露、响应式策略和 AI 人工确认
- 🌱 **开源优先、微调落地** —— 依赖、最小移植和参考实现分别记录，锁定 Commit、许可证与本地改造边界

## 🧪 业务设计实验室

访问 `/business-lab` 进入场景目录。目前可以体验三个中文业务页面：

### 中文智能客服协作台

- 桌面端采用“会话队列—沟通主区—订单与 AI 上下文”三栏任务模型
- 平板端收起辅助上下文，移动端在队列与会话之间逐层进入
- 支持搜索与筛选、切换工单、修改状态、中文消息输入和完整 AI 草稿审核流程
- AI 草稿明确展示生成进度与业务依据，必须经人工批准后才会模拟发送

### 订单运营工作台

- 桌面端以保存视图、组合筛选和高密度订单表格承载主要任务，订单详情按需打开
- 平板端保留关键列并收纳次要筛选，移动端切换为订单卡片和显式批量管理模式
- 支持异常归因、人工采纳 AI 建议、批量分派、部分失败与仅重试失败项
- AI 只生成有依据的候选建议，不会静默选择订单或自动执行订单动作

### 客户续费诊断台

- 从 NRR 经营信号进入规模、区域与产品模块下钻，始终保留总体基线和当前诊断路径
- 指标口径同时展示公式、分母、排除项、经营周期与数据更新时间，避免把百分比和百分点混用
- 趋势、驱动排行、风险账户和行动草稿共享同一 Cross-filter 上下文，回退上游条件会清理失效状态
- AI 只归纳已观察事实、可能线索与数据缺口；负责人和截止日期仍需人工补齐后提交主管审核

三个页面均可切换「学习模式」，直接查看布局心智模型和关键设计取舍。页面使用兼容当前技术栈的公开组件 API，并将依赖、结构参考和未复制代码的研究来源分开记录；精确提交和许可证边界见 [开源采用档案](docs/open-source/README.md)。

## 🗂️ 展示区块

| 区块 | 内容 | 主题色 |
|---|---|---|
| **shadcn/ui + Tailwind** | 按钮、徽章、标签页、手风琴、骨架屏、Toast 等 15 个 | ⚫ 极简黑 |
| **Ant Design** | 步骤条、时间轴、统计数值、日期选择、分页等 14 个 | 🔵 拂晓蓝 |
| **Arco Design** | 徽标数、加载、空状态、评分等 12 个 | 🔷 Arco 蓝 |
| **MUI** | Chip、Stepper、FAB、Snackbar、阴影层级等 14 个 | 🟦 靛蓝 |
| **页面结构与布局** | 知识库治理、文档核验、智能体调试、模型评测及经典布局等 23 个 | 🩵 青色 |
| **文字排版** | 标题层级、中文长文、数字金额、引用脚注、协议条款、修订差异等 8 个 | 🟦 天蓝 |
| **数据展示** | 表格、树、描述列表、轮播、图表、二维码等 14 个 | 🟠 橙色 |
| **表单与录入** | 表单校验、级联选择、穿梭框、拖拽上传、验证码输入等 14 个 | 🌹 玫红 |
| **动画与特效** | 悬浮提升、打字机、玻璃拟态、3D 翻转、拖拽手势、数字滚动等 15 个 | 🟣 渐变紫 |

## 🛠️ 技术栈

| 分类 | 技术 |
|---|---|
| 框架 | React 19 + TypeScript |
| 构建 | Vite 7 |
| 样式 | Tailwind CSS 3.4 |
| 组件库 | shadcn/ui · Ant Design 6 · Ant Design X · Arco Design 2.66 · MUI 9 |
| 动画 | Framer Motion 12 + CSS keyframes |
| 图表 | Recharts |
| 图标 | Lucide · Ant Design Icons · MUI Icons |

## 🚀 快速开始

```bash
# 克隆仓库
git clone git@github.com:QueedWen/frontendstu.git
cd frontendstu

# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:3000）
npm run dev

# 生产构建 → dist/
npm run build

# 本地预览生产构建
npm run preview
```

## 📁 项目结构

```
component-gallery/
├── src/
│   ├── pages/
│   │   └── Home.tsx              # 主页：Hero + 吸顶导航 + 区块组装
│   ├── business-lab/              # 中文业务设计实验室
│   │   ├── catalog.ts             # 场景目录与响应式学习元数据
│   │   ├── core/                  # 实验室外壳、体验/学习模式
│   │   ├── pages/                 # 场景索引页
│   │   └── scenarios/             # 可操作的完整业务页面与来源档案
│   ├── sections/                 # 九大展示区块
│   │   ├── ShadcnSection.tsx     # shadcn/ui + Tailwind
│   │   ├── AntdSection.tsx       # Ant Design
│   │   ├── ArcoSection.tsx       # Arco Design
│   │   ├── MuiSection.tsx        # MUI (Material UI)
│   │   ├── LayoutSection.tsx     # 页面结构与布局
│   │   ├── TypographySection.tsx # 文字排版与阅读
│   │   ├── DataSection.tsx       # 数据展示
│   │   ├── FormSection.tsx       # 表单与录入
│   │   └── AnimationSection.tsx  # 动画与特效
│   ├── components/
│   │   ├── ComponentCard.tsx     # ⭐ 组件卡片（实时演示 + 代码示例 + AI Prompt）
│   │   ├── GalleryExplorer.tsx   # 搜索坞、筛选面板与快捷跳转
│   │   ├── GalleryFilterProvider.tsx # 画廊筛选状态与 URL 同步
│   │   ├── SectionShell.tsx      # 区块外壳（标题 + 网格布局）
│   │   └── ui/                   # 50+ shadcn/ui 组件源码
│   ├── lib/
│   │   └── component-learning.ts # 自动提取示例源码并生成 Prompt 模板
│   └── index.css                 # 主题变量 + 自定义动画 keyframes
├── tailwind.config.js
└── vite.config.ts
```

## 📚 学习建议

1. **先定目标**：搜索组件或按组件库、专题、难度筛选，快速建立当前学习清单
2. **再动手玩**：点开对话框、拖动滑块、提交空表单看校验 —— 交互是最好的老师
3. **对照源码**：点击卡片底部的「代码示例」，直接查看并复制当前演示的真实 JSX 用法
4. **用 AI 继续练习**：打开「AI Prompt」，补充业务场景后交给大模型生成完整实现与扩展练习
5. **横向对比**：同一个「表格」，分别看看 shadcn/ui、Ant Design、Arco Design 三种实现，理解设计取舍
6. **进入真实任务**：从业务设计实验室完成客服协作、订单异常处理或客户续费诊断，再打开学习模式复盘页面为何这样组织

## 🤝 贡献

欢迎提交 Issue 和 PR！如果你有想看的组件或效果，也欢迎提出建议。

## 📄 许可证

本仓库原创代码、设计文档与演示内容采用 [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE)（`LicenseRef-MITNC-1.0`）。第三方依赖、组件库与参考来源保持各自原有的上游许可证与署名不变（详见 [开源采用档案](docs/open-source/README.md)）。

---

<div align="center">

**用 ❤️ 与学习热情构建**

如果这个项目对你有帮助，欢迎点亮 ⭐ Star

</div>
