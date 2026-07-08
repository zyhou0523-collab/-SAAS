# SRM 送货通知与采购订单关系说明

## 来源关系

送货通知必须来源于已确认采购订单：

- `srm_delivery_notice.purchase_order_id`
- `srm_delivery_notice_line.purchase_order_line_id`

采购订单未确认时，不允许创建送货通知。

## 数量关系

剩余可交付数量计算口径：

```text
available_delivery_qty = confirmed_qty - planned_delivery_qty
```

提交送货通知后，采购订单行的 `planned_delivery_qty` 需要增加本次 `current_delivery_qty`。

## 拆分交付

一张采购订单可以拆分为多张送货通知，一张送货通知可以包含多行采购订单明细。Preview Mode 已内置同一采购订单拆分多次交付样例。
