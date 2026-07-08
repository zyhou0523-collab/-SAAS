# SRM 采购订单 Preview Mode 验证报告

## 当前结论

本阶段已补齐 Preview Mode 代码：

- 采购订单列表与详情页面。
- 新建、发布、取消、关闭演示动作。
- 供应商订单确认页面。
- 接受、部分接受、拒绝演示动作。
- 订单确认记录。
- 订单变更记录。
- 来源追溯。
- 通用对外交互记录。

## 预览接口

- `GET /api/srm/purchase-orders`
- `GET /api/srm/order-confirms`
- `GET /api/srm/purchase-orders/{id}`
- `POST /api/srm/purchase-orders/{id}/publish`
- `POST /api/srm/purchase-orders/{id}/confirm`
- `POST /api/srm/purchase-orders/{id}/reject`

## 验证重点

- SRM 菜单不破坏。
- 供应商管理、询价、报价、价格对比不破坏。
- 平台底座和 MDM 页面不破坏。
- 供应商用户只看到自身供应商订单。
- Alpha/Beta 租户订单隔离。

## 未验证项

当前环境仍未完成正式 Java/Maven/MySQL/Docker 运行态验证，真实后端与 SQL 需要在正式环境继续验证。

## 2026-07-08 本地验证记录

- `GET /api/platform/health`：通过，返回 `UP`，数据模式为 `mock-memory`。
- `GET /api/srm/purchase-orders`：通过，Alpha 采购员可见 8 单。
- `GET /api/srm/purchase-orders`：通过，Alpha 供应商用户仅可见自身绑定供应商订单。
- `POST /api/srm/purchase-orders`：通过，可新建手工采购订单并自动带入 2 行 MDM 物料。
- `POST /api/srm/purchase-orders/{id}/publish`：通过，草稿订单可发布为待供应商确认。
- `POST /api/srm/purchase-orders/{id}/confirm`：通过，供应商可部分接受订单。
- Alpha/Beta 租户隔离：通过，Beta 查询结果未包含 Alpha 订单。
- 浏览器页面 `/srm/purchase/orders`：通过，采购订单列表、详情、来源追溯、对外交互记录均可显示。
- 页面边界检查：通过，采购订单页未展示 `WMS 收货`、`WMS 上架`、`WMS 库存`、`wms_order_id`、`wms_inbound_order_no` 等强 WMS 字段。
