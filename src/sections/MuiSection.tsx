import { useState } from 'react'
import {
  Alert,
  Avatar,
  Badge,
  Box,
  Button,
  Chip,
  CircularProgress,
  Fab,
  LinearProgress,
  Rating,
  Slider,
  Snackbar,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Switch,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FormatBoldIcon from '@mui/icons-material/FormatBold'
import FormatItalicIcon from '@mui/icons-material/FormatItalic'
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined'
import MailIcon from '@mui/icons-material/Mail'
import NavigationIcon from '@mui/icons-material/Navigation'
import { ComponentCard } from '@/components/ComponentCard'
import { SectionShell } from '@/components/SectionShell'

export function MuiSection() {
  const [snackOpen, setSnackOpen] = useState(false)
  const [formats, setFormats] = useState<string[]>(['bold'])
  const [rating, setRating] = useState<number | null>(4)

  return (
    <SectionShell
      id="mui"
      title="MUI（Material UI）"
      titleEn="MUI (Material UI)"
      desc="实现 Google Material Design 规范的 React 组件库，基于 Emotion 的 CSS-in-JS 样式方案，主题定制能力极强。主题色为靛蓝 #1976D2。"
      accent="bg-[#1976d2]"
      badgeBg="bg-[#1976d2] text-white"
    >
      <ComponentCard zh="按钮" en="Button">
        <Button variant="contained">实心按钮</Button>
        <Button variant="outlined">描边按钮</Button>
        <Button variant="text">文字按钮</Button>
        <Button variant="contained" color="error">危险</Button>
      </ComponentCard>

      <ComponentCard zh="纸片标签" en="Chip">
        <Chip label="默认" />
        <Chip label="可删除" color="primary" onDelete={() => {}} />
        <Chip label="成功" color="success" variant="outlined" />
        <Chip avatar={<Avatar>M</Avatar>} label="带头像" />
      </ComponentCard>

      <ComponentCard zh="文本输入框" en="TextField" vertical>
        <TextField label="标准样式" variant="outlined" size="small" fullWidth />
        <TextField label="填充样式" variant="filled" size="small" fullWidth />
      </ComponentCard>

      <ComponentCard zh="评分" en="Rating" vertical>
        <Rating value={rating} onChange={(_, v) => setRating(v)} />
        <Rating value={3.5} precision={0.5} readOnly />
      </ComponentCard>

      <ComponentCard zh="步骤条" en="Stepper" vertical>
        <Stepper activeStep={1} alternativeLabel>
          <Step><StepLabel>填写信息</StepLabel></Step>
          <Step><StepLabel>确认订单</StepLabel></Step>
          <Step><StepLabel>完成支付</StepLabel></Step>
        </Stepper>
      </ComponentCard>

      <ComponentCard zh="开关 / 滑块" en="Switch / Slider" vertical>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Switch defaultChecked />
          <Switch defaultChecked color="secondary" />
        </Stack>
        <Slider defaultValue={35} valueLabelDisplay="auto" />
      </ComponentCard>

      <ComponentCard zh="警告提示" en="Alert" vertical>
        <Alert severity="success">操作成功的提示。</Alert>
        <Alert severity="warning" variant="outlined">描边风格的警告提示。</Alert>
      </ComponentCard>

      <ComponentCard zh="进度指示器" en="Progress" vertical>
        <LinearProgress variant="determinate" value={65} />
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
          <CircularProgress />
          <CircularProgress variant="determinate" value={75} color="success" />
        </Stack>
      </ComponentCard>

      <ComponentCard zh="头像 / 徽标" en="Avatar / Badge">
        <Badge badgeContent={4} color="error"><MailIcon /></Badge>
        <Avatar sx={{ bgcolor: '#1976d2' }}>M</Avatar>
        <Avatar sx={{ bgcolor: '#ed6c02' }}><FavoriteIcon fontSize="small" /></Avatar>
      </ComponentCard>

      <ComponentCard zh="切换按钮组" en="Toggle Button Group">
        <ToggleButtonGroup
          value={formats}
          onChange={(_, v) => setFormats(v)}
          size="small"
        >
          <ToggleButton value="bold"><FormatBoldIcon /></ToggleButton>
          <ToggleButton value="italic"><FormatItalicIcon /></ToggleButton>
          <ToggleButton value="underlined"><FormatUnderlinedIcon /></ToggleButton>
        </ToggleButtonGroup>
      </ComponentCard>

      <ComponentCard zh="浮动操作按钮" en="FAB (Floating Action Button)">
        <Fab color="primary" size="medium"><AddIcon /></Fab>
        <Fab variant="extended" size="medium" color="secondary">
          <NavigationIcon sx={{ mr: 1 }} />导航
        </Fab>
      </ComponentCard>

      <ComponentCard zh="文字提示" en="Tooltip">
        <Tooltip title="删除" arrow>
          <Button variant="outlined">带箭头提示</Button>
        </Tooltip>
        <Tooltip title="MUI Tooltip" placement="right">
          <Button>右侧提示</Button>
        </Tooltip>
      </ComponentCard>

      <ComponentCard zh="消息条" en="Snackbar">
        <Button variant="contained" onClick={() => setSnackOpen(true)}>弹出 Snackbar</Button>
        <Snackbar
          open={snackOpen}
          autoHideDuration={2500}
          onClose={() => setSnackOpen(false)}
          message="这是一条 Snackbar 消息条"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        />
      </ComponentCard>

      <ComponentCard zh="阴影层级" en="Elevation (Paper)" >
        <Box sx={{ display: 'flex', gap: 2 }}>
          {[0, 2, 6, 12].map((e) => (
            <Box
              key={e}
              sx={{
                width: 52,
                height: 52,
                borderRadius: 1,
                display: 'grid',
                placeItems: 'center',
                bgcolor: '#fff',
                fontSize: 12,
                color: '#666',
                boxShadow: e,
              }}
            >
              e={e}
            </Box>
          ))}
        </Box>
      </ComponentCard>
    </SectionShell>
  )
}
