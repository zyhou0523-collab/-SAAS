-- Rollback for the RuoYi-compatible baseline.
-- Use only in empty, development, or test databases. Do not run in production without backup approval.

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS mdm_equipment;
DROP TABLE IF EXISTS mdm_production_line;
DROP TABLE IF EXISTS mdm_work_center;
DROP TABLE IF EXISTS mdm_bom;
DROP TABLE IF EXISTS mdm_batch_rule;
DROP TABLE IF EXISTS mdm_sn_rule;
DROP TABLE IF EXISTS mdm_barcode_rule;
DROP TABLE IF EXISTS mdm_location;
DROP TABLE IF EXISTS mdm_zone;
DROP TABLE IF EXISTS mdm_warehouse;
DROP TABLE IF EXISTS mdm_factory;
DROP TABLE IF EXISTS mdm_material;
DROP TABLE IF EXISTS mdm_unit;
DROP TABLE IF EXISTS mdm_customer;
DROP TABLE IF EXISTS mdm_supplier;

DROP TABLE IF EXISTS sys_schema_version;
DROP TABLE IF EXISTS sys_config;
DROP TABLE IF EXISTS sys_login_log;
DROP TABLE IF EXISTS sys_api_log;
DROP TABLE IF EXISTS sys_oper_log;
DROP TABLE IF EXISTS sys_message;
DROP TABLE IF EXISTS sys_file;
DROP TABLE IF EXISTS sys_code_rule;
DROP TABLE IF EXISTS sys_dict_data;
DROP TABLE IF EXISTS sys_dict_type;
DROP TABLE IF EXISTS sys_role_menu;
DROP TABLE IF EXISTS sys_user_role;
DROP TABLE IF EXISTS sys_user;
DROP TABLE IF EXISTS sys_menu;
DROP TABLE IF EXISTS sys_role;
DROP TABLE IF EXISTS sys_dept;
DROP TABLE IF EXISTS sys_tenant_module;
DROP TABLE IF EXISTS sys_tenant;
DROP TABLE IF EXISTS sys_tenant_package;

SET FOREIGN_KEY_CHECKS = 1;
