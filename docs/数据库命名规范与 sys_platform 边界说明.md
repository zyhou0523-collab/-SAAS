# 数据库命名规范与 sys_platform 边界说明

制定日期：2026-07-07

## 最终推荐命名路线

供应链 SaaS 平台采用分层前缀命名，避免后续 SRM、WMS、MES、OA 与平台底座混表。

| 前缀 | 归属 | 示例 |
| --- | --- | --- |
| `sys_*` | 若依原生或系统基础表 | `sys_user`、`sys_role`、`sys_menu`、`sys_dept`、`sys_dict_type`、`sys_dict_data`、`sys_config`、`sys_oper_log` |
| `platform_*` | SaaS 平台扩展能力 | `platform_tenant`、`platform_package`、`platform_tenant_module`、`platform_file`、`platform_message`、`platform_integration_log` |
| `mdm_*` | 主数据中心 | `mdm_supplier`、`mdm_material`、`mdm_warehouse`、`mdm_location` |
| `srm_*` | 供应商协同 SRM | 后续 SRM 表统一使用 |
| `wms_*` | 仓储管理 WMS | 后续 WMS 表统一使用 |
| `mes_*` | 生产管理 MES | 后续 MES 表统一使用 |
| `oa_*` | OA 协同流程 | 后续 OA 表统一使用 |
| `integration_*` | 集成中心 | ERP、SAP、第三方接口配置和映射 |
| `report_*` | 报表中心 | 指标、看板、报表配置 |
| `ai_*` | AI 能力 | 助手会话、知识索引、提示词配置 |

## sys_* 与 platform_* 边界

`sys_*` 表用于系统基础能力，重点兼容若依/RuoYi 生态：

- 用户、组织、角色、菜单、按钮权限。
- 字典、系统参数。
- 登录日志、操作日志。
- 与若依后台管理高度一致的通用系统表。

`platform_*` 表用于 SaaS 商业化和平台扩展能力：

- 租户、套餐、模块授权、订阅、租户配置。
- 平台文件中心、消息中心、集成日志等跨模块公共能力。
- 模块开通、关闭、试用、到期、额度限制等 SaaS 能力。
- 不属于若依原生系统管理，但所有业务模块都会复用的能力。

## 当前项目现实状态

当前项目已存在两类 SQL：

- 当前后端主线：`backend/sql/schema`、`backend/sql/migration`、`backend/sql/seed`，以 `platform_*` 和 `mdm_*` 为主。
- 阶段 4.7 若依兼容基线：`backend/sql/mysql`，补齐 `sys_*` 与 tenant-scoped `mdm_*` 表。

为了不破坏已有预览和后端骨架，当前不强制把后端从 `platform_*` 切换到 `sys_*`。进入真实后端联调前必须确认最终路线：

- 路线 A：保持当前 `platform_*` 平台主线，`sys_*` 仅作为若依兼容参考。
- 路线 B：将用户、角色、菜单、组织、字典、日志迁移到 `sys_*`，将租户、套餐、模块授权等 SaaS 能力保留在 `platform_*`。

推荐采用路线 B，但需要在 JDK、Maven、MySQL 环境具备后完成 mapper/service 适配验证。

## 业务模块命名规则

业务模块不得使用 `sys_*` 或 `platform_*` 承载业务单据。

SRM 后续使用：

```text
srm_*
```

WMS 后续使用：

```text
wms_*
```

MES 后续使用：

```text
mes_*
```

OA 后续使用：

```text
oa_*
```

## 字段规范

租户级业务表必须包含：

```sql
tenant_id VARCHAR(64) NOT NULL
```

通用审计字段建议：

```sql
create_by VARCHAR(64) NULL,
create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
update_by VARCHAR(64) NULL,
update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
del_flag CHAR(1) NOT NULL DEFAULT '0',
remark VARCHAR(500) NULL
```

租户内唯一编码：

```sql
UNIQUE KEY uk_xxx_code (tenant_id, code, del_flag)
```

## SRM 建模要求

SRM 表必须：

- 使用 `srm_*` 前缀。
- 每张租户业务表包含 `tenant_id`。
- 单号、编码、外部单据号按租户内唯一设计。
- 引用 MDM 数据时校验相同 `tenant_id`。
- 文件、消息、日志通过平台公共能力接入，不复制平台表。
- 不直接访问旧 WMS 或 OA 表。

## 结论

当前推荐采用“若依系统基础 `sys_*` + SaaS 平台扩展 `platform_*` + 业务模块独立前缀”的混合命名规范。SRM 预览版和 SQL 草案可以立即按 `srm_*` 开始，不需要等待 `sys_*` 与 `platform_*` 最终迁移完成，但正式后端联调前必须确认平台表命名路线。
