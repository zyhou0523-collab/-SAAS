# SRM 5.7 供应商门户与权限能力检查清单

检查日期：2026-07-14

状态说明：

- 通过：已有代码并完成运行态验证。
- 基本通过：已有代码或接口验证，但仍有交付或视觉验收补项。
- 未验证：当前环境或工具未完成验证。
- 待补齐：缺少严格验收要求下的独立实现。

## 1. 供应商门户前端页面

| 检查项 | 状态 | 证据或说明 |
| --- | --- | --- |
| 供应商门户首页 | 基本通过 | `frontend/src/views/srm/supplier-portal.js` 已存在。 |
| 待办事项 | 基本通过 | 门户页面与 API adapter 已覆盖。 |
| 我的询价 | 基本通过 | 门户页面与 `/inquiries` 已覆盖。 |
| 我的报价 | 基本通过 | 门户页面与 `/quotations` 已覆盖。 |
| 我的订单 | 基本通过 | 门户页面与 `/purchase-orders` 已覆盖。 |
| 我的送货通知 | 基本通过 | 门户页面与 `/delivery-notices` 已覆盖。 |
| 我的履约结果 | 基本通过 | 门户页面与 `/fulfillment-results` 已覆盖。 |
| 我的对账单 | 基本通过 | 门户页面与 `/reconciliations` 已覆盖。 |
| 我的发票 | 基本通过 | 门户页面与 `/invoices` 已覆盖。 |
| 我的企业信息 | 待补齐 | profile API 已存在，严格独立路由/菜单未确认。 |
| 我的资质信息 | 待补齐 | qualifications API 已存在，严格独立路由/菜单未确认。 |
| Preview Mode | 通过 | Preview API 已返回供应商门户 mock 数据。 |
| Real Backend Mode | 通过 | Real Backend API 已返回 200。 |
| 统一 API adapter | 通过 | `frontend/src/adapters/srm/supplier-portal-data.js` 已存在。 |
| 浏览器 DOM 视觉验收 | 未验证 | 本轮浏览器控制工具超时，需人工或自动化补验。 |

## 2. Real Backend API

| API | 状态 | 运行态结果 |
| --- | --- | --- |
| `GET /api/srm/supplier-portal/dashboard` | 通过 | 200 |
| `GET /api/srm/supplier-portal/todos` | 通过 | 200，总数 3 |
| `GET /api/srm/supplier-portal/inquiries` | 通过 | 200，总数 2 |
| `GET /api/srm/supplier-portal/quotations` | 通过 | 200，总数 2 |
| `GET /api/srm/supplier-portal/purchase-orders` | 通过 | 200，总数 3 |
| `GET /api/srm/supplier-portal/delivery-notices` | 通过 | 200，总数 3 |
| `GET /api/srm/supplier-portal/fulfillment-results` | 通过 | 200，总数 3 |
| `GET /api/srm/supplier-portal/reconciliations` | 通过 | 200，总数 3 |
| `GET /api/srm/supplier-portal/invoices` | 通过 | 200，总数 2 |
| `GET /api/srm/supplier-portal/profile` | 通过 | 200 |
| `GET /api/srm/supplier-portal/qualifications` | 通过 | 200，总数 1 |
| `GET /api/srm/module-license/current` | 通过 | enabled=true，features=9 |
| `GET /api/srm/module-license/features` | 通过 | 数量 9 |

## 3. 后端代码结构

| 检查项 | 状态 | 证据 |
| --- | --- | --- |
| `SrmSupplierPortalController` | 通过 | 文件已存在。 |
| `SrmModuleLicenseController` | 通过 | 文件已存在。 |
| `SrmSupplierPortalService` | 通过 | 文件已存在。 |
| `SrmSupplierPortalServiceImpl` | 通过 | 文件已存在。 |
| `SrmSupplierDataScopeService` | 通过 | 文件已存在。 |
| `SrmSupplierDataScopeServiceImpl` | 通过 | 文件已存在。 |
| `SrmModuleLicenseService` | 通过 | 文件已存在。 |
| `SrmModuleLicenseServiceImpl` | 通过 | 文件已存在。 |
| `SrmSupplierPortalMapper` | 通过 | 文件已存在。 |
| `SrmModuleLicenseMapper` | 通过 | 文件已存在。 |
| `SupplierUserContext` | 通过 | 文件已存在。 |
| `SupplierPortalDashboardVO` | 通过 | 文件已存在。 |
| `SupplierPortalTodoVO` | 通过 | 文件已存在。 |
| `SrmModuleLicenseVO` | 通过 | 文件已存在。 |
| `SrmFeaturePermissionVO` | 通过 | 文件已存在。 |
| Maven 编译 | 通过 | `mvn -pl platform-bootstrap -am -DskipTests compile` 通过。 |
| Maven 打包 | 通过 | `mvn -pl platform-bootstrap -am -DskipTests package` 通过。 |

