import { useState, type ReactNode } from 'react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import { Button } from '@/components/ui/button'
import { Anchor, Drawer, Menu } from 'antd'
import {
  AppstoreOutlined,
  HomeOutlined,
  MailOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import { ChevronDown, Slash } from 'lucide-react'
import { ComponentCard } from '@/components/ComponentCard'
import { SectionShell } from '@/components/SectionShell'

/** 迷你线框块 */
function Bar({ className, children }: { className?: string; children?: ReactNode }) {
  return <div className={`rounded ${className ?? ''}`}>{children}</div>
}

export function LayoutSection() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <SectionShell
      id="layout"
      title="页面结构与布局"
      titleEn="Page Structure & Layout"
      desc="页面骨架与导航类组件：前半部分为 Tailwind/CSS 实现的经典布局模式迷你线框，后半部分为各库的页面结构组件。"
      accent="bg-teal-500"
      badgeBg="bg-teal-600 text-white"
    >
      {/* ---------- 布局模式（Tailwind / CSS） ---------- */}

      <ComponentCard zh="圣杯布局" en="Holy Grail Layout" vertical>
        <div className="flex h-36 w-full flex-col gap-1 text-[9px] font-medium text-white">
          <Bar className="flex h-6 items-center justify-center bg-sky-500">Header 页头</Bar>
          <div className="flex flex-1 gap-1">
            <Bar className="flex w-1/4 items-center justify-center bg-teal-500">Nav</Bar>
            <Bar className="flex flex-1 items-center justify-center bg-zinc-300 text-zinc-600">Main 主内容</Bar>
            <Bar className="flex w-1/4 items-center justify-center bg-teal-500">Aside</Bar>
          </div>
          <Bar className="flex h-6 items-center justify-center bg-sky-500">Footer 页脚</Bar>
        </div>
      </ComponentCard>

      <ComponentCard zh="侧边栏布局" en="Sidebar Layout" vertical>
        <div className="flex h-36 w-full gap-1 text-[9px] font-medium text-white">
          <div className="flex w-1/4 flex-col gap-1">
            <Bar className="flex h-5 items-center justify-center bg-indigo-500">Logo</Bar>
            <Bar className="flex flex-1 items-center justify-center bg-indigo-400">Menu 菜单</Bar>
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <Bar className="flex h-5 items-center justify-center bg-sky-500">Header</Bar>
            <Bar className="flex flex-1 items-center justify-center bg-zinc-300 text-zinc-600">Content 内容区</Bar>
          </div>
        </div>
      </ComponentCard>

      <ComponentCard zh="Flex 弹性布局" en="Flexbox Layout" vertical>
        <div className="flex w-full items-center justify-between rounded bg-zinc-100 p-2 text-[9px] text-white">
          <Bar className="flex h-8 w-10 items-center justify-center bg-rose-400">左</Bar>
          <Bar className="flex h-8 w-10 items-center justify-center bg-rose-400">右</Bar>
        </div>
        <div className="flex w-full items-center justify-center gap-2 rounded bg-zinc-100 p-2 text-[9px] text-white">
          <Bar className="flex h-8 w-10 items-center justify-center bg-amber-400">居中</Bar>
          <Bar className="flex h-8 w-10 items-center justify-center bg-amber-400">gap</Bar>
        </div>
        <div className="flex w-full items-end justify-around rounded bg-zinc-100 p-2 pb-1 text-[9px] text-white">
          <Bar className="flex h-8 w-10 items-center justify-center bg-emerald-400">底</Bar>
          <Bar className="flex h-5 w-10 items-center justify-center bg-emerald-400">对</Bar>
          <Bar className="flex h-10 w-10 items-center justify-center bg-emerald-400">齐</Bar>
        </div>
        <p className="text-center text-[10px] text-zinc-400">justify-between / justify-center+gap / items-end</p>
      </ComponentCard>

      <ComponentCard zh="Grid 栅格布局" en="CSS Grid Layout" vertical>
        <div className="grid h-36 w-full grid-cols-4 grid-rows-3 gap-1 text-[9px] font-medium text-white">
          <Bar className="col-span-4 flex items-center justify-center bg-violet-400">grid-column: span 4</Bar>
          <Bar className="col-span-1 row-span-2 flex items-center justify-center bg-violet-500">span 1×2</Bar>
          <Bar className="col-span-2 flex items-center justify-center bg-violet-300 text-violet-700">span 2</Bar>
          <Bar className="col-span-1 row-span-2 flex items-center justify-center bg-violet-500">1×2</Bar>
          <Bar className="col-span-2 flex items-center justify-center bg-violet-300 text-violet-700">span 2</Bar>
        </div>
      </ComponentCard>

      <ComponentCard zh="响应式栅格" en="Responsive Grid" vertical>
        <div className="grid w-full grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
          {['1列', 'sm:2列', 'lg:4列', '自适应'].map((t) => (
            <Bar key={t} className="flex h-10 items-center justify-center bg-sky-400 text-[9px] font-medium text-white">{t}</Bar>
          ))}
        </div>
        <p className="text-center text-[10px] text-zinc-400">grid-cols-1 → sm:grid-cols-2 → lg:grid-cols-4（缩放浏览器窗口查看）</p>
      </ComponentCard>

      <ComponentCard zh="瀑布流布局" en="Masonry (CSS columns)" vertical>
        <div className="w-full columns-3 gap-1.5 text-[9px] font-medium text-white">
          {[14, 8, 18, 10, 16, 12].map((h, i) => (
            <Bar
              key={i}
              className={`mb-1.5 flex w-full items-center justify-center break-inside-avoid ${i % 2 ? 'bg-orange-300' : 'bg-orange-400'}`}
            >
              <span style={{ lineHeight: `${h * 4}px` }}>块{i + 1}</span>
            </Bar>
          ))}
        </div>
        <p className="text-center text-[10px] text-zinc-400">columns-3 + break-inside-avoid</p>
      </ComponentCard>

      <ComponentCard zh="吸顶区块" en="Sticky Section" vertical>
        <div className="h-36 w-full overflow-y-auto rounded border border-zinc-200 text-xs">
          <div className="sticky top-0 z-10 bg-teal-500 px-3 py-1.5 font-medium text-white">吸顶标题 position: sticky</div>
          {Array.from({ length: 8 }, (_, i) => (
            <p key={i} className="border-b border-zinc-100 px-3 py-2 text-zinc-500">列表内容 {i + 1} —— 向下滚动试试</p>
          ))}
        </div>
      </ComponentCard>

      <ComponentCard zh="元素居中技巧" en="Centering Techniques">
        <div className="grid h-20 w-20 place-items-center rounded bg-zinc-100">
          <span className="rounded bg-blue-500 px-1.5 py-0.5 text-[9px] text-white">grid</span>
        </div>
        <div className="flex h-20 w-20 items-center justify-center rounded bg-zinc-100">
          <span className="rounded bg-emerald-500 px-1.5 py-0.5 text-[9px] text-white">flex</span>
        </div>
        <div className="relative h-20 w-20 rounded bg-zinc-100">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded bg-violet-500 px-1.5 py-0.5 text-[9px] text-white">absolute</span>
        </div>
      </ComponentCard>

      <ComponentCard zh="多栏页脚" en="Footer Layout" vertical>
        <div className="flex h-36 w-full flex-col gap-1">
          <div className="flex flex-1 gap-1">
            {['产品', '文档', '关于'].map((t) => (
              <Bar key={t} className="flex flex-1 items-center justify-center bg-zinc-700 text-[9px] font-medium text-zinc-200">{t} 链接组</Bar>
            ))}
            <Bar className="flex flex-[1.5] items-center justify-center bg-zinc-600 text-[9px] font-medium text-zinc-200">订阅框</Bar>
          </div>
          <Bar className="flex h-5 items-center justify-center bg-zinc-800 text-[9px] text-zinc-300">© 版权信息栏</Bar>
        </div>
      </ComponentCard>

      {/* ---------- 页面结构组件 ---------- */}

      <ComponentCard zh="面包屑导航" en="Breadcrumb (shadcn/ui)" vertical>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="#layout">首页</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator><Slash className="h-3 w-3" /></BreadcrumbSeparator>
            <BreadcrumbItem><BreadcrumbLink href="#layout">组件库</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator><Slash className="h-3 w-3" /></BreadcrumbSeparator>
            <BreadcrumbItem><BreadcrumbPage>面包屑</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <p className="text-center text-[10px] text-zinc-400">表达「当前页面在站点层级中的位置」</p>
      </ComponentCard>

      <ComponentCard zh="导航菜单" en="Menu / Navigation (Ant Design)" vertical>
        <Menu
          mode="horizontal"
          defaultSelectedKeys={['home']}
          style={{ width: '100%', border: 'none' }}
          items={[
            { key: 'home', icon: <HomeOutlined />, label: '首页' },
            { key: 'app', icon: <AppstoreOutlined />, label: '应用' },
            {
              key: 'sub',
              icon: <SettingOutlined />,
              label: '设置',
              children: [
                { key: 's1', label: '账号设置' },
                { key: 's2', label: '偏好设置' },
              ],
            },
            { key: 'mail', icon: <MailOutlined />, label: '消息' },
          ]}
        />
      </ComponentCard>

      <ComponentCard zh="下拉菜单" en="Dropdown Menu (shadcn/ui)">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">我的账户 <ChevronDown className="ml-1 h-3.5 w-3.5" /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>账户</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>个人资料</DropdownMenuItem>
            <DropdownMenuItem>订阅管理</DropdownMenuItem>
            <DropdownMenuItem>退出登录</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ComponentCard>

      <ComponentCard zh="抽屉" en="Drawer (Ant Design)">
        <Button variant="outline" onClick={() => setDrawerOpen(true)}>打开右侧抽屉</Button>
        <Drawer title="抽屉 Drawer" placement="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <p>从屏幕边缘滑出的浮层，常用于详情、筛选、设置面板。</p>
        </Drawer>
      </ComponentCard>

      <ComponentCard zh="锚点导航" en="Anchor (Ant Design)" vertical>
        <Anchor
          affix={false}
          items={[
            { key: 'shadcn', href: '#shadcn', title: 'shadcn/ui' },
            { key: 'antd', href: '#antd', title: 'Ant Design' },
            { key: 'arco', href: '#arco', title: 'Arco Design' },
            { key: 'mui', href: '#mui', title: 'MUI' },
            { key: 'animation', href: '#animation', title: '动画特效' },
          ]}
        />
        <p className="text-center text-[10px] text-zinc-400">点击可跳转到本页对应区块</p>
      </ComponentCard>

      <ComponentCard zh="可拖拽分栏" en="Resizable Panels (shadcn/ui)" vertical>
        <ResizablePanelGroup orientation="horizontal" className="h-32 w-full rounded-lg border border-zinc-200">
          <ResizablePanel defaultSize={30}>
            <div className="flex h-full items-center justify-center bg-zinc-50 text-xs text-zinc-500">左侧面板</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={70}>
            <ResizablePanelGroup orientation="vertical">
              <ResizablePanel defaultSize={50}>
                <div className="flex h-full items-center justify-center text-xs text-zinc-500">右上</div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={50}>
                <div className="flex h-full items-center justify-center bg-zinc-50 text-xs text-zinc-500">右下</div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
        <p className="text-center text-[10px] text-zinc-400">拖动分隔条调整面板尺寸</p>
      </ComponentCard>
    </SectionShell>
  )
}
