-- SRM V1 dashboard baseline schema.
-- Target: MySQL 8.x.

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS srm_module_config (
  config_id BIGINT NOT NULL AUTO_INCREMENT,
  tenant_id VARCHAR(64) NOT NULL,
  module_code VARCHAR(64) NOT NULL DEFAULT 'SRM',
  config_key VARCHAR(128) NOT NULL,
  config_value VARCHAR(1024) NULL,
  status CHAR(1) NOT NULL DEFAULT '0',
  create_by VARCHAR(64) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_by VARCHAR(64) NULL,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  del_flag CHAR(1) NOT NULL DEFAULT '0',
  remark VARCHAR(500) NULL,
  PRIMARY KEY (config_id),
  UNIQUE KEY uk_srm_module_config_key (tenant_id, module_code, config_key, del_flag),
  KEY idx_srm_module_config_tenant (tenant_id, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='SRM module tenant configuration';

CREATE TABLE IF NOT EXISTS srm_dashboard_config (
  dashboard_config_id BIGINT NOT NULL AUTO_INCREMENT,
  tenant_id VARCHAR(64) NOT NULL,
  role_code VARCHAR(64) NOT NULL,
  widget_code VARCHAR(64) NOT NULL,
  widget_name VARCHAR(128) NOT NULL,
  visible CHAR(1) NOT NULL DEFAULT '1',
  sort_order INT NOT NULL DEFAULT 0,
  status CHAR(1) NOT NULL DEFAULT '0',
  create_by VARCHAR(64) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_by VARCHAR(64) NULL,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  del_flag CHAR(1) NOT NULL DEFAULT '0',
  remark VARCHAR(500) NULL,
  PRIMARY KEY (dashboard_config_id),
  UNIQUE KEY uk_srm_dashboard_widget (tenant_id, role_code, widget_code, del_flag),
  KEY idx_srm_dashboard_config_tenant (tenant_id, role_code, visible)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='SRM dashboard widget configuration';

CREATE TABLE IF NOT EXISTS srm_dashboard_metric_demo (
  metric_id BIGINT NOT NULL AUTO_INCREMENT,
  tenant_id VARCHAR(64) NOT NULL,
  supplier_id VARCHAR(64) NULL,
  metric_type VARCHAR(64) NOT NULL,
  metric_key VARCHAR(128) NOT NULL,
  metric_label VARCHAR(128) NULL,
  metric_value_decimal DECIMAL(18,4) NULL,
  metric_value_text VARCHAR(512) NULL,
  document_no VARCHAR(128) NULL,
  ref_document_no VARCHAR(128) NULL,
  supplier_code VARCHAR(64) NULL,
  supplier_name VARCHAR(128) NULL,
  amount DECIMAL(18,4) NULL,
  status_code VARCHAR(64) NULL,
  status_label VARCHAR(128) NULL,
  secondary_status_code VARCHAR(64) NULL,
  severity VARCHAR(32) NULL,
  title VARCHAR(255) NULL,
  owner VARCHAR(64) NULL,
  biz_date DATE NULL,
  biz_time DATETIME NULL,
  sort_order INT NOT NULL DEFAULT 0,
  status CHAR(1) NOT NULL DEFAULT '0',
  create_by VARCHAR(64) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_by VARCHAR(64) NULL,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  del_flag CHAR(1) NOT NULL DEFAULT '0',
  remark VARCHAR(500) NULL,
  PRIMARY KEY (metric_id),
  KEY idx_srm_dashboard_metric_tenant_type (tenant_id, metric_type, sort_order),
  KEY idx_srm_dashboard_metric_supplier (tenant_id, supplier_id, metric_type),
  KEY idx_srm_dashboard_metric_doc (tenant_id, document_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='SRM dashboard preview and demo metrics';
