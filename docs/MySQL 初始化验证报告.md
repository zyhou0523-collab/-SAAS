# MySQL 初始化验证报告

检查日期：2026-07-08

## 结论

MySQL Real Backend dev 库已完成初始化：

- MySQL 服务：`MYSQL80`，状态 `Running`
- 端口：`127.0.0.1:3306`
- 版本：8.0.46
- 数据库：`supply_chain_saas_dev`
- 字符集：`utf8mb4`
- 排序规则：`utf8mb4_0900_ai_ci`

本报告不记录本机数据库密码。启动和初始化命令统一使用 `<mysql-password>` 占位。

## 执行原则

- 未执行 `DROP DATABASE`。
- 未盲目删除已有数据库。
- 创建独立开发库 `supply_chain_saas_dev`。
- SQL 初始化优先执行当前 Java Mapper 对齐的 `platform_* + mdm_* + srm_*` 主线。
- `backend/sql/mysql` 是 `sys_* + mdm_*` 若依兼容基线，本轮未作为当前 Spring Boot 主线执行。

## 已执行 SQL 顺序

1. `backend/sql/migration/V202607071200__platform_foundation_schema.sql`
2. `backend/sql/migration/V202607071300__platform_permission_relations.sql`
3. `backend/sql/platform-mdm-schema.sql`
4. `backend/sql/platform-mdm-demo-data.sql`
5. `backend/sql/platform-foundation-demo.sql`
6. `backend/sql/seed/202607071300_platform_permission_menu_demo.sql`
7. `sql/mysql/srm/001_srm_schema.sql`
8. `sql/mysql/srm/002_srm_init_data.sql`
9. `sql/mysql/srm/003_srm_demo_data.sql`
10. `sql/mysql/srm/004_srm_supplier_demo_data.sql`
11. `sql/mysql/srm/005_srm_sourcing_demo_data.sql`
12. `sql/mysql/srm/006_srm_purchase_order_demo_data.sql`
13. `sql/mysql/srm/007_srm_delivery_notice_demo_data.sql`
14. `sql/mysql/srm/008_srm_fulfillment_reconciliation_invoice_demo_data.sql`

## 初始化过程问题

Windows 中文路径下使用 `mysql source` 和 PowerShell `Get-Content | mysql` 会造成路径或中文编码问题。最终使用 `cmd /c mysql ... < "绝对路径.sql"` 执行含中文 demo 数据的脚本，中文写入正常。

`sql/mysql/srm/006_srm_purchase_order_demo_data.sql` 原始第三行采购订单 demo 数据缺少金额字段，执行时报：

```text
ERROR 1136 (21S01): Column count doesn't match value count at row 3
```

本轮仅修正该 demo SQL 行的金额字段，未修改业务逻辑代码。

## 关键表数据量

| 表 | 行数 |
| --- | ---: |
| `platform_package` | 4 |
| `platform_tenant` | 2 |
| `platform_user` | 9 |
| `platform_menu` | 50 |
| `platform_role_menu` | 200 |
| `mdm_supplier` | 3 |
| `mdm_material` | 4 |
| `mdm_warehouse` | 3 |
| `srm_module_config` | 4 |
| `srm_dashboard_metric_demo` | 71 |
| `srm_supplier_profile` | 12 |
| `srm_inquiry` | 4 |
| `srm_quotation` | 4 |
| `srm_price_compare` | 4 |
| `srm_purchase_order` | 5 |
| `srm_delivery_notice` | 5 |
| `srm_fulfillment_result` | 6 |
| `srm_reconciliation` | 6 |
| `srm_invoice` | 5 |

## 中文数据抽样

已确认 MySQL 中存在中文演示数据，例如：

- `CATL 电芯供应商`
- `DHL 仓储物流`
- `CATL 华南供应商`
- MDM 单位：`件`、`箱`

PowerShell `ConvertTo-Json` 输出中部分中文显示 mojibake，是终端编码显示问题，不代表数据库存储乱码。

## 数据库当前定位

当前数据库为 Real Backend dev 基线，可用于：

- 后端启动验证
- SRM dashboard 查询验证
- mapper/schema 对齐问题排查
- 5.7 前后端同步开发的真实库基线

尚未完成：

- Docker MySQL 初始化验证
- 生产级账号权限拆分
- 数据库迁移工具自动化
- 完整写接口事务与回滚验证
