# 平台数据库初始化 SQL 说明

## 目录结构

```text
backend/sql/
  migration/
    V202607071200__platform_foundation_schema.sql
    V202607071300__platform_permission_relations.sql
  schema/
    001_platform_mysql_schema.sql
  seed/
    001_platform_demo_data.sql
    202607071300_platform_permission_menu_demo.sql
  rollback/
    R202607071300__platform_permission_relations_rollback.sql
  platform-mdm-schema.sql
  platform-foundation-demo.sql
  platform-mdm-demo-data.sql
```

## Schema 覆盖范围

平台表：

- `platform_tenant`
- `platform_package`
- `platform_module`
- `platform_tenant_module`
- `platform_user`
- `platform_org`
- `platform_role`
- `platform_menu`
- `platform_user_role`
- `platform_role_menu`
- `platform_tenant_menu`
- `platform_dict_type`
- `platform_dict_item`
- `platform_coding_rule`
- `platform_file`
- `platform_message`
- `platform_operation_log`
- `platform_integration_log`

MDM 表：

- `mdm_supplier`
- `mdm_customer`
- `mdm_material`
- `mdm_plant`
- `mdm_warehouse`
- `mdm_warehouse_area`
- `mdm_warehouse_location`
- `mdm_unit`
- `mdm_barcode_rule`
- `mdm_sn_rule`
- `mdm_batch_rule`
- `mdm_bom_header`
- `mdm_bom_line`
- `mdm_routing_header`
- `mdm_routing_operation`
- `mdm_work_center`
- `mdm_production_line`
- `mdm_equipment`
- `mdm_legacy_wms_mapping`

## 手工初始化顺序

建议使用 utf8mb4 连接 MySQL 客户端，避免 Windows 终端或客户端默认字符集导致中文 seed 数据写入乱码：

```powershell
mysql --default-character-set=utf8mb4 -uroot -p supply_chain_saas
```

```sql
SOURCE backend/sql/schema/001_platform_mysql_schema.sql;
SOURCE backend/sql/seed/001_platform_demo_data.sql;
```

如果 MySQL 客户端当前目录不是项目根目录，请按实际路径调整 `SOURCE` 路径。

## Docker 初始化顺序

Docker Compose 使用：

- `deploy/mysql-init/01_schema.sql`
- `deploy/mysql-init/02_demo_data.sql`

同时将 `backend/sql` 挂载到容器内 `/sql`，保证首次初始化先建表再写演示数据。

## 回滚说明

当前提供了权限关联表的回滚脚本：

```sql
SOURCE backend/sql/rollback/R202607071300__platform_permission_relations_rollback.sql;
```

MDM 与 foundation baseline 属于初始建库脚本，生产环境不建议直接回滚删除。若需回滚，应在空库或测试库中重建，或通过备份恢复。

## 阶段 4.7 新增：若依兼容 MySQL 基线

本轮新增 `backend/sql/mysql`，用于补齐进入 SRM 前的正式数据库命名与租户隔离基线：

```text
backend/sql/mysql/
  001_schema.sql
  002_init_data.sql
  003_demo_data.sql
  migration/
    V202607071400__ruoyi_compatible_baseline_marker.sql
  rollback/
    R202607071400__drop_ruoyi_compatible_baseline.sql
  README.md
```

覆盖表包括：

- 若依风格平台表：`sys_tenant`、`sys_tenant_package`、`sys_tenant_module`、`sys_user`、`sys_dept`、`sys_role`、`sys_menu`、`sys_user_role`、`sys_role_menu`、`sys_dict_type`、`sys_dict_data`、`sys_code_rule`、`sys_file`、`sys_message`、`sys_oper_log`、`sys_api_log`、`sys_login_log`、`sys_config`。
- 主数据表：`mdm_supplier`、`mdm_customer`、`mdm_material`、`mdm_factory`、`mdm_warehouse`、`mdm_zone`、`mdm_location`、`mdm_unit`、`mdm_barcode_rule`、`mdm_sn_rule`、`mdm_batch_rule`、`mdm_bom`、`mdm_work_center`、`mdm_production_line`、`mdm_equipment`。

执行顺序：

```powershell
mysql --default-character-set=utf8mb4 -uroot -p supply_chain_saas
```

```sql
SOURCE backend/sql/mysql/001_schema.sql;
SOURCE backend/sql/mysql/002_init_data.sql;
SOURCE backend/sql/mysql/003_demo_data.sql;
```

当前正式后端骨架仍按已有 `platform_*` SQL 基线准备，`sys_*` 基线暂不直接接入 Docker 初始化，避免破坏已完成的预览与现有后端表命名。进入正式 MySQL 运行态前，需要二选一确认：

- 继续使用当前 `platform_*` 命名，并将若依兼容能力通过代码层适配；
- 或迁移后端 mapper/service 到 `sys_*` 命名，再将 Docker 初始化切换到 `backend/sql/mysql`。
