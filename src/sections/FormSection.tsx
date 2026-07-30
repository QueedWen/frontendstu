import { useState } from 'react'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group'
import {
  AutoComplete,
  Button,
  Cascader,
  Checkbox,
  ColorPicker,
  Form,
  Input,
  InputNumber,
  Radio,
  Select,
  TimePicker,
  Transfer,
  Upload,
} from 'antd'
import { InboxOutlined, LockOutlined, UserOutlined } from '@ant-design/icons'
import { Form as ArcoForm, Input as ArcoInput, Select as ArcoSelect } from '@arco-design/web-react'
import { Autocomplete, TextField } from '@mui/material'
import { ComponentCard } from '@/components/ComponentCard'
import { SectionShell } from '@/components/SectionShell'

const transferMock = Array.from({ length: 6 }, (_, i) => ({
  key: String(i),
  title: `候选项 ${i + 1}`,
}))

export function FormSection() {
  const [transferTarget, setTransferTarget] = useState<string[]>(['1', '3'])

  return (
    <SectionShell
      id="form"
      title="表单与录入"
      titleEn="Form & Data Input"
      desc="表单是中后台交互的核心：校验、联动选择、穿梭框、上传等。对比 Ant Design、Arco Design、MUI 与 shadcn/ui 的不同写法。"
      accent="bg-rose-500"
      badgeBg="bg-rose-500 text-white"
    >
      <ComponentCard zh="登录表单（带校验）" en="Form + Validation (Ant Design)" vertical>
        <Form
          size="small"
          style={{ width: '100%' }}
          onFinish={(v) => alert(`提交成功：${JSON.stringify(v)}`)}
        >
          <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input prefix={<UserOutlined />} placeholder="用户名（必填）" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, min: 6, message: '密码至少 6 位' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="密码（至少 6 位）" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>登录（试试空值提交看校验）</Button>
        </Form>
      </ComponentCard>

      <ComponentCard zh="简洁表单" en="Form (Arco Design)" vertical>
        <ArcoForm size="small" style={{ width: '100%' }} layout="vertical">
          <ArcoForm.Item label="昵称" field="nickname" rules={[{ required: true, message: '昵称必填' }]}>
            <ArcoInput placeholder="Arco 的 Form 写法" />
          </ArcoForm.Item>
          <ArcoForm.Item label="城市" field="city">
            <ArcoSelect placeholder="请选择" options={['北京', '上海', '深圳']} />
          </ArcoForm.Item>
        </ArcoForm>
      </ComponentCard>

      <ComponentCard zh="选择器（单选 / 多选）" en="Select (Ant Design)" vertical>
        <Select
          placeholder="单选"
          style={{ width: '100%' }}
          options={[{ value: 'react', label: 'React' }, { value: 'vue', label: 'Vue' }, { value: 'ng', label: 'Angular' }]}
        />
        <Select
          mode="tags"
          placeholder="多选（可输入新标签）"
          style={{ width: '100%' }}
          defaultValue={['ts']}
          options={[{ value: 'ts', label: 'TypeScript' }, { value: 'css', label: 'CSS' }]}
        />
      </ComponentCard>

      <ComponentCard zh="级联选择" en="Cascader (Ant Design)" vertical>
        <Cascader
          style={{ width: '100%' }}
          placeholder="省 / 市 / 区"
          options={[
            {
              value: 'zj', label: '浙江省',
              children: [
                { value: 'hz', label: '杭州市', children: [{ value: 'xihu', label: '西湖区' }, { value: 'gongshu', label: '拱墅区' }] },
                { value: 'nb', label: '宁波市', children: [{ value: 'haishu', label: '海曙区' }] },
              ],
            },
            {
              value: 'js', label: '江苏省',
              children: [{ value: 'nj', label: '南京市', children: [{ value: 'xuanwu', label: '玄武区' }] }],
            },
          ]}
        />
      </ComponentCard>

      <ComponentCard zh="自动完成" en="Autocomplete (MUI)" vertical>
        <Autocomplete
          size="small"
          options={['按钮 Button', '表格 Table', '表单 Form', '卡片 Card', '标签页 Tabs']}
          renderInput={(params) => <TextField {...params} label="输入组件名试试" />}
          sx={{ width: '100%' }}
        />
      </ComponentCard>

      <ComponentCard zh="搜索建议" en="AutoComplete (Ant Design)" vertical>
        <AutoComplete
          style={{ width: '100%' }}
          placeholder="输入「学」试试"
          options={[
            { value: '学习 React' },
            { value: '学习 TypeScript' },
            { value: '学前端组件库' },
          ]}
          filterOption={(input, option) => (option?.value as string).includes(input)}
        >
          <Input.Search size="middle" enterButton />
        </AutoComplete>
      </ComponentCard>

      <ComponentCard zh="数字输入 / 时间选择" en="InputNumber / TimePicker (Ant Design)" vertical>
        <div className="flex w-full items-center justify-center gap-3">
          <InputNumber min={0} max={99} defaultValue={3} />
          <InputNumber defaultValue={99} prefix="￥" style={{ width: 110 }} />
        </div>
        <TimePicker.RangePicker style={{ width: '100%' }} />
      </ComponentCard>

      <ComponentCard zh="穿梭框" en="Transfer (Ant Design)" className="md:col-span-2" vertical>
        <Transfer
          dataSource={transferMock}
          titles={['待选', '已选']}
          targetKeys={transferTarget}
          onChange={(keys) => setTransferTarget(keys as string[])}
          render={(item) => item.title}
          style={{ width: '100%' }}
          styles={{ section: { flex: '1 1 0', minWidth: 0 } }}
          oneWay
        />
      </ComponentCard>

      <ComponentCard zh="拖拽上传" en="Upload Dragger (Ant Design)" vertical>
        <Upload.Dragger
          style={{ width: '100%' }}
          multiple
          beforeUpload={() => false}
        >
          <p className="ant-upload-drag-icon"><InboxOutlined /></p>
          <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
        </Upload.Dragger>
      </ComponentCard>

      <ComponentCard zh="验证码输入" en="Input OTP (shadcn/ui)" vertical>
        <InputOTP maxLength={6} containerClassName="justify-center">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
        <p className="text-center text-[10px] text-zinc-400">点击后直接输入 6 位数字</p>
      </ComponentCard>

      <ComponentCard zh="输入组（前后缀）" en="Input Group (shadcn/ui)" vertical>
        <InputGroup>
          <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
          <InputGroupInput placeholder="your-site.com" />
        </InputGroup>
        <InputGroup>
          <InputGroupInput placeholder="搜索…" />
          <InputGroupAddon align="inline-end"><InputGroupText>⌘K</InputGroupText></InputGroupAddon>
        </InputGroup>
      </ComponentCard>

      <ComponentCard zh="复选 / 单选组" en="Checkbox.Group / Radio.Group (Ant Design)" vertical>
        <Checkbox.Group
          defaultValue={['a']}
          options={[{ value: 'a', label: '邮件通知' }, { value: 'b', label: '短信通知' }, { value: 'c', label: '站内信' }]}
        />
        <Radio.Group
          defaultValue="m"
          options={[{ value: 'm', label: '按月付' }, { value: 'y', label: '按年付' }]}
          optionType="button"
          buttonStyle="solid"
        />
      </ComponentCard>

      <ComponentCard zh="颜色选择器" en="ColorPicker (Ant Design)">
        <ColorPicker defaultValue="#1677ff" showText />
        <ColorPicker defaultValue="#f53f3f" showText size="small" />
      </ComponentCard>

      <ComponentCard zh="字数统计文本域" en="TextArea with Count (Ant Design)" vertical>
        <Input.TextArea
          showCount
          maxLength={80}
          rows={3}
          placeholder="最多输入 80 字，右下角实时统计字数"
        />
      </ComponentCard>
    </SectionShell>
  )
}
