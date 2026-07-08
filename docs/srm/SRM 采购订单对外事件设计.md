# SRM 采购订单对外事件设计

## 事件目标

采购订单对外事件用于解耦 SRM 与 ERP、WMS、MES、OA 等系统。事件只表达 SRM 订单状态变化，不直接生成其他模块单据。

## 事件类型

- `PurchaseOrderPublished`
- `PurchaseOrderConfirmed`
- `PurchaseOrderRejected`
- `PurchaseOrderCancelled`
- `PurchaseOrderClosed`

## 事件表

表名：`srm_purchase_order_event`

关键字段：

- `tenant_id`
- `purchase_order_id`
- `event_type`
- `event_status`
- `integration_status`
- `target_system`
- `event_payload_summary`
- `emit_by`
- `emit_time`

## 集成状态

- `PENDING_SYNC`
- `SYNCED`
- `SYNC_FAILED`
- `NO_NEED`

## 边界说明

事件消费者由集成中心或客户授权模块决定。WMS 是否订阅采购订单事件，取决于客户是否购买 WMS 模块。
