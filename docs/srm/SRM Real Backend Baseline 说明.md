# SRM Real Backend Baseline 说明

更新日期：2026-07-07

## 后端骨架

SRM dashboard 后端骨架位于：

```text
backend/module-srm/src/main/java/com/supplychain/saas/module/srm/
```

本轮新增：

- `SrmDashboardController`
- `SrmDashboardService`
- `SrmDashboardServiceImpl`
- `SrmDashboardMapper`
- `DashboardQueryDTO`
- `DashboardSummaryVO`
- `DashboardStatusVO`
- `DashboardRecentOrderVO`
- `DashboardRecentDeliveryVO`
- `DashboardAlertVO`
- `SrmDashboardMetric`

## 接口路径

```text
/api/srm/dashboard/summary
/api/srm/dashboard/order-status
/api/srm/dashboard/delivery-status
/api/srm/dashboard/recent-orders
/api/srm/dashboard/recent-deliveries
/api/srm/dashboard/alerts
```

## SQL 基线

SQL 位于：

```text
sql/mysql/srm/
```

表：

- `srm_module_config`
- `srm_dashboard_config`
- `srm_dashboard_metric_demo`

所有表均包含 `tenant_id`。

## 当前实现状态

| 项目 | 状态 |
| --- | --- |
| Controller 骨架 | 已生成 |
| Service 骨架 | 已生成 |
| Mapper 骨架 | 已生成 |
| DTO/VO | 已生成 |
| MySQL DDL | 已生成 |
| 初始化数据 | 已生成 |
| 演示数据 | 已生成 |
| migration 入口 | 已生成 |
| Java 编译 | 未运行态验证 |
| MySQL 执行 | 未运行态验证 |
| Docker 部署 | 未运行态验证 |

## tenant_id 要求

真实后端必须：

- 从 token claims 或后端租户上下文获取 `tenant_id`。
- 所有查询追加 `tenant_id = currentTenantId`。
- 平台超级管理员跨租户查询必须显式授权并写操作日志。

当前 Controller 为骨架阶段，仍支持请求头传入租户上下文，后续正式认证接入后需要替换为平台统一上下文。

## supplier_id 要求

供应商用户查询必须：

- 通过 `srm_supplier_user` 查绑定 supplier_id。
- 查询时追加 `supplier_id IN allowedSupplierIds`。
- 详情接口二次校验单据归属。

当前 dashboard 骨架以 `supplierId` 查询参数预留过滤入口，正式实现时必须替换为后端绑定关系解析。

## 后续接入步骤

1. 安装并验证 JDK、Maven、MySQL。
2. 执行 `sql/mysql/srm/001_srm_schema.sql`。
3. 执行 `002_srm_init_data.sql` 和 `003_srm_demo_data.sql`。
4. 启动 Spring Boot dev profile。
5. 调用 `/api/srm/dashboard/summary`。
6. 校验 tenant_id 和 supplier_id 隔离。
7. 接入正式认证、权限、操作日志和接口日志。
