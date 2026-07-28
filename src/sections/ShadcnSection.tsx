import { useState } from 'react'
import { BellRing, Check, ChevronsUpDown, Info, Rocket, Terminal } from 'lucide-react'
import { toast } from 'sonner'
import { ComponentCard } from '@/components/ComponentCard'
import { SectionShell } from '@/components/SectionShell'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { Toggle } from '@/components/ui/toggle'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'

export function ShadcnSection() {
  const [progress, setProgress] = useState(45)

  return (
    <SectionShell
      id="shadcn"
      title="shadcn/ui + Tailwind CSS"
      titleEn="shadcn/ui + Tailwind"
      desc="基于 Radix UI 无样式组件 + Tailwind 原子化 CSS，组件代码直接拷贝进项目，可完全自定义。风格极简、克制。"
      accent="bg-zinc-900"
      badgeBg="bg-zinc-900 text-zinc-50"
    >
      <ComponentCard zh="按钮" en="Button">
        <Button>主要按钮</Button>
        <Button variant="secondary">次要按钮</Button>
        <Button variant="outline">描边按钮</Button>
        <Button variant="destructive">危险</Button>
        <Button variant="ghost">幽灵</Button>
        <Button variant="link">链接</Button>
      </ComponentCard>

      <ComponentCard zh="徽章" en="Badge">
        <Badge>默认</Badge>
        <Badge variant="secondary">次要</Badge>
        <Badge variant="outline">描边</Badge>
        <Badge variant="destructive">危险</Badge>
      </ComponentCard>

      <ComponentCard zh="输入框 / 文本域" en="Input / Textarea" vertical>
        <Input placeholder="请输入内容…" />
        <Textarea placeholder="多行文本输入…" rows={2} />
      </ComponentCard>

      <ComponentCard zh="开关 / 滑块" en="Switch / Slider" vertical>
        <div className="flex items-center gap-2">
          <Switch id="sh-switch" defaultChecked />
          <Label htmlFor="sh-switch">开启通知</Label>
        </div>
        <Slider defaultValue={[60]} max={100} step={1} />
      </ComponentCard>

      <ComponentCard zh="复选框 / 单选框" en="Checkbox / Radio Group" vertical>
        <div className="flex items-center gap-2">
          <Checkbox id="sh-cb" defaultChecked />
          <Label htmlFor="sh-cb">记住我</Label>
        </div>
        <RadioGroup defaultValue="a" className="flex gap-4">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="a" id="r1" />
            <Label htmlFor="r1">选项 A</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="b" id="r2" />
            <Label htmlFor="r2">选项 B</Label>
          </div>
        </RadioGroup>
      </ComponentCard>

      <ComponentCard zh="标签页" en="Tabs" vertical>
        <Tabs defaultValue="preview">
          <TabsList className="w-full">
            <TabsTrigger value="preview" className="flex-1">预览</TabsTrigger>
            <TabsTrigger value="code" className="flex-1">代码</TabsTrigger>
          </TabsList>
          <TabsContent value="preview" className="p-3 text-sm text-zinc-500">这是预览面板内容。</TabsContent>
          <TabsContent value="code" className="p-3 font-mono text-xs text-zinc-500">npm run dev</TabsContent>
        </Tabs>
      </ComponentCard>

      <ComponentCard zh="手风琴" en="Accordion" vertical>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="a">
            <AccordionTrigger>什么是 shadcn/ui？</AccordionTrigger>
            <AccordionContent>一套可拷贝源码的组件集合，而非传统 npm 组件库。</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>如何定制主题？</AccordionTrigger>
            <AccordionContent>修改 CSS 变量与 Tailwind 配置即可。</AccordionContent>
          </AccordionItem>
        </Accordion>
      </ComponentCard>

      <ComponentCard zh="对话框 / 气泡卡片" en="Dialog / Popover">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">打开对话框</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>对话框 Dialog</DialogTitle>
              <DialogDescription>模态对话框会聚焦内容并遮蔽背景。</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="icon"><ChevronsUpDown className="h-4 w-4" /></Button>
          </PopoverTrigger>
          <PopoverContent className="text-sm">气泡卡片 Popover，轻量浮层。</PopoverContent>
        </Popover>
      </ComponentCard>

      <ComponentCard zh="工具提示 / 切换按钮" en="Tooltip / Toggle">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon"><BellRing className="h-4 w-4" /></Button>
            </TooltipTrigger>
            <TooltipContent>这是一条 Tooltip 提示</TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <Toggle aria-label="toggle">
          <Check className="h-4 w-4" />
        </Toggle>
      </ComponentCard>

      <ComponentCard zh="进度条" en="Progress" vertical>
        <Progress value={progress} />
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.max(0, p - 10))}>-10</Button>
          <Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.min(100, p + 10))}>+10</Button>
        </div>
      </ComponentCard>

      <ComponentCard zh="头像 / 分割线" en="Avatar / Separator">
        <Avatar><AvatarFallback>小明</AvatarFallback></Avatar>
        <Avatar><AvatarFallback className="bg-blue-100 text-blue-600">FE</AvatarFallback></Avatar>
        <Separator orientation="vertical" className="h-8" />
        <Avatar><AvatarFallback className="bg-amber-100 text-amber-600">UI</AvatarFallback></Avatar>
      </ComponentCard>

      <ComponentCard zh="警告提示" en="Alert" vertical>
        <Alert>
          <Terminal className="h-4 w-4" />
          <AlertTitle>提示</AlertTitle>
          <AlertDescription>Alert 用于展示重要的静态信息。</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <Info className="h-4 w-4" />
          <AlertTitle>错误</AlertTitle>
          <AlertDescription>destructive 变体表示危险状态。</AlertDescription>
        </Alert>
      </ComponentCard>

      <ComponentCard zh="骨架屏" en="Skeleton" vertical>
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
        <Skeleton className="h-20 w-full" />
      </ComponentCard>

      <ComponentCard zh="选择器" en="Select" vertical>
        <Select defaultValue="react">
          <SelectTrigger>
            <SelectValue placeholder="选择框架" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="react">React</SelectItem>
            <SelectItem value="vue">Vue</SelectItem>
            <SelectItem value="svelte">Svelte</SelectItem>
          </SelectContent>
        </Select>
      </ComponentCard>

      <ComponentCard zh="轻提示 Toast" en="Sonner (Toast)">
        <Button variant="outline" onClick={() => toast.success('操作成功！', { description: 'Sonner 轻提示示例' })}>
          <Rocket className="mr-2 h-4 w-4" />弹出 Toast
        </Button>
      </ComponentCard>
    </SectionShell>
  )
}
