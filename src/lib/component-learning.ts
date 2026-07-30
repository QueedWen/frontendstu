import animationSource from '@/sections/AnimationSection.tsx?raw'
import antdSource from '@/sections/AntdSection.tsx?raw'
import arcoSource from '@/sections/ArcoSection.tsx?raw'
import dataSource from '@/sections/DataSection.tsx?raw'
import formSource from '@/sections/FormSection.tsx?raw'
import layoutSource from '@/sections/LayoutSection.tsx?raw'
import muiSource from '@/sections/MuiSection.tsx?raw'
import shadcnSource from '@/sections/ShadcnSection.tsx?raw'
import typographySource from '@/sections/TypographySection.tsx?raw'

const SECTION_SOURCES: Record<string, string> = {
  animation: animationSource,
  antd: antdSource,
  arco: arcoSource,
  data: dataSource,
  form: formSource,
  layout: layoutSource,
  mui: muiSource,
  shadcn: shadcnSource,
  typography: typographySource,
}

export const GALLERY_SECTIONS = [
  { id: 'shadcn', title: 'shadcn/ui', titleEn: 'shadcn/ui + Tailwind', group: 'library' },
  { id: 'antd', title: 'Ant Design', titleEn: 'Ant Design', group: 'library' },
  { id: 'arco', title: 'Arco Design', titleEn: 'Arco Design', group: 'library' },
  { id: 'mui', title: 'MUI', titleEn: 'Material UI', group: 'library' },
  { id: 'layout', title: '页面结构', titleEn: 'Layout & Structure', group: 'topic' },
  { id: 'typography', title: '文字排版', titleEn: 'Typography & Reading', group: 'topic' },
  { id: 'data', title: '数据展示', titleEn: 'Data Display', group: 'topic' },
  { id: 'form', title: '表单录入', titleEn: 'Form & Input', group: 'topic' },
  { id: 'animation', title: '动画特效', titleEn: 'Animations & Effects', group: 'topic' },
] as const

export type GallerySectionId = (typeof GALLERY_SECTIONS)[number]['id']
export type GalleryDifficulty = '基础' | '进阶' | '实战'

export interface GalleryComponentMeta {
  sectionId: GallerySectionId
  sectionTitle: string
  sectionTitleEn: string
  zh: string
  en: string
  difficulty: GalleryDifficulty
  anchor: string
  searchText: string
}

const SECTION_TECH: Record<string, string> = {
  animation: 'React、Tailwind CSS 与 Framer Motion',
  antd: 'Ant Design',
  arco: 'Arco Design',
  data: 'React 与当前示例所使用的组件库',
  form: 'React 与当前示例所使用的表单组件库',
  layout: 'React 与 Tailwind CSS',
  mui: 'MUI（Material UI）',
  shadcn: 'shadcn/ui 与 Tailwind CSS',
  typography: 'React、语义 HTML、Tailwind CSS 与当前示例所使用的公开组件 API',
}

const SECTION_KEYWORDS: Record<GallerySectionId, string> = {
  animation: '动画 动效 motion transition keyframes gesture 视觉效果',
  antd: '蚂蚁 企业级 中后台 antd',
  arco: '字节跳动 企业级 中后台 arco',
  data: '数据 展示 表格 图表 列表 信息 dashboard',
  form: '表单 录入 校验 输入 选择 上传 validation',
  layout: '页面 布局 结构 导航 flex grid css',
  mui: 'material google mui',
  shadcn: 'radix tailwind shadcn 基础组件',
  typography: '文字 排版 标题 正文 长文 数字 金额 引用 脚注 条款 修订 diff 中英文 typography reading',
}

const PRACTICE_PATTERN =
  /Legal Clause Typography|Editorial Diff Typography|Citation and Footnote Typography|Mixed-script Technical Typography|AI Knowledge Governance Workspace|AI Document Verification Workspace|Agent Run Control Center|Model Evaluation Workbench|Multi-step Application Wizard|Resource Scheduling Workbench|AI Editorial Workbench|Project Delivery Board|Holy Grail|Masonry|Responsive Grid|Resizable Panels|Bar Chart|Table \(Ant Design\)|Tree \(Ant Design\)|Carousel \(Ant Design\)|Form \+ Validation|Cascader|Transfer|Upload Dragger|Drag Gesture|Count Up|Stagger Children|Fade In Up|3D Flip/i
const INTERMEDIATE_PATTERN =
  /Dialog|Popover|Tabs|Accordion|Select|DatePicker|Timeline|Stepper|Menu|Drawer|Anchor|Chart|Table|Calendar|Form|Autocomplete|OTP|Tooltip|Snackbar|Progress|Descriptions|Collapse|Navigation/i

function deriveDifficulty(sectionId: GallerySectionId, englishName: string): GalleryDifficulty {
  if (PRACTICE_PATTERN.test(englishName)) return '实战'
  if (INTERMEDIATE_PATTERN.test(englishName)) return '进阶'
  if (
    sectionId === 'layout' ||
    sectionId === 'typography' ||
    sectionId === 'data' ||
    sectionId === 'form' ||
    sectionId === 'animation'
  ) {
    return '进阶'
  }
  return '基础'
}

function toAnchor(sectionId: GallerySectionId, englishName: string, index: number) {
  const slug = englishName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  return `component-${sectionId}-${slug || index + 1}`
}

function extractAttribute(attributes: string, name: string) {
  const match = attributes.match(new RegExp(`\\b${name}=(["'])(.*?)\\1`))
  return match?.[2] ?? ''
}

