# SRM 采购订单功能说明

## 定位

采购订单是 SRM 模块的独立业务对象，支持独立授权、独立售卖、独立演示。客户只购买 SRM 而未购买 WMS 时，采购订单创建、发布、供应商确认、状态查看和对外交互记录仍可完整运行。

## 本阶段范围

- 采购员创建采购订单。
- 采购订单可手工创建，也可来源于价格对比结果。
- 订单表头引用供应商、工厂、仓库/收货地点。
- 订单明细引用 MDM 物料、单位、工厂、仓库。
- 支持多行物料、数量、单价、税率、金额、交期。
- 支持发布、取消、关闭。
- 支持来源追溯、确认记录、变更记录、对外交互记录。

## 明确不包含

- 不开发 WMS 入库、收货、上架、库存。
- 不强制生成 WMS 单据。
- 不在采购订单主流程中加入 `wms_order_id`、`wms_inbound_order_no` 等强 WMS 字段。

## Preview Mode

前端页面：`/srm/purchase/orders`

核心接口：

- `GET /api/srm/purchase-orders`
- `GET /api/srm/purchase-orders/{id}`
- `POST /api/srm/purchase-orders`
- `PUT /api/srm/purchase-orders/{id}`
- `POST /api/srm/purchase-orders/{id}/publish`
- `POST /api/srm/purchase-orders/{id}/cancel`
- `POST /api/srm/purchase-orders/{id}/close`

## Real Backend Mode

后端骨架：

- `SrmPurchaseOrderController`
- `SrmPurchaseOrderService`
- `SrmPurchaseOrderServiceImpl`
- `SrmPurchaseOrderMapper`
- `SrmPurchaseOrderEntity`
- `SrmPurchaseOrderLineEntity`

当前环境未完成 Java/Maven/MySQL 运行态验证，真实后端代码按契约沉淀，后续在正式环境验证。
