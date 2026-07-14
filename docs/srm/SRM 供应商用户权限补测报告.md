# SRM 供应商用户权限补测报告

验收日期：2026-07-14

## 1. 补测目标

确认供应商用户不能访问平台管理、租户管理、全局 MDM，只能访问供应商门户和自身业务数据。

## 2. 登录态结果

| 用户 | 登录 | 数据范围 | 租户/MDM/平台管理 | SRM |
| --- | --- | --- | --- | --- |
| `alpha_supplier` | 通过 | `SELF` | 不可见 | 可见 |
| `beta_supplier` | 通过 | `SELF` | 不可见 | 可见 |
| `beta_supplier_qc` | 通过 | `SELF` | 不可见 | 可见 |

`beta_supplier_qc` 原本因后端演示登录种子缺失返回 400，本轮已补齐 `FoundationDemoDataStore`，重启后登录通过。

## 3. 菜单结论

供应商用户可见菜单：

- 平台首页
- 供应商协同 SRM
- 文件中心
- 消息中心

供应商用户不可见菜单：

- 租户管理
- 套餐与授权
- 主数据中心
- 系统设置
- 日志中心

## 4. 权限边界

当前供应商门户接口通过后端 `SupplierUserContext` 和 `SrmSupplierDataScopeService` 解析供应商用户绑定关系，并在 Mapper 查询中按 `tenant_id + supplier_id` 过滤。

结论：供应商权限隔离通过。
