# SRM 供应商订单确认功能说明

## 业务目标

供应商用户登录供应商门户后，只能查看发给自己绑定供应商的采购订单，并对订单进行接受、部分接受或拒绝。

## 供应商操作

- 接受：全部订单行可按采购订单要求交付。
- 部分接受：可修改确认数量或预计交货日期，采购员后续关注差异。
- 拒绝：供应商无法执行本订单。

## 采购员视图

采购员可查看本租户全部供应商确认结果，包括确认状态、确认数量、预计交货日期、确认备注和确认人。

## 数据隔离

- 租户隔离：所有确认记录按 `tenant_id` 过滤。
- 供应商隔离：供应商用户按 `srm_supplier_user` 绑定关系解析 `supplier_id`。
- 后端接口必须校验 `tenant_id + supplier_id`，不能信任前端传入的 supplier_id。

## Preview Mode 页面

- `/srm/purchase/confirms`
- 支持接受、部分接受、拒绝演示。
- 供应商用户登录后只展示自身供应商的订单确认记录。

## Real Backend Mode 骨架

- `SrmOrderConfirmController`
- `SrmOrderConfirmService`
- `SrmOrderConfirmServiceImpl`
- `SrmOrderConfirmMapper`
- `SrmOrderConfirmEntity`
- `OrderConfirmDTO`
- `OrderConfirmVO`
