# SRM 供应商门户 5.7 功能说明

## 范围

阶段 5.7 增加供应商门户基线，面向供应商账号提供一个独立工作入口：

- 门户首页
- 待办事项
- 我的询价
- 我的报价
- 我的订单
- 我的送货通知
- 我的履约结果
- 我的对账单
- 我的发票

本阶段不改变采购方现有 SRM 流程，只在既有询价、报价、采购订单、送货通知、履约、对账、发票数据上增加供应商视角聚合。

## 数据边界

供应商门户按 `tenant_id + srm_supplier_user` 绑定关系隔离。前端不传入 `supplier_id`，后端根据当前登录用户的 `user_id` 或 `username` 查询可访问供应商。

如果同一个供应商用户绑定多个供应商，例如 `beta_supplier_qc`，门户允许查看该用户绑定的多个 `supplier_id` 数据。

## 前端入口

前端菜单路径：

- `/srm/portal/home`
- `/srm/portal/todos`
- `/srm/portal/my-inquiries`
- `/srm/portal/my-quotations`
- `/srm/portal/my-orders`
- `/srm/portal/my-deliveries`
- `/srm/portal/my-fulfillment-results`
- `/srm/portal/my-reconciliations`
- `/srm/portal/my-invoices`

## 运行模式

- Preview Mode：由 `frontend/scripts/preview-api.mjs` 聚合 mock 数据返回。
- Real Backend Mode：由 `module-srm` 新增 `SrmSupplierPortalController` 返回。
- MySQL Mode：执行 `sql/mysql/srm/migration/V202607141500__srm_supplier_portal_license_baseline.sql` 补齐门户菜单、账号绑定和模块授权基线。
