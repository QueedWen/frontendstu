import { useState } from 'react'
import '@arco-design/web-react/dist/css/arco.css'
import {
  Avatar,
  Badge,
  Button,
  Empty,
  Input,
  Message,
  Modal,
  Progress,
  Rate,
  Slider,
  Space,
  Spin,
  Steps,
  Switch,
  Tag,
  Timeline,
  Tooltip,
} from '@arco-design/web-react'
import { IconClockCircle, IconThumbUp, IconUser } from '@arco-design/web-react/icon'
import { ComponentCard } from '@/components/ComponentCard'
import { SectionShell } from '@/components/SectionShell'

const { Step } = Steps

export function ArcoSection() {
  const [visible, setVisible] = useState(false)

  return (
    <SectionShell
      id="arco"
      title="Arco Design"
      titleEn="Arco Design (字节跳动)"
      desc="字节跳动出品的企业级设计系统，风格年轻现代，图标体系完整，默认主题色为「Arco 蓝 #165DFF」。"
      accent="bg-[#165dff]"
      badgeBg="bg-[#165dff] text-white"
    >
      <ComponentCard zh="按钮" en="Button">
        <Button type="primary">主要按钮</Button>
        <Button type="secondary">次要按钮</Button>
        <Button type="dashed">虚线按钮</Button>
        <Button type="text">文字</Button>
        <Button status="danger">危险</Button>
      </ComponentCard>

      <ComponentCard zh="标签" en="Tag">
        <Tag color="arcoblue">蓝色</Tag>
        <Tag color="green">绿色</Tag>
        <Tag color="orange">橙色</Tag>
        <Tag color="red" closable>可关闭</Tag>
      </ComponentCard>

      <ComponentCard zh="输入框" en="Input" vertical>
        <Input placeholder="基础输入框" prefix={<IconUser />} allowClear />
        <Input.Search placeholder="搜索输入框" searchButton />
      </ComponentCard>

      <ComponentCard zh="全局提示 / 对话框" en="Message / Modal">
        <Button type="primary" onClick={() => Message.success({ content: 'Arco 全局提示！' })}>
          弹出 Message
        </Button>
        <Button onClick={() => setVisible(true)}>打开 Modal</Button>
        <Modal title="对话框 Modal" visible={visible} onOk={() => setVisible(false)} onCancel={() => setVisible(false)}>
          <p>Arco Design 的模态对话框。</p>
        </Modal>
      </ComponentCard>

      <ComponentCard zh="徽标数 / 头像" en="Badge / Avatar">
        <Badge count={9}><Avatar shape="square"><IconUser /></Avatar></Badge>
        <Badge count={99} maxCount={66}><Avatar shape="square">A</Avatar></Badge>
        <Badge dot><Avatar shape="square">B</Avatar></Badge>
      </ComponentCard>

      <ComponentCard zh="步骤条" en="Steps" vertical>
        <Steps current={2} size="small">
          <Step title="提交订单" />
          <Step title="支付中" />
          <Step title="完成" />
        </Steps>
      </ComponentCard>

      <ComponentCard zh="时间轴" en="Timeline" vertical>
        <Timeline>
          <Timeline.Item dot={<IconClockCircle />}>需求评审 2026-05</Timeline.Item>
          <Timeline.Item>视觉设计 2026-06</Timeline.Item>
          <Timeline.Item dotColor="arcoblue">开发上线 2026-07</Timeline.Item>
        </Timeline>
      </ComponentCard>

      <ComponentCard zh="进度条 / 加载" en="Progress / Spin">
        <Progress percent={0.6} style={{ width: 150 }} />
        <Spin size={28} />
        <Progress percent={0.8} status="error" style={{ width: 150 }} />
      </ComponentCard>

      <ComponentCard zh="评分 / 滑块" en="Rate / Slider" vertical>
        <Rate defaultValue={4} />
        <Slider defaultValue={30} />
      </ComponentCard>

      <ComponentCard zh="开关 / 文字提示" en="Switch / Tooltip">
        <Switch defaultChecked />
        <Switch type="round" checkedIcon={<IconThumbUp />} defaultChecked />
        <Tooltip content="Arco Tooltip 提示">
          <Button>悬停查看</Button>
        </Tooltip>
      </ComponentCard>

      <ComponentCard zh="空状态" en="Empty" vertical>
        <Empty description="暂无数据" />
      </ComponentCard>

      <ComponentCard zh="加载中" en="Spin (加载态)">
        <Spin dot />
        <Space size="large">
          <Spin size={20} />
          <Spin size={32} />
        </Space>
      </ComponentCard>
    </SectionShell>
  )
}
