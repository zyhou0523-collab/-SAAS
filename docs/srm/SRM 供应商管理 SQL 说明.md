# SRM 供应商管理 SQL 说明

## 表清单

| 表 | 用途 |
| --- | --- |
| `srm_supplier_profile` | 供应商 SRM 业务扩展档案 |
| `srm_supplier_qualification` | 供应商资质与附件 |
| `srm_supplier_contact` | 供应商联系人 |
| `srm_supplier_user` | 供应商与平台用户绑定 |
| `srm_supplier_admission_record` | 准入状态流转记录 |

## 字段要求

所有表均包含 `tenant_id`、`create_by`、`create_time`、`update_by`、`update_time`、`del_flag`、`remark`。

## 唯一性

`srm_supplier_profile` 使用 `tenant_id + supplier_id + del_flag` 保持一个租户内同一 MDM 供应商只存在一条 SRM 扩展档案。

`srm_supplier_user` 使用 `tenant_id + supplier_id + user_id + del_flag` 避免重复绑定。

## MDM 引用

`supplier_id` 引用 `mdm_supplier.supplier_id`。本阶段未强制创建外键，原因是部分商用部署会采用逻辑外键和跨库拆分，正式部署时可按数据库策略补充外键或一致性校验。

## 脚本

- `sql/mysql/srm/001_srm_schema.sql`
- `sql/mysql/srm/004_srm_supplier_demo_data.sql`
- `sql/mysql/srm/migration/V202607071830__srm_supplier_management_baseline.sql`
