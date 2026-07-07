# SRM Preview Mode 验证报告

验证日期：2026-07-07

## 验证结论

SRM Preview Mode 已具备菜单、路由、工作台页面和 mock API 预览能力。当前前端预览仍保留在 `http://127.0.0.1:5188`，preview API 仍保留在 `http://127.0.0.1:8080`，平台底座与 MDM 预览能力未被破坏。

本轮同时修复前端本地 dev server 未设置缓存头导致浏览器容易读到旧 JS 模块的问题，`frontend/scripts/dev-server.mjs` 已补充 `Cache-Control: no-store`，便于后续预览验收。

## 验证项

| 验证项 | 结果 | 说明 |
| --- | --- | --- |
| WEB 预览可访问 | 通过 | `curl http://127.0.0.1:5188/` 返回 200 |
| Preview API 健康检查 | 通过 | `/api/platform/health` 返回 `UP`，运行模式为 `preview-api` |
| 前端入口语法 | 通过 | `node --check frontend/src/main.js` |
| Preview API 语法 | 通过 | `node --check frontend/scripts/preview-api.mjs` |
| SRM mock 数据语法 | 通过 | `node --check frontend/src/mock/srm/dashboard-data.js` |
| SRM 一级菜单 | 通过 | 已加入 `供应商协同 SRM` |
| SRM 子菜单 | 通过 | 配置中已建立 19 个 SRM 子菜单占位 |
| 角色菜单过滤 | 通过 | `alpha_admin` 可见 19 个 SRM 子菜单，`alpha_buyer` 可见采购相关 16 个子菜单 |
| SRM 工作台页面 | 通过 | `#/srm/dashboard` 路由可渲染工作台内容 |
| SRM 工作台指标 | 通过 | 工作台包含待确认采购订单、待报价询价单、待同步 WMS、待对账、异常收货等指标 |
| 最近采购订单 | 通过 | 工作台渲染最近采购订单列表 |
| 最近送货单 | 通过 | 工作台渲染最近送货单列表 |
| 异常提醒 | 通过 | 工作台渲染 WMS 同步失败、收货异常、订单确认超时等提醒 |
| Alpha/Beta 租户隔离 | 通过 | `X-Tenant-Id:T10001` 与 `X-Tenant-Id:T10002` 返回不同租户数据 |
| 供应商用户隔离 | 通过 | `alpha_supplier` 仅返回 `tenant_id=T10001` 且 `supplier_id=111001` 的订单和状态数据 |

## 已验证的 SRM Preview API

| 接口 | 验证结果 |
| --- | --- |
| `GET /api/srm/dashboard/summary` | 通过 |
| `GET /api/srm/dashboard/order-status` | 通过 |
| `GET /api/srm/dashboard/delivery-status` | 通过 |
| `GET /api/srm/dashboard/recent-orders` | 通过 |
| `GET /api/srm/dashboard/recent-deliveries` | 通过 |
| `GET /api/srm/dashboard/alerts` | 通过 |

## 授权模拟说明

当前 Alpha 与 Beta 两个测试租户均开通 SRM：

```text
T10001 / SRM / enabled=true
T10002 / SRM / enabled=true
```

因此两个租户均可看到 SRM 菜单。如果后续将对应 `tenantModuleGrants` 中 `SRM.enabled` 改为 `false`，该租户将不显示 SRM 菜单。

## 未完成运行态验证

以下内容仍需在具备正式环境后验证：

- Spring Boot 编译。
- `SrmDashboardController` 真实 HTTP 调用。
- MySQL 执行 `sql/mysql/srm` 初始化与 demo 脚本。
- MyBatis 查询 `srm_dashboard_metric_demo`。
- 后端 tenant_id 拦截器。
- 后端 supplier_id 绑定与接口级强校验。

## 风险说明

Preview Mode 中的前端菜单过滤和 mock 数据隔离只用于演示，不是生产安全边界。Real Backend Mode 必须从 token、租户上下文、角色权限、供应商绑定关系和 MyBatis tenant 拦截器中统一解析并强制校验访问范围。
