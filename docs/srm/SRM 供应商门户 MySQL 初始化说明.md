# SRM 供应商门户 MySQL 初始化说明

## 脚本

阶段 5.7 新增脚本：

```bash
sql/mysql/srm/migration/V202607141500__srm_supplier_portal_license_baseline.sql
```

导入建议：

```bash
mysql --default-character-set=utf8mb4 -h 127.0.0.1 -P 3306 -u root -p supply_chain_saas < sql/mysql/srm/migration/V202607141500__srm_supplier_portal_license_baseline.sql
```

## 脚本内容

- 修正 SRM、WMS、MES、QMS、EAM、REPORT、AI 模块中文名称。
- 补齐采购经理、财务、供应商质检演示账号。
- 补齐供应商门户菜单。
- 补齐供应商用户绑定。
- 补齐 `srm_module_config` 中供应商门户功能授权配置。

## 安全性

脚本使用 `INSERT IGNORE` 和定向 `UPDATE`，不包含 `DROP`、`TRUNCATE`、整库重建或删除语句。

执行前仍建议备份当前数据库，并确认目标库为本地开发库。
