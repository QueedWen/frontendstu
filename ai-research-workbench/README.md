# 知迹 · AI 研究工作台

一个用于验证 [AI 原生体验工程](../ai-native-experience-engineering/README.md) 的可运行参考应用。

它不是普通聊天页面，而是把以下对象放进同一条真实交互链：

```text
研究意图 → 上下文清单 → 计划审核 → Run
→ 来源 / 工具活动 → 停止 / 恢复 → Artifact
→ 版本 → 分享范围
```

## 运行

```powershell
npm install
npm run dev
```

默认地址：<http://127.0.0.1:4176>

## 验证

```powershell
npm run typecheck
npm run lint
npm run build
```

## 演示场景

- 正常完成：完整经历计划、执行和产物保存；
- 来源部分失败：保留成功结果并形成部分完成；
- 网络重连：传输断开，但服务端 Run 继续；
- 访问审批：在读取受限项目资料前请求具体批准。

## 项目边界

- 当前使用本地模拟事件流，不发送真实资料；
- 文件只保留名称和大小，不上传内容；
- 分享与导出为本地演示；
- 所有外部事务均为模拟状态；
- 首版用于验证交互和心智模型，不代表生产安全实现。

## 规格

- [体验规格](./docs/experience-spec.md)
- [状态契约](./docs/state-contract.md)
