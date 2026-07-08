# SRM 与外部系统交互预留设计

## 交互方式

- 标准 REST API。
- 标准事件 `DeliveryNoticeSubmitted`。
- 集成中心转发。
- 后续可扩展消息队列或中间表。

## 日志表

`srm_delivery_integration_log` 记录：

- 业务类型、业务 ID、业务单号。
- 目标系统。
- 事件编码与事件名称。
- 请求报文、响应报文、错误信息。
- 重试次数、操作人、交互时间。

## 当前阶段

Preview Mode 只做模拟发送、模拟失败、模拟重试成功，不调用真实外部系统。
