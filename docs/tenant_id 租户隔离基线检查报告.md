# tenant_id 租户隔离基线检查报告

检查日期：2026-07-07

## 总体结论

当前 tenant_id 设计可以支撑 SRM 业务开发的建模前提：租户内唯一、租户间可重复、平台级配置与租户级业务数据分离。进入 SRM 前仍必须补齐后端运行态 tenant 拦截，不能只依赖前端过滤或手写 SQL 约定。

## 表结构检查

| 类别 | 表 | tenant_id |
| --- | --- | --- |
| 租户 | `platform_tenant` | 主键即租户 ID |
| 授权 | `platform_tenant_module`、`platform_tenant_menu` | 必填 |
| 用户组织角色 | `platform_user`、`platform_org`、`platform_role`、`platform_user_role`、`platform_role_menu` | 支持租户维度，平台角色允许为空 |
| 字典编码 | `platform_dict_type`、`platform_dict_item`、`platform_coding_rule` | 支持租户维度，通用字典允许为空 |
| 文件消息日志 | `platform_file`、`platform_message`、`platform_operation_log`、`platform_integration_log` | 必填 |
| MDM | 供应商、客户、物料、工厂、仓库、库区、库位、单位、条码、SN、批次、BOM、工艺、工作中心、产线、设备 | 必填 |

## 设计判断

- 租户表字段满足 `tenant_id`、`tenant_code`、`tenant_name`、联系人、状态、套餐、有效期、备注、创建/更新时间要求。
- 用户、组织、角色均可归属于租户。
- 菜单为平台级目录，角色菜单和租户菜单覆盖支持租户级授权。
- 主数据以 `(tenant_id, code)` 建唯一索引，支持不同租户使用相同供应商编码、物料编码、仓库编码。
- SRM 后续采购订单、送货单、报价、对账等业务表应全部强制包含 `tenant_id`。

## 风险清单

| 风险 | 严重级别 | 说明 |
| --- | --- | --- |
| SQL 层未强制追加 tenant 条件 | P0 | 目前 mapper 只在占位查询中手写 tenant 条件，尚无全局拦截器 |
| 演示请求头仍可回退租户上下文 | P0 | 生产必须关闭 header 回退，仅信任 token claims |
| 前端 mock 过滤不是安全边界 | P0 | 前端只用于预览，不能作为隔离机制 |
| platform_role 支持 tenant_id 为空 | P1 | 平台超级管理员需要该能力，但业务角色必须强制带租户 |

## SRM 建模要求

SRM 表必须遵守：

- 每张业务表必须包含 `tenant_id`。
- 租户内业务单号唯一：`UNIQUE (tenant_id, document_no)`。
- 引用供应商、物料、文件、消息、日志时必须校验相同 `tenant_id`。
- 平台超级管理员跨租户查询必须显式走审计日志。
- 租户管理员、采购员、供应商用户不得跨租户访问。

## 是否需要调整 tenant_id 方案

不需要调整主方案。进入 SRM 前需要补强运行态机制：token claims、MyBatis tenant interceptor、数据权限拦截、接口日志审计。

## 阶段 4.7 若依兼容 SQL 检查补充

`backend/sql/mysql/001_schema.sql` 已按以下原则补齐：

- 需要租户隔离的平台运行表均包含 `tenant_id`，包括 `sys_user`、`sys_dept`、`sys_role`、`sys_user_role`、`sys_role_menu`、`sys_code_rule`、`sys_file`、`sys_message`、`sys_oper_log`、`sys_api_log`、`sys_login_log`。
- MDM 主数据表全部包含 `tenant_id`，并按 `(tenant_id, code, del_flag)` 建立唯一约束或索引，支持不同租户使用相同供应商编码、物料编码、仓库编码、库位编码。
- `sys_menu` 支持平台级菜单和租户级菜单，保留 `tenant_id`、`module_code`、`menu_scope`，菜单展示应同时受模块授权和角色菜单权限控制。
- `sys_tenant_package` 是平台级套餐目录，不按租户隔离；租户与套餐关系通过 `sys_tenant.package_id` 体现。

仍需在运行态补齐：

- MyBatis tenant 拦截器或统一数据权限插件。
- 禁止生产环境通过请求头直接覆盖 `tenant_id`。
- 平台超级管理员跨租户查询必须显式授权并写入 `sys_oper_log`。