function createComponentCatalog() {
  return GALLERY_SECTIONS.flatMap((section) => {
    const source = SECTION_SOURCES[section.id]
    const cardPattern = /<ComponentCard\b([\s\S]*?)>/g
    const items: GalleryComponentMeta[] = []
    let match = cardPattern.exec(source)

    while (match) {
      const zh = extractAttribute(match[1], 'zh')
      const en = extractAttribute(match[1], 'en')

      if (zh && en) {
        const difficulty = deriveDifficulty(section.id, en)
        items.push({
          sectionId: section.id,
          sectionTitle: section.title,
          sectionTitleEn: section.titleEn,
          zh,
          en,
          difficulty,
          anchor: toAnchor(section.id, en, items.length),
          searchText: [
            zh,
            en,
            section.title,
            section.titleEn,
            difficulty,
            SECTION_KEYWORDS[section.id],
          ]
            .join(' ')
            .toLocaleLowerCase(),
        })
      }

      match = cardPattern.exec(source)
    }

    return items
  })
}

export const COMPONENT_CATALOG = createComponentCatalog()

export function matchesCatalogQuery(item: GalleryComponentMeta, query: string) {
  const terms = query
    .trim()
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter(Boolean)

  return terms.length === 0 || terms.every((term) => item.searchText.includes(term))
}

export function findCatalogItem(sectionId: string, zh: string) {
  return COMPONENT_CATALOG.find((item) => item.sectionId === sectionId && item.zh === zh)
}

function findOpeningTagEnd(source: string, start: number) {
  let quote: '"' | "'" | null = null
  let braceDepth = 0

  for (let index = start; index < source.length; index += 1) {
    const char = source[index]
    const previous = source[index - 1]

    if (quote) {
      if (char === quote && previous !== '\\') quote = null
      continue
    }

    if (char === '"' || char === "'") {
      quote = char
      continue
    }

    if (char === '{') braceDepth += 1
    if (char === '}') braceDepth = Math.max(0, braceDepth - 1)
    if (char === '>' && braceDepth === 0) return index
  }

  return -1
}

function dedent(source: string) {
  const lines = source
    .replace(/^\s*\n/, '')
    .replace(/\n\s*$/, '')
    .split('\n')

  const indents = lines
    .filter((line) => line.trim().length > 0)
    .map((line) => line.match(/^\s*/)?.[0].length ?? 0)
  const smallestIndent = indents.length > 0 ? Math.min(...indents) : 0

  return lines.map((line) => line.slice(smallestIndent)).join('\n')
}

export function extractComponentExample(sectionId: string, zh: string) {
  const source = SECTION_SOURCES[sectionId]
  if (!source) return ''

  const doubleQuoted = source.indexOf(`zh="${zh}"`)
  const singleQuoted = source.indexOf(`zh='${zh}'`)
  const attributeIndex = [doubleQuoted, singleQuoted]
    .filter((index) => index >= 0)
    .sort((a, b) => a - b)[0]

  if (attributeIndex === undefined) return ''

  const openingTagStart = source.lastIndexOf('<ComponentCard', attributeIndex)
  const openingTagEnd = findOpeningTagEnd(source, openingTagStart)
  const closingTagStart = source.indexOf('</ComponentCard>', openingTagEnd)

  if (openingTagStart < 0 || openingTagEnd < 0 || closingTagStart < 0) return ''

  return dedent(source.slice(openingTagEnd + 1, closingTagStart))
}

function inferTechnology(sectionId: string, englishName: string) {
  const parentheticalParts = Array.from(englishName.matchAll(/\(([^)]+)\)/g), (match) => match[1])
  const libraryHint = parentheticalParts.find((part) =>
    /shadcn|Ant Design|Arco|MUI|Recharts|Tailwind|Framer Motion/i.test(part),
  )

  return libraryHint ?? SECTION_TECH[sectionId] ?? 'React 与 TypeScript'
}

interface PromptOptions {
  sectionId: string
  sectionTitle: string
  sectionTitleEn: string
  zh: string
  en: string
  code: string
}

export function buildComponentPrompt({
  sectionId,
  sectionTitle,
  sectionTitleEn,
  zh,
  en,
  code,
}: PromptOptions) {
  const technology = inferTechnology(sectionId, en)
  const referenceCode = code || '// 当前卡片没有可自动提取的源码片段'

  return `你是一名资深 React + TypeScript 前端工程师。请使用 ${technology}，实现一个可复用的「${zh}（${en}）」组件或页面示例。

## 我的业务上下文

- 业务场景：【请填写，例如“后台订单管理页”】
- 目标用户：【请填写】
- 数据结构或接口：【请填写；没有可写“使用本地模拟数据”】
- 视觉要求：【请填写；没有可写“沿用组件库默认主题”】
- 特殊交互：【请填写】

## 项目环境

- React 19 + TypeScript
- Vite + Tailwind CSS
- 学习分类：${sectionTitle}（${sectionTitleEn}）

## 实现要求

1. 输出完整、可直接运行的组件代码，包含必要的 import、类型和模拟数据。
2. 展示核心用法，并覆盖 loading、disabled、empty、error 等适用状态；不适用时请说明原因。
3. 优先采用受控组件写法，并解释关键 Props、事件和状态设计。
4. 保证响应式布局、键盘操作、焦点样式和基本 ARIA 可访问性。
5. 避免无意义封装，说明常见坑、适用场景以及不建议使用它的情况。
6. 最后给出一个贴近真实业务的扩展练习，并列出验收标准。

## 当前画廊中的用法片段

\`\`\`tsx
${referenceCode}
\`\`\`

请先简要说明实现方案，再给出代码和使用说明。`
}
