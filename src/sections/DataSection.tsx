import { useState } from 'react'
import {
  Table as ShTable,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Calendar } from '@/components/ui/calendar'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'
import { Avatar, Card, Carousel, Collapse, Descriptions, List, QRCode, Table, Tree, Typography } from 'antd'
import { Table as ArcoTable } from '@arco-design/web-react'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Card as MuiCard,
  CardActions,
  CardContent,
  Button as MuiButton,
  Typography as MuiTypography,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { ComponentCard } from '@/components/ComponentCard'
import { SectionShell } from '@/components/SectionShell'

const chartConfig = {
  views: { label: '访问量', color: '#0ea5e9' },
} satisfies ChartConfig

const chartData = [
  { day: '周一', views: 186 },
  { day: '周二', views: 305 },
  { day: '周三', views: 237 },
  { day: '周四', views: 273 },
  { day: '周五', views: 209 },
]

const carouselSlides = [
  {
    src: `${import.meta.env.BASE_URL}images/carousel-mountain.jpg`,
    alt: '雪山环绕的蓝色湖泊',
    title: '雪山湖泊',
  },
  {
    src: `${import.meta.env.BASE_URL}images/carousel-forest.jpg`,
    alt: '阳光穿过茂密森林',
    title: '林间晨光',
  },
  {
    src: `${import.meta.env.BASE_URL}images/carousel-coast.jpg`,
    alt: '夕阳下的礁石海岸',
    title: '海岸日落',
  },
]

const antdColumns = [
  { title: '姓名', dataIndex: 'name', key: 'name' },
  { title: '年龄', dataIndex: 'age', key: 'age', sorter: (a: { age: number }, b: { age: number }) => a.age - b.age },
  { title: '城市', dataIndex: 'city', key: 'city' },
]
const antdData = [
  { key: '1', name: '张三', age: 28, city: '北京' },
  { key: '2', name: '李四', age: 34, city: '上海' },
  { key: '3', name: '王五', age: 23, city: '杭州' },
]

const arcoColumns = [
  { title: '语言', dataIndex: 'lang' },
  { title: '热度', dataIndex: 'hot' },
]
const arcoData = [
  { key: '1', lang: 'TypeScript', hot: '★★★★★' },
  { key: '2', lang: 'Python', hot: '★★★★' },
  { key: '3', lang: 'Rust', hot: '★★★☆' },
]

