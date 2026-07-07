# SRM 模块骨架开发说明

更新日期：2026-07-07

## 本轮目标

本轮完成 SRM 模块骨架、菜单结构和 SRM 工作台预览，不进入供应商、询价、订单、送货、对账等详细业务闭环开发。

## Preview Mode 交付

前端新增目录：

```text
frontend/src/views/srm/
frontend/src/api/srm/
frontend/src/mock/srm/
frontend/src/router/modules/srm.js
```

已完成：

- SRM 一级菜单和 19 个子菜单占位。
- SRM 工作台页面：`/srm/dashboard`。
- SRM 工作台 mock 数据：`frontend/src/mock/srm/dashboard-data.js`。
- SRM dashboard API client：`frontend/src/api/srm/dashboard.js`。
- SRM 路由模块说明：`frontend/src/router/modules/srm.js`。

当前原生预览仍通过 `frontend/src/config/menu.js` 和 `frontend/src/config/routes.js` 生效，`frontend/src/router/modules/srm.js` 作为后续 Vue/Vite 化的路由资产。

## Real Backend Mode 交付

后端新增 SRM dashboard 骨架：

```text
backend/module-srm/src/main/java/com/supplychain/saas/module/srm/
  controller/SrmDashboardController.java
  service/SrmDashboardService.java
  service/SrmDashboardServiceImpl.java
  mapper/SrmDashboardMapper.java
  domain/SrmDashboardMetric.java
  dto/DashboardQueryDTO.java
  vo/DashboardSummaryVO.java
  vo/DashboardStatusVO.java
  vo/DashboardRecentOrderVO.java
  vo/DashboardRecentDeliveryVO.java
  vo/DashboardAlertVO.java
```

接口路径统一为：

```text
/api/srm/dashboard/**
```

当前代码是正式后端骨架，因本机仍未完成 JDK、Maven、MySQL 运行态验证，尚未进行编译和接口联调。

## SQL 交付

新增 SQL 目录：

```text
sql/mysql/srm/
  001_srm_schema.sql
  002_srm_init_data.sql
  003_srm_demo_data.sql
  migration/V202607071700__srm_dashboard_baseline.sql
  README.md
```

本阶段仅包含 SRM 模块配置、工作台配置和工作台演示指标表，不包含采购订单、询价、报价、送货、收货、对账等业务表。

## 边界说明

- 未修改平台登录、租户、用户、角色、菜单底座。
- 未迁移 WMS。
- 未迁移 OA。
- 未开发 SRM 详细业务功能。
- SRM 独立保持在 `module-srm` 边界内，没有写入 `platform-common`。

## 后续建议

下一步可以进入 SRM 预览版一期，继续补齐供应商档案、询价、报价、采购订单、送货单等页面占位和 mock API，同时继续同步生成真实后端骨架与 SQL。
