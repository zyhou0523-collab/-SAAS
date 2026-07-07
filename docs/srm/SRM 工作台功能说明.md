# SRM 工作台功能说明

更新日期：2026-07-07

## 页面定位

SRM 工作台是供应商协同模块入口页，用于展示采购、供应商、送货、WMS 同步、收货、对账等协同状态总览。

当前页面路径：

```text
#/srm/dashboard
```

## 展示内容

工作台包含：

1. 待确认采购订单数量。
2. 待报价询价单数量。
3. 待送货订单数量。
4. 待同步 WMS 送货单数量。
5. 待对账数量。
6. 异常收货数量。
7. 供应商数量。
8. 本月采购订单金额。
9. 采购订单状态分布。
10. 送货单状态分布。
11. 最近采购订单列表。
12. 最近送货单列表。
13. 异常提醒列表。

## Preview Mode 数据来源

Preview Mode 使用：

```text
frontend/src/mock/srm/dashboard-data.js
```

数据包含：

- `tenantId`
- `supplierId`
- `summary`
- `orderStatus`
- `deliveryStatus`
- `recentOrders`
- `recentDeliveries`
- `alerts`

当前演示包含 Alpha 租户 `T10001` 和 Beta 租户 `T10002`，供应商用户通过 `supplierId` 过滤。

## 角色视图

| 角色 | 工作台视图 |
| --- | --- |
| 平台超级管理员 | 默认展示 Alpha 租户预览数据，真实后端需显式选择租户 |
| 租户管理员 | 查看本租户 SRM 总览 |
| 采购员 | 查看采购订单、询价、报价、送货、异常 |
| 仓管员 | 查看送货、WMS 同步、收货结果 |
| 供应商用户 | 仅查看绑定 supplier_id 的订单、送货、对账和提醒 |

## 后续增强

后续 SRM 业务页面落地后，工作台卡片应支持点击跳转：

- 待确认采购订单 -> 订单确认。
- 待报价询价单 -> 待报价询价。
- 待送货订单 -> 供应商送货单。
- 待同步 WMS -> WMS 同步记录。
- 异常收货 -> 收货异常。
- 待对账 -> 对账单。

## 未完成项

当前工作台是 Preview Mode 页面，真实 Spring Boot + MySQL 接口尚未运行态验证。后续需验证 `SrmDashboardController`、`SrmDashboardService`、`SrmDashboardMapper` 与 `srm_dashboard_metric_demo` 的真实查询。
