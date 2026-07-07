-- Platform foundation schema for MySQL 8.
-- This is the baseline migration for tenant, package, module, permission,
-- dictionary, coding rule, file, message, and audit foundation tables.

CREATE TABLE IF NOT EXISTS platform_package (
  package_id VARCHAR(64) NOT NULL,
  package_name VARCHAR(128) NOT NULL,
  module_codes VARCHAR(512) NOT NULL,
  user_limit INT NOT NULL DEFAULT 0,
  supplier_limit INT NOT NULL DEFAULT 0,
  warehouse_limit INT NOT NULL DEFAULT 0,
  valid_days INT NOT NULL DEFAULT 365,
  status VARCHAR(32) NOT NULL DEFAULT 'ENABLED',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (package_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_module (
  module_code VARCHAR(64) NOT NULL,
  module_name VARCHAR(128) NOT NULL,
  module_type VARCHAR(32) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ENABLED',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (module_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_tenant (
  tenant_id VARCHAR(64) NOT NULL,
  tenant_code VARCHAR(64) NOT NULL,
  tenant_name VARCHAR(128) NOT NULL,
  contact_name VARCHAR(64),
  contact_phone VARCHAR(32),
  status VARCHAR(32) NOT NULL DEFAULT 'ENABLED',
  package_id VARCHAR(64),
  expire_time DATE,
  remark VARCHAR(512),
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (tenant_id),
  UNIQUE KEY uk_platform_tenant_code (tenant_code),
  KEY idx_platform_tenant_package (package_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_tenant_module (
  tenant_id VARCHAR(64) NOT NULL,
  module_code VARCHAR(64) NOT NULL,
  enabled TINYINT(1) NOT NULL DEFAULT 0,
  expire_time DATE,
  remark VARCHAR(512),
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (tenant_id, module_code),
  KEY idx_platform_tenant_module_module (module_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_org (
  org_id VARCHAR(64) NOT NULL,
  tenant_id VARCHAR(64) NOT NULL,
  org_name VARCHAR(128) NOT NULL,
  parent_id VARCHAR(64),
  status VARCHAR(32) NOT NULL DEFAULT 'ENABLED',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (org_id),
  KEY idx_platform_org_tenant (tenant_id),
  KEY idx_platform_org_parent (tenant_id, parent_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_role (
  role_id VARCHAR(64) NOT NULL,
  tenant_id VARCHAR(64),
  role_code VARCHAR(64) NOT NULL,
  role_name VARCHAR(128) NOT NULL,
  data_scope VARCHAR(32) NOT NULL DEFAULT 'TENANT',
  permissions TEXT,
  status VARCHAR(32) NOT NULL DEFAULT 'ENABLED',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (role_id),
  UNIQUE KEY uk_platform_role_code (tenant_id, role_code),
  KEY idx_platform_role_tenant (tenant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_user (
  user_id VARCHAR(64) NOT NULL,
  tenant_id VARCHAR(64),
  tenant_code VARCHAR(64),
  username VARCHAR(64) NOT NULL,
  password_hash VARCHAR(128) NOT NULL,
  display_name VARCHAR(128) NOT NULL,
  user_type VARCHAR(32) NOT NULL,
  org_id VARCHAR(64),
  role_codes VARCHAR(512),
  data_scope VARCHAR(32) NOT NULL DEFAULT 'TENANT',
  status VARCHAR(32) NOT NULL DEFAULT 'ENABLED',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id),
  UNIQUE KEY uk_platform_user_username (username),
  KEY idx_platform_user_tenant (tenant_id),
  KEY idx_platform_user_org (tenant_id, org_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_menu (
  menu_id VARCHAR(64) NOT NULL,
  parent_id VARCHAR(64),
  menu_name VARCHAR(128) NOT NULL,
  path VARCHAR(256),
  module_code VARCHAR(64) NOT NULL,
  permission_code VARCHAR(128),
  menu_type VARCHAR(32) NOT NULL DEFAULT 'MENU',
  sort_order INT NOT NULL DEFAULT 0,
  status VARCHAR(32) NOT NULL DEFAULT 'ENABLED',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (menu_id),
  KEY idx_platform_menu_module (module_code),
  KEY idx_platform_menu_parent (parent_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_dict_type (
  dict_id VARCHAR(64) NOT NULL,
  tenant_id VARCHAR(64),
  dict_type VARCHAR(128) NOT NULL,
  dict_name VARCHAR(128) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ENABLED',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (dict_id),
  UNIQUE KEY uk_platform_dict_type (tenant_id, dict_type),
  KEY idx_platform_dict_type_tenant (tenant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_dict_item (
  item_id VARCHAR(64) NOT NULL,
  tenant_id VARCHAR(64),
  dict_type VARCHAR(128) NOT NULL,
  item_value VARCHAR(128) NOT NULL,
  item_label VARCHAR(128) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  status VARCHAR(32) NOT NULL DEFAULT 'ENABLED',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (item_id),
  UNIQUE KEY uk_platform_dict_item (tenant_id, dict_type, item_value),
  KEY idx_platform_dict_item_type (tenant_id, dict_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_coding_rule (
  rule_id VARCHAR(64) NOT NULL,
  tenant_id VARCHAR(64) NOT NULL,
  rule_name VARCHAR(128) NOT NULL,
  prefix VARCHAR(32) NOT NULL,
  date_pattern VARCHAR(32) NOT NULL,
  sequence_length INT NOT NULL DEFAULT 5,
  next_sequence INT NOT NULL DEFAULT 1,
  status VARCHAR(32) NOT NULL DEFAULT 'ENABLED',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (rule_id),
  UNIQUE KEY uk_platform_coding_rule (tenant_id, rule_name),
  KEY idx_platform_coding_rule_tenant (tenant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_file (
  file_id VARCHAR(64) NOT NULL,
  tenant_id VARCHAR(64) NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_type VARCHAR(64) NOT NULL,
  file_size BIGINT NOT NULL DEFAULT 0,
  uploader VARCHAR(64),
  storage_path VARCHAR(512),
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (file_id),
  KEY idx_platform_file_tenant (tenant_id),
  KEY idx_platform_file_type (tenant_id, file_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_message (
  message_id VARCHAR(64) NOT NULL,
  tenant_id VARCHAR(64) NOT NULL,
  receiver VARCHAR(64) NOT NULL,
  message_type VARCHAR(32) NOT NULL,
  title VARCHAR(255) NOT NULL,
  read_status VARCHAR(32) NOT NULL DEFAULT 'UNREAD',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (message_id),
  KEY idx_platform_message_receiver (tenant_id, receiver, read_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_operation_log (
  log_id VARCHAR(64) NOT NULL,
  tenant_id VARCHAR(64) NOT NULL,
  operator VARCHAR(64) NOT NULL,
  action VARCHAR(128) NOT NULL,
  content VARCHAR(1024),
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (log_id),
  KEY idx_platform_operation_log_tenant (tenant_id, create_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS platform_integration_log (
  log_id VARCHAR(64) NOT NULL,
  tenant_id VARCHAR(64) NOT NULL,
  system_code VARCHAR(64) NOT NULL,
  endpoint VARCHAR(255),
  status VARCHAR(32) NOT NULL,
  summary VARCHAR(1024),
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (log_id),
  KEY idx_platform_integration_log_tenant (tenant_id, create_time),
  KEY idx_platform_integration_log_system (tenant_id, system_code, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
