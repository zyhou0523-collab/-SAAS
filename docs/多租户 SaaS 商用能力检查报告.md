# 多租户 SaaS 商用能力检查报告

检查日期：2026-07-07  
结论摘要：当前多租户设计方向正确，MDM DDL 的 `tenant_id` 和租户内唯一约束较完整；但运行时隔离仍是 demo 级别，依赖请求头和内存过滤，尚未达到商用 SaaS 的强隔离要求。

## 1. 能力检查表

| 检查项 | 当前状态 | 评价 |
| --- | --- | --- |
| 租户表设计 | SQL seed 和 demo store 已包含 tenant_id、code、name、contact、status、package、expire_time | 字段方向合理 |
| tenant_id 覆盖用户/角色/组织 | demo 数据已覆盖 | 需正式表结构 |
| tenant_id 覆盖主数据 | MDM 19 张表均含 `tenant_id` | 较好 |
| tenant_id 覆盖业务数据 | SRM/WMS/MES 业务表尚未建设 | 后续必须强制 |
| 查询自动租户隔离 | demo store 显式过滤 | 未达到 SQL 层自动拦截 |
| 新增自动写 tenant_id | demo 中部分支持 | 需服务端上下文写入 |
| 修改/删除租户校验 | demo 有 `ensureTenantAccess` | 需 repository/SQL 层校验 |
| 超级管理员边界 | demo 中有平台管理员例外 | 需正式权限模型 |
| 租户管理员边界 | 前端和 demo 有角色概念 | 需接口权限校验 |
| 供应商用户隔离 | 有供应商角色，但数据维度不足 | 需 supplier_id/owner_id/self scope |
| 模块授权 | 已按租户展示菜单 | 需后端强校验 |
| 套餐限制 | 有用户数/供应商数/仓库数配置 | 未实现额度拦截 |
| 租户停用/到期 | 有字段和状态 | 未实现登录禁用/续费逻辑 |
| 租户级字典/编码 | 已有演示数据 | 需正式 CRUD 和唯一校验 |
| 大客户独立库/私有化 | 未实现 | 需预留部署和数据源策略 |
| 租户初始化 | 只有 demo seed | 需租户开通脚本/任务 |

## 2. 当前优点

- MDM 表结构有清晰的 `tenant_id` 字段。
- MDM 编码唯一性采用 `(tenant_id, code)` 组合，支持租户间相同编码。
- 前端菜单能根据租户模块授权动态展示。
- demo store 中已有 `TenantContext`、`TenantContextFilter`、`TenantContextHolder`。
- 平台超级管理员和普通租户用户已有初步区分。

## 3. 当前关键风险

| 风险 | 严重级别 | 说明 |
| --- | --- | --- |
| 请求头可伪造租户 | P0 | 当前 `TenantContextFilter` 从 `X-Tenant-Id` 读取，缺少 token 可信解析 |
| 无 SQL 层强制隔离 | P0 | 后续一旦接数据库，手写查询容易漏 tenant 条件 |
| 无统一新增填充 | P0 | 新增业务表时可能遗漏 tenant_id |
| 无供应商数据范围 | P1 | 供应商门户需按供应商、订单、用户关系进一步隔离 |
| 套餐额度未拦截 | P1 | 当前只是展示配置，未控制用户数、仓库数等 |
| 租户停用未闭环 | P1 | 停用/过期后应禁止登录和业务访问 |

## 4. 商用建议

1. 认证成功后由服务端 token 解析 tenant_id，禁止信任前端直接传租户。
2. 引入 MyBatis-Plus TenantLineInnerInterceptor、MyBatis 插件或统一 repository 条件注入。
3. 所有业务表建表规范必须包含 `tenant_id`、`create_by`、`create_time`、`update_by`、`update_time`、`deleted`。
4. 所有更新/删除必须使用 `id + tenant_id` 条件。
5. 供应商门户增加 `supplier_id` 或 `external_org_id` 数据边界。
6. 套餐授权实现额度校验：用户数、供应商数、仓库数、模块开通、有效期。
7. 租户开通需自动初始化角色、菜单、字典、编码规则、演示数据。
8. 预留租户数据源策略：共享库共享表、共享库分 schema、独立库。

## 5. 结论

当前多租户模型适合继续演进为 SaaS 商用架构，但还不能直接承载正式客户数据。进入 SRM 前，必须完成可信租户上下文、后端强制租户过滤、租户状态拦截和 MDM 正式接口。
