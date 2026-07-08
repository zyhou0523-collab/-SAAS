# SRM 送货通知 Preview Mode 验证报告

## 验证范围

- 页面：`/srm/delivery/notices`
- 页面：`/srm/delivery/integration-records`
- API：`/api/srm/delivery-notices/**`
- API：`/api/srm/purchase-orders/deliverable`
- API：`/api/srm/purchase-orders/{id}/deliverable-lines`

## 当前结果

- 已新增 alpha、beta 两个租户的送货通知 mock 数据。
- 每个租户至少 8 条送货通知。
- 已覆盖草稿、已提交、待外部系统接收、已发送外部系统、外部系统接收失败、已履约等状态。
- 已覆盖同一采购订单拆分多次交付、多行物料、失败重试成功场景。
- 已预留供应商用户 `supplier_id` 隔离。

## 本轮验证记录

- `GET http://127.0.0.1:8080/api/platform/health`: `UP`。
- `GET /api/srm/delivery-notices`：Alpha 8 条，Beta 8 条。
- Alpha 供应商用户：仅可见绑定供应商的 3 条送货通知。
- `GET /api/srm/purchase-orders/deliverable`：Alpha 供应商用户可见 1 张可交付采购订单。
- `POST /api/srm/delivery-notices`：可创建草稿。
- `POST /api/srm/delivery-notices/{id}/submit`：状态变为 `SUBMITTED`。
- `POST /api/srm/delivery-notices/{id}/emit-event` 强制失败：交互状态变为 `SYNC_FAILED`。
- `POST /api/srm/delivery-notices/{id}/retry-integration`：交互状态变为 `RETRY_SUCCESS`。
- `GET http://127.0.0.1:5188/?v=stage55#/srm/delivery/notices`: 前端服务返回 200。
- 页面渲染函数确认包含送货通知标题、新建入口、标准事件、对外交互记录、打印预览，未出现禁用的仓储执行按钮。

## 未完成项

- 浏览器插件在标签页导航阶段超时，本轮未使用浏览器 DOM 完成最终截图级验证；已通过 HTTP API 和本地页面渲染函数完成 Preview Mode 代码级验证。

## 运行态说明

当前环境仍采用 Preview Mode；正式 Spring Boot、MySQL、Docker 运行态验证需在具备 JDK/Maven/MySQL/Docker 的环境中执行。
