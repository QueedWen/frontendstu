import { useState } from 'react'
import {
  App as AntdApp,
  Alert,
  Avatar,
  Button,
  ConfigProvider,
  DatePicker,
  Input,
  Modal,
  Pagination,
  Progress,
  Rate,
  Segmented,
  Slider,
  Space,
  Statistic,
  Steps,
  Switch,
  Tag,
  Timeline,
  Tooltip,
} from 'antd'
import zhCN from 'antd/locale/zh_CN'
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  LikeOutlined,
  SmileOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { ComponentCard } from '@/components/ComponentCard'
import { SectionShell } from '@/components/SectionShell'

function AntdCards() {
  const { message } = AntdApp.useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [rate, setRate] = useState(3)

  return (
    <>
      <ComponentCard zh="按钮" en="Button">
        <Button type="primary">主要按钮</Button>
        <Button>默认按钮</Button>
        <Button type="dashed">虚线按钮</Button>
        <Button type="link">链接</Button>
        <Button danger>危险</Button>
      </ComponentCard>

      <ComponentCard zh="标签" en="Tag">
        <Tag color="blue">蓝色</Tag>
        <Tag color="success" icon={<CheckCircleOutlined />}>成功</Tag>
        <Tag color="warning">警告</Tag>
        <Tag color="error">错误</Tag>
        <Tag color="processing">进行中</Tag>
      </ComponentCard>

      <ComponentCard zh="输入框" en="Input" vertical>
        <Input placeholder="基础输入框" prefix={<UserOutlined />} />
        <Input.Search placeholder="搜索输入框" allowClear />
      </ComponentCard>

      <ComponentCard zh="评分 / 滑动输入" en="Rate / Slider" vertical>
        <Rate value={rate} onChange={setRate} />
        <Slider defaultValue={40} />
      </ComponentCard>

      <ComponentCard zh="步骤条" en="Steps" vertical>
        <Steps
          current={1}
          size="small"
          items={[
            { title: '已完成' },
            { title: '进行中' },
            { title: '待处理' },
          ]}
        />
      </ComponentCard>

      <ComponentCard zh="时间轴" en="Timeline" vertical>
        <Timeline
          items={[
            { children: '创建项目 2026-01', color: 'green' },
            { children: '开发联调 2026-03' },
            { dot: <ClockCircleOutlined />, children: '上线发布 2026-07', color: 'blue' },
          ]}
        />
      </ComponentCard>

      <ComponentCard zh="全局提示 / 对话框" en="Message / Modal">
        <Button type="primary" onClick={() => message.success('这是一条成功提示！')}>
          弹出 Message
        </Button>
        <Button onClick={() => setModalOpen(true)}>打开 Modal</Button>
        <Modal title="对话框 Modal" open={modalOpen} onOk={() => setModalOpen(false)} onCancel={() => setModalOpen(false)}>
          <p>Ant Design 的模态对话框，支持拖拽与多种尺寸。</p>
        </Modal>
      </ComponentCard>

      <ComponentCard zh="进度条 / 进度环" en="Progress">
        <Progress percent={70} status="active" style={{ width: 140 }} />
        <Progress type="circle" percent={66} size={70} />
      </ComponentCard>

      <ComponentCard zh="统计数值" en="Statistic">
        <Statistic title="活跃用户" value={112893} />
        <Statistic title="好评率" value={93} suffix="%" prefix={<LikeOutlined />} />
      </ComponentCard>

      <ComponentCard zh="日期选择器" en="DatePicker" vertical>
        <DatePicker placeholder="选择日期" style={{ width: '100%' }} />
        <DatePicker.RangePicker style={{ width: '100%' }} />
      </ComponentCard>

      <ComponentCard zh="警告提示" en="Alert" vertical>
        <Alert title="成功提示" type="success" showIcon />
        <Alert title="错误提示" type="error" showIcon icon={<SmileOutlined />} />
      </ComponentCard>

      <ComponentCard zh="分页" en="Pagination" vertical>
        <Pagination defaultCurrent={2} total={80} size="small" />
      </ComponentCard>

      <ComponentCard zh="分段控制器 / 开关" en="Segmented / Switch" vertical>
        <Segmented options={['每日', '每周', '每月']} defaultValue="每周" />
        <Space>
          <Switch defaultChecked />
          <Switch defaultChecked disabled />
        </Space>
      </ComponentCard>

      <ComponentCard zh="头像 / 文字提示" en="Avatar / Tooltip">
        <Avatar size={40} icon={<UserOutlined />} />
        <Avatar size={40} style={{ backgroundColor: '#1677ff' }}>Ant</Avatar>
        <Tooltip title="Ant Design Tooltip">
          <Button>悬停查看提示</Button>
        </Tooltip>
      </ComponentCard>
    </>
  )
}

export function AntdSection() {
  return (
    <ConfigProvider locale={zhCN}>
      <AntdApp>
        <SectionShell
          id="antd"
          title="Ant Design"
          titleEn="Ant Design (antd)"
          desc="蚂蚁集团出品的企业级组件库，开箱即用、风格统一，中后台系统首选。主题色为经典「拂晓蓝 #1677FF」。"
          accent="bg-[#1677ff]"
          badgeBg="bg-[#1677ff] text-white"
        >
          <AntdCards />
        </SectionShell>
      </AntdApp>
    </ConfigProvider>
  )
}
