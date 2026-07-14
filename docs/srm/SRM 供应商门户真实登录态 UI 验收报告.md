# SRM 供应商门户真实登录态 UI 验收报告

验收日期：2026-07-14

## 1. 验收范围

本轮使用 Real Backend 登录接口验证以下账号：

- `superadmin / admin123`
- `alpha_admin / admin123`
- `alpha_buyer / admin123`
- `alpha_supplier / admin123`
- `beta_supplier / admin123`
- `beta_supplier_qc / admin123`

## 2. 登录态菜单结果

| 账号 | 角色 | 菜单结论 |
| --- | --- | --- |
| `superadmin` | `SUPER_ADMIN` | 可见租户管理、套餐授权、主数据中心、SRM、WMS、MES、QMS、EAM、集成中心、数据看板等平台级菜单。 |
| `alpha_admin` | `TENANT_ADMIN` | 可见本租户主数据、SRM、WMS、集成中心、数据看板、系统设置等。 |
| `alpha_buyer` | `BUYER` | 可见主数据中心、SRM、数据看板、文件中心、消息中心。 |
| `alpha_supplier` | `SUPPLIER` | 仅可见平台首页、供应商协同 SRM、文件中心、消息中心。 |
| `beta_supplier` | `SUPPLIER` | 仅可见平台首页、供应商协同 SRM、文件中心、消息中心。 |
| `beta_supplier_qc` | `SUPPLIER` | 仅可见平台首页、供应商协同 SRM、文件中心、消息中心。 |

## 3. 供应商用户权限结论

- 供应商用户不能看到租户管理。
- 供应商用户不能看到主数据中心。
- 供应商用户不能看到平台级管理入口。
- 供应商用户可以看到供应商协同 SRM。
- 供应商用户菜单数据范围为 `SELF`。

## 4. 门户入口补齐

供应商门户前端菜单现包含 11 个子入口：

- 门户首页
- 待办事项
- 我的询价
- 我的报价
- 我的订单
- 我的送货通知
- 我的履约结果
- 我的对账单
- 我的发票
- 我的企业信息
- 我的资质信息

前端模块级渲染验证：

- `/srm/portal/home`：包含企业信息和资质信息入口。
- `/srm/portal/my-profile`：可输出“我的企业信息”页面和表格结构。
- `/srm/portal/my-qualifications`：可输出“我的资质信息”页面和表格结构。

## 5. DOM 说明

内置浏览器控制工具本轮仍出现超时，未完成截图级 DOM 验收。当前采用以下替代证据：

- 登录态菜单接口返回验证。
- 前端模块级渲染验证。
- dev server JS 资源 HTTP 200 验证。
- Real Backend API 数据验证。

该项不构成 P0，但建议 5.8 联调时补一组人工截图或稳定自动化截图。