export function DataSection() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  return (
    <SectionShell
      id="data"
      title="数据展示"
      titleEn="Data Display"
      desc="中后台页面最常用的数据呈现组件：表格、列表、树、描述列表、图表等。覆盖 shadcn/ui、Ant Design、Arco Design 与 MUI。"
      accent="bg-orange-500"
      badgeBg="bg-orange-500 text-white"
    >
      <ComponentCard zh="基础表格" en="Table (shadcn/ui)" vertical>
        <ShTable>
          <TableCaption>本周任务清单</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>任务</TableHead>
              <TableHead>状态</TableHead>
              <TableHead className="text-right">工时</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow><TableCell>页面开发</TableCell><TableCell>进行中</TableCell><TableCell className="text-right">6h</TableCell></TableRow>
            <TableRow><TableCell>接口联调</TableCell><TableCell>待开始</TableCell><TableCell className="text-right">4h</TableCell></TableRow>
            <TableRow><TableCell>视觉走查</TableCell><TableCell>已完成</TableCell><TableCell className="text-right">2h</TableCell></TableRow>
          </TableBody>
        </ShTable>
      </ComponentCard>

      <ComponentCard zh="日历" en="Calendar (shadcn/ui)">
        <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border border-zinc-200" />
      </ComponentCard>

      <ComponentCard zh="柱状图表" en="Bar Chart (shadcn/ui + Recharts)" vertical>
        <ChartContainer config={chartConfig} className="h-40 w-full">
          <BarChart data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={10} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="views" fill="var(--color-views)" radius={4} />
          </BarChart>
        </ChartContainer>
      </ComponentCard>

      <ComponentCard zh="数据表格" en="Table (Ant Design)" vertical>
        <Table columns={antdColumns} dataSource={antdData} pagination={false} size="small" style={{ width: '100%' }} />
        <p className="text-center text-[10px] text-zinc-400">点击「年龄」列头可排序</p>
      </ComponentCard>

      <ComponentCard zh="描述列表" en="Descriptions (Ant Design)" vertical>
        <Descriptions
          size="small"
          column={2}
          bordered
          style={{ width: '100%' }}
          items={[
            { key: '1', label: '用户名', children: 'frontend_stu' },
            { key: '2', label: '角色', children: '开发者' },
            { key: '3', label: '注册时间', children: '2026-07-29' },
            { key: '4', label: '状态', children: '已激活' },
          ]}
        />
      </ComponentCard>

      <ComponentCard zh="树形控件" en="Tree (Ant Design)" vertical>
        <Tree
          defaultExpandAll
          checkable
          style={{ width: '100%' }}
          treeData={[
            {
              title: 'src 源码目录',
              key: 'src',
              children: [
                { title: 'components 组件', key: 'c', children: [{ title: 'Button.tsx', key: 'b' }] },
                { title: 'pages 页面', key: 'p' },
                { title: 'hooks 钩子', key: 'h' },
              ],
            },
          ]}
        />
      </ComponentCard>

      <ComponentCard zh="列表" en="List (Ant Design)" vertical>
        <List
          size="small"
          style={{ width: '100%' }}
          dataSource={[
            { title: 'React 19 新特性速览', desc: '2 小时前' },
            { title: 'Tailwind CSS 实战技巧', desc: '昨天' },
            { title: '组件库选型指南', desc: '3 天前' },
          ]}
          renderItem={(item) => (
            <List.Item>
              <List.Item.Meta
                avatar={<Avatar style={{ backgroundColor: '#1677ff' }}>{item.title[0]}</Avatar>}
                title={item.title}
                description={item.desc}
              />
            </List.Item>
          )}
        />
      </ComponentCard>

      <ComponentCard zh="折叠面板" en="Collapse (Ant Design)" vertical>
        <Collapse
          style={{ width: '100%' }}
          defaultActiveKey={['1']}
          items={[
            { key: '1', label: '如何学习组件库？', children: '先看官方文档的组件总览，再逐个动手试。' },
            { key: '2', label: '需要全部记住吗？', children: '不需要，知道「有什么、去哪查」即可。' },
          ]}
        />
      </ComponentCard>

      <ComponentCard zh="轮播图" en="Carousel (Ant Design)" vertical>
        <div className="w-full min-w-0">
          <Carousel autoplay style={{ width: '100%' }}>
            {carouselSlides.map((slide) => (
              <div key={slide.src}>
                <div className="relative h-36 overflow-hidden rounded-lg">
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-sm font-medium text-white">
                    {slide.title}
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </ComponentCard>

      <ComponentCard zh="二维码 / 排版" en="QRCode / Typography (Ant Design)">
        <QRCode value="https://ui.shadcn.com" size={88} />
        <Typography.Paragraph copyable ellipsis={{ rows: 2 }} style={{ width: 130, margin: 0, fontSize: 12 }}>
          Typography 支持省略、复制、编辑等交互能力。
        </Typography.Paragraph>
      </ComponentCard>

      <ComponentCard zh="简洁表格" en="Table (Arco Design)" vertical>
        <ArcoTable columns={arcoColumns} data={arcoData} pagination={false} size="small" border={false} />
      </ComponentCard>

      <ComponentCard zh="卡片" en="Card (MUI)" vertical>
        <MuiCard variant="outlined" sx={{ width: '100%' }}>
          <CardContent>
            <MuiTypography variant="subtitle1" sx={{ fontWeight: 600 }}>Material Card</MuiTypography>
            <MuiTypography variant="body2" color="text.secondary">
              卡片是承载内容与操作的容器，由内容区与操作区组成。
            </MuiTypography>
          </CardContent>
          <CardActions>
            <MuiButton size="small">了解详情</MuiButton>
            <MuiButton size="small" color="secondary">分享</MuiButton>
          </CardActions>
        </MuiCard>
      </ComponentCard>

      <ComponentCard zh="手风琴" en="Accordion (MUI)" vertical>
        <Accordion sx={{ width: '100%' }} defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <MuiTypography variant="body2">MUI 手风琴面板</MuiTypography>
          </AccordionSummary>
          <AccordionDetails>
            <MuiTypography variant="body2" color="text.secondary">
              与 Collapse 类似，用于分组展示可折叠内容。
            </MuiTypography>
          </AccordionDetails>
        </Accordion>
      </ComponentCard>

      <ComponentCard zh="信息卡片" en="Card (Ant Design)" vertical>
        <Card
          size="small"
          title="卡片标题"
          extra={<a href="#data">更多</a>}
          style={{ width: '100%' }}
          actions={[<span key="a">设置</span>, <span key="b">编辑</span>, <span key="c">分享</span>]}
        >
          <p className="m-0 text-xs text-zinc-500">带标题、右上角操作区与底部操作栏的经典卡片结构。</p>
        </Card>
      </ComponentCard>
    </SectionShell>
  )
}