## 4. 供应商数据隔离

| 检查项 | 状态 | 证据或说明 |
| --- | --- | --- |
| `srm_supplier_user` 绑定关系 | 通过 | MySQL 中存在 alpha/beta 供应商用户绑定。 |
| `alpha_supplier` 绑定 alpha 租户供应商 | 通过 | `T10001 -> 111001`。 |
| `beta_supplier` 绑定 beta 租户供应商 | 通过 | `T10002 -> 121001`。 |
| 供应商质量协同用户 | 通过 | `alpha_supplier_qc`、`beta_supplier_qc` 已存在。 |
| 多供应商绑定 | 通过 | `beta_supplier_qc -> 121001,121002`。 |
| 后端解析 supplier_id | 通过 | 通过 `SupplierUserContext` 与数据范围服务处理。 |
| 后端防止传参越权 | 基本通过 | Mapper 层按当前用户供应商范围过滤，不依赖前端隐藏。 |
| alpha/beta 跨租户隔离 | 通过 | 接口按 `tenant_id` 与 supplier 范围过滤。 |
| 未绑定供应商用户处理 | 未验证 | 需要补充未绑定用户场景接口调用。 |

## 5. 角色权限

| 角色 | 状态 | 说明 |
| --- | --- | --- |
| `superadmin` | 基本通过 | 既有平台角色存在，5.7 未新增破坏性变更。 |
| `alpha_admin` / `beta_admin` | 基本通过 | 既有租户管理员角色存在。 |
| `alpha_buyer` / `beta_buyer` | 基本通过 | 既有采购员角色存在。 |
| `alpha_manager` / `beta_manager` | 基本通过 | 角色要求已纳入文档与 SQL/权限检查范围，需 UI 登录复验。 |
| `alpha_warehouse` / `beta_warehouse` | 基本通过 | 既有仓储协同角色存在。 |
| 财务人员 | 基本通过 | 对账与发票能力存在，需 UI 登录复验。 |
| `alpha_supplier` / `beta_supplier` | 通过 | API 按供应商身份完成运行态验证。 |
| `alpha_supplier_qc` / `beta_supplier_qc` | 通过 | 绑定关系与多供应商范围完成验证。 |
| 供应商不可访问平台管理 | 未验证 | 需通过真实登录态与菜单可见性补验。 |
| 供应商只能访问自身业务数据 | 通过 | Real Backend API 数据范围已验证。 |

## 6. SRM 模块独立授权

| 检查项 | 状态 | 证据或说明 |
| --- | --- | --- |
| 租户 SRM 授权数据 | 通过 | `platform_tenant_module` 已存在 SRM 授权。 |
| WMS/MES 未授权不阻塞 SRM | 基本通过 | `T10002` 未开通 WMS 但 SRM 授权存在。 |
| 模块授权 API | 通过 | `/api/srm/module-license/current`、`/features` 已验证。 |
| 当前租户模块 API | 通过 | `/api/platform/modules/current-tenant` 已实现。 |
| 套餐边界预留 | 通过 | `srm_module_config` 中存在门户开关与 features。 |
| SRM 与其他模块解耦 | 基本通过 | 当前供应商门户 API 不依赖 WMS/MES/OA 运行。 |

## 7. SQL / Demo Data

| 检查项 | 状态 | 证据 |
| --- | --- | --- |
| migration SQL | 通过 | `V202607141500__srm_supplier_portal_license_baseline.sql` 已存在。 |
| 供应商用户绑定 | 通过 | `srm_supplier_user` 已验证。 |
| 供应商门户菜单 | 通过 | `platform_menu` 中 portal 菜单数为 10。 |
| 模块授权数据 | 通过 | `platform_tenant_module` 已验证。 |
| 套餐功能边界 | 通过 | `srm_module_config` 已验证。 |
| 供应商门户测试数据 | 基本通过 | 核心接口有数据，部分 demo 数据覆盖可继续增强。 |

## 8. 结论

5.7 的供应商门户、数据隔离、模块授权与 Preview/Real Backend API 主链路已经具备进入 5.8 联调准备的基础。

当前不建议直接封版，原因是 5.7 代码尚未形成清晰提交，且浏览器 DOM 级验收、独立企业/资质页面入口仍需补齐或确认验收口径。
