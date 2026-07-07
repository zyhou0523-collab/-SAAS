# SRM 价格对比功能说明

## 功能范围

价格对比用于采购员横向查看多个供应商对同一询价行的报价，并标记推荐供应商和推荐价格。

当前支持：
- 按询价单展示所有供应商报价。
- 按物料行横向对比单价、含税金额、交期和报价状态。
- 推荐供应商、推荐价格、推荐备注。
- 推荐结果写入 `srm_price_compare`。

## 页面入口

- 菜单：供应商协同 SRM / 价格对比
- 路由：`/srm/sourcing/price-compare`
- Preview API：`/api/srm/price-compare/{inquiryId}`

## 权限

价格对比仅面向采购相关角色：
- 租户管理员
- 采购员
- 采购经理

供应商用户不得访问价格对比，也不得查看其他供应商报价。

## 采购订单预留

`srm_price_compare` 保留 `po_source_flag`，后续采购订单可以引用 `inquiry_id`、`quotation_id`、`quotation_line_id` 和 `price_compare_id` 作为价格来源。
