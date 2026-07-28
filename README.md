<div align="center">

# 🎨 前端组件学习画廊

**Frontend Component Gallery —— 一站式前端组件与动效学习手册**

汇集四大主流 React 组件库 + 经典布局模式 + 动画特效的实时演示，
每张卡片都标注 **中文名 / 英文名**，即看即会，边玩边学。

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Ant Design](https://img.shields.io/badge/Ant%20Design-6-1677FF?logo=antdesign&logoColor=white)](https://ant.design)
[![Arco Design](https://img.shields.io/badge/Arco%20Design-2.66-165DFF)](https://arco.design)
[![MUI](https://img.shields.io/badge/MUI-9-007FFF?logo=mui&logoColor=white)](https://mui.com)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-FF0080?logo=framer&logoColor=white)](https://motion.dev)

</div>

---

## ✨ 项目特色

- 🧩 **100+ 组件实时演示** —— 覆盖按钮、表单、表格、导航、反馈等日常开发全场景
- 🏷️ **中英文双语标注** —— 每张卡片顶部标注组件的中文名与英文名，对照文档零障碍
- 🆚 **四大组件库横向对比** —— 同一类组件，看 shadcn/ui、Ant Design、Arco Design、MUI 的不同写法与风格
- 📐 **布局模式线框图** —— 圣杯布局、瀑布流、响应式栅格等经典页面结构迷你演示
- 🎬 **CSS + Framer Motion 双方案动效** —— 从 transition/keyframes 到弹簧物理动画
- 🖱️ **全部可交互** —— 对话框可点开、滑块可拖动、穿梭框可穿梭，不是静态截图

## 🗂️ 展示区块

| 区块 | 内容 | 主题色 |
|---|---|---|
| **shadcn/ui + Tailwind** | 按钮、徽章、标签页、手风琴、骨架屏、Toast 等 15 个 | ⚫ 极简黑 |
| **Ant Design** | 步骤条、时间轴、统计数值、日期选择、分页等 14 个 | 🔵 拂晓蓝 |
| **Arco Design** | 徽标数、加载、空状态、评分等 12 个 | 🔷 Arco 蓝 |
| **MUI** | Chip、Stepper、FAB、Snackbar、阴影层级等 14 个 | 🟦 靛蓝 |
| **页面结构与布局** | 圣杯布局、瀑布流、吸顶、面包屑、抽屉、可拖拽分栏等 15 个 | 🩵 青色 |
| **数据展示** | 表格、树、描述列表、轮播、图表、二维码等 14 个 | 🟠 橙色 |
| **表单与录入** | 表单校验、级联选择、穿梭框、拖拽上传、验证码输入等 14 个 | 🌹 玫红 |
| **动画与特效** | 悬浮提升、打字机、玻璃拟态、3D 翻转、拖拽手势、数字滚动等 15 个 | 🟣 渐变紫 |

## 🛠️ 技术栈

| 分类 | 技术 |
|---|---|
| 框架 | React 19 + TypeScript |
| 构建 | Vite 7 |
| 样式 | Tailwind CSS 3.4 |
| 组件库 | shadcn/ui · Ant Design 6 · Arco Design 2.66 · MUI 9 |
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
│   ├── sections/                 # 八大展示区块
│   │   ├── ShadcnSection.tsx     # shadcn/ui + Tailwind
│   │   ├── AntdSection.tsx       # Ant Design
│   │   ├── ArcoSection.tsx       # Arco Design
│   │   ├── MuiSection.tsx        # MUI (Material UI)
│   │   ├── LayoutSection.tsx     # 页面结构与布局
│   │   ├── DataSection.tsx       # 数据展示
│   │   ├── FormSection.tsx       # 表单与录入
│   │   └── AnimationSection.tsx  # 动画与特效
│   ├── components/
│   │   ├── ComponentCard.tsx     # ⭐ 组件卡片（中/英文名标注 + 演示区）
│   │   ├── SectionShell.tsx      # 区块外壳（标题 + 网格布局）
│   │   └── ui/                   # 50+ shadcn/ui 组件源码
│   └── index.css                 # 主题变量 + 自定义动画 keyframes
├── tailwind.config.js
└── vite.config.ts
```

## 📚 学习建议

1. **先看整体**：从上到下浏览一遍，对各组件库的风格建立直观印象
2. **再动手玩**：点开对话框、拖动滑块、提交空表单看校验 —— 交互是最好的老师
3. **对照源码**：演示卡片的代码都在 `src/sections/` 下，找到对应区块文件即可看到每个组件的用法
4. **横向对比**：同一个「表格」，分别看看 shadcn/ui、Ant Design、Arco Design 三种实现，理解设计取舍

## 🤝 贡献

欢迎提交 Issue 和 PR！如果你有想看的组件或效果，也欢迎提出建议。

---

<div align="center">

**用 ❤️ 与学习热情构建**

如果这个项目对你有帮助，欢迎点亮 ⭐ Star

</div>
