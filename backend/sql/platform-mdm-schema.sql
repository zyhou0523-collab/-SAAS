-- Supply Chain SaaS Platform MDM schema proposal.
-- MySQL 8 compatible DDL. All master data tables include tenant_id.

CREATE TABLE mdm_supplier (
  supplier_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  supplier_code VARCHAR(64) NOT NULL,
  supplier_name VARCHAR(128) NOT NULL,
  unified_social_credit_code VARCHAR(64) NULL,
  supplier_type VARCHAR(64) NULL,
  contact_name VARCHAR(64) NULL,
  contact_phone VARCHAR(64) NULL,
  email VARCHAR(128) NULL,
  address VARCHAR(255) NULL,
  admission_status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
  cooperation_status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  qualification_status VARCHAR(32) NULL,
  payment_terms VARCHAR(128) NULL,
  payment_method VARCHAR(64) NULL,
  legacy_wms_supplier_id BIGINT NULL,
  legacy_wms_supplier_code VARCHAR(64) NULL,
  vmi_flag TINYINT(1) NOT NULL DEFAULT 0,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_supplier_code (tenant_id, supplier_code),
  KEY idx_mdm_supplier_legacy (tenant_id, legacy_wms_supplier_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_customer (
  customer_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  customer_code VARCHAR(64) NOT NULL,
  customer_name VARCHAR(128) NOT NULL,
  customer_type VARCHAR(64) NULL,
  contact_name VARCHAR(64) NULL,
  contact_phone VARCHAR(64) NULL,
  email VARCHAR(128) NULL,
  address VARCHAR(255) NULL,
  country_region VARCHAR(64) NULL,
  cooperation_status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  legacy_wms_customer_id BIGINT NULL,
  legacy_wms_customer_code VARCHAR(64) NULL,
  vmi_flag TINYINT(1) NOT NULL DEFAULT 0,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_customer_code (tenant_id, customer_code),
  KEY idx_mdm_customer_legacy (tenant_id, legacy_wms_customer_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_unit (
  unit_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  unit_code VARCHAR(32) NOT NULL,
  unit_name VARCHAR(64) NOT NULL,
  base_unit_flag TINYINT(1) NOT NULL DEFAULT 0,
  decimal_scale INT NOT NULL DEFAULT 0,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_unit_code (tenant_id, unit_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_material (
  material_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  material_code VARCHAR(64) NOT NULL,
  material_name VARCHAR(128) NOT NULL,
  product_code VARCHAR(64) NULL,
  product_name VARCHAR(128) NULL,
  material_type VARCHAR(64) NULL,
  specification VARCHAR(128) NULL,
  model VARCHAR(128) NULL,
  product_family VARCHAR(128) NULL,
  product_class VARCHAR(128) NULL,
  unit_id BIGINT NULL,
  unit_code VARCHAR(32) NOT NULL DEFAULT 'PCS',
  manage_sn_flag TINYINT(1) NOT NULL DEFAULT 0,
  manage_batch_flag TINYINT(1) NOT NULL DEFAULT 1,
  battery_flag TINYINT(1) NOT NULL DEFAULT 0,
  shelf_life_days INT NULL,
  safety_stock DECIMAL(18,6) NULL,
  aging_threshold_days INT NULL,
  weight DECIMAL(18,6) NULL,
  volume DECIMAL(18,6) NULL,
  sap_plant VARCHAR(32) NULL,
  sap_storage_location VARCHAR(32) NULL,
  legacy_wms_product_id BIGINT NULL,
  legacy_wms_product_code VARCHAR(64) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_material_code (tenant_id, material_code),
  KEY idx_mdm_material_product_code (tenant_id, product_code),
  KEY idx_mdm_material_legacy (tenant_id, legacy_wms_product_id),
  CONSTRAINT fk_mdm_material_unit FOREIGN KEY (unit_id) REFERENCES mdm_unit(unit_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_plant (
  plant_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  plant_code VARCHAR(64) NOT NULL,
  plant_name VARCHAR(128) NOT NULL,
  sap_plant_code VARCHAR(32) NULL,
  org_id VARCHAR(64) NULL,
  country VARCHAR(64) NULL,
  region VARCHAR(64) NULL,
  city VARCHAR(64) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_plant_code (tenant_id, plant_code),
  KEY idx_mdm_plant_sap (tenant_id, sap_plant_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_warehouse (
  warehouse_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  warehouse_code VARCHAR(64) NOT NULL,
  warehouse_name VARCHAR(128) NOT NULL,
  warehouse_type VARCHAR(64) NULL,
  plant_id BIGINT NULL,
  sap_plant_code VARCHAR(32) NULL,
  sap_storage_location VARCHAR(32) NULL,
  region VARCHAR(64) NULL,
  country VARCHAR(64) NULL,
  city VARCHAR(64) NULL,
  owner_type VARCHAR(32) NULL,
  owner_code VARCHAR(64) NULL,
  own_flag TINYINT(1) NOT NULL DEFAULT 1,
  vmi_flag TINYINT(1) NOT NULL DEFAULT 0,
  legacy_wms_warehouse_id BIGINT NULL,
  legacy_wms_warehouse_code VARCHAR(64) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_warehouse_code (tenant_id, warehouse_code),
  KEY idx_mdm_warehouse_legacy (tenant_id, legacy_wms_warehouse_id),
  CONSTRAINT fk_mdm_warehouse_plant FOREIGN KEY (plant_id) REFERENCES mdm_plant(plant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_warehouse_area (
  area_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  warehouse_id BIGINT NOT NULL,
  area_code VARCHAR(64) NOT NULL,
  area_name VARCHAR(128) NOT NULL,
  area_type VARCHAR(64) NULL,
  quality_status_limit VARCHAR(64) NULL,
  legacy_wms_area_id BIGINT NULL,
  legacy_wms_area_code VARCHAR(64) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_area_code (tenant_id, warehouse_id, area_code),
  KEY idx_mdm_area_legacy (tenant_id, legacy_wms_area_id),
  CONSTRAINT fk_mdm_area_warehouse FOREIGN KEY (warehouse_id) REFERENCES mdm_warehouse(warehouse_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_warehouse_location (
  location_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  warehouse_id BIGINT NOT NULL,
  area_id BIGINT NOT NULL,
  location_code VARCHAR(64) NOT NULL,
  location_name VARCHAR(128) NOT NULL,
  rack_no VARCHAR(32) NULL,
  level_no VARCHAR(32) NULL,
  column_no VARCHAR(32) NULL,
  capacity DECIMAL(18,6) NULL,
  frozen_flag TINYINT(1) NOT NULL DEFAULT 0,
  legacy_wms_location_id BIGINT NULL,
  legacy_wms_location_code VARCHAR(64) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_location_code (tenant_id, warehouse_id, location_code),
  KEY idx_mdm_location_legacy (tenant_id, legacy_wms_location_id),
  CONSTRAINT fk_mdm_location_warehouse FOREIGN KEY (warehouse_id) REFERENCES mdm_warehouse(warehouse_id),
  CONSTRAINT fk_mdm_location_area FOREIGN KEY (area_id) REFERENCES mdm_warehouse_area(area_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_barcode_rule (
  rule_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  rule_code VARCHAR(64) NOT NULL,
  rule_name VARCHAR(128) NOT NULL,
  barcode_object VARCHAR(64) NOT NULL,
  prefix VARCHAR(64) NULL,
  date_pattern VARCHAR(32) NULL,
  sequence_length INT NOT NULL DEFAULT 5,
  parse_regex VARCHAR(255) NULL,
  sample_code VARCHAR(128) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_barcode_rule (tenant_id, rule_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_sn_rule (
  rule_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  rule_code VARCHAR(64) NOT NULL,
  rule_name VARCHAR(128) NOT NULL,
  material_id BIGINT NULL,
  sn_source VARCHAR(64) NOT NULL DEFAULT 'MES',
  required_flag TINYINT(1) NOT NULL DEFAULT 0,
  unique_scope VARCHAR(32) NOT NULL DEFAULT 'TENANT',
  sample_sn VARCHAR(128) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_sn_rule (tenant_id, rule_code),
  CONSTRAINT fk_mdm_sn_rule_material FOREIGN KEY (material_id) REFERENCES mdm_material(material_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_batch_rule (
  rule_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  rule_code VARCHAR(64) NOT NULL,
  rule_name VARCHAR(128) NOT NULL,
  batch_source VARCHAR(64) NOT NULL DEFAULT 'SYSTEM',
  batch_format VARCHAR(128) NULL,
  required_flag TINYINT(1) NOT NULL DEFAULT 1,
  unique_scope VARCHAR(32) NOT NULL DEFAULT 'MATERIAL',
  sample_batch_no VARCHAR(128) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_batch_rule (tenant_id, rule_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_legacy_wms_mapping (
  mapping_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  legacy_table_name VARCHAR(64) NOT NULL,
  legacy_pk_value VARCHAR(128) NOT NULL,
  legacy_code VARCHAR(128) NULL,
  mdm_table_name VARCHAR(64) NOT NULL,
  mdm_id BIGINT NOT NULL,
  mdm_code VARCHAR(128) NOT NULL,
  migration_status VARCHAR(32) NOT NULL DEFAULT 'MAPPED',
  clean_required_flag TINYINT(1) NOT NULL DEFAULT 0,
  remark VARCHAR(255) NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_legacy_mapping (tenant_id, legacy_table_name, legacy_pk_value, mdm_table_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_bom_header (
  bom_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  bom_code VARCHAR(64) NOT NULL,
  material_id BIGINT NOT NULL,
  version_no VARCHAR(32) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'DRAFT',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_bom (tenant_id, bom_code, version_no),
  CONSTRAINT fk_mdm_bom_material FOREIGN KEY (material_id) REFERENCES mdm_material(material_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_bom_line (
  bom_line_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  bom_id BIGINT NOT NULL,
  line_no INT NOT NULL,
  component_material_id BIGINT NOT NULL,
  usage_qty DECIMAL(18,6) NOT NULL,
  unit_code VARCHAR(32) NOT NULL,
  UNIQUE KEY uk_mdm_bom_line (tenant_id, bom_id, line_no),
  CONSTRAINT fk_mdm_bom_line_header FOREIGN KEY (bom_id) REFERENCES mdm_bom_header(bom_id),
  CONSTRAINT fk_mdm_bom_line_material FOREIGN KEY (component_material_id) REFERENCES mdm_material(material_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_routing_header (
  routing_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  routing_code VARCHAR(64) NOT NULL,
  routing_name VARCHAR(128) NOT NULL,
  material_id BIGINT NOT NULL,
  version_no VARCHAR(32) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'DRAFT',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_mdm_routing (tenant_id, routing_code, version_no),
  CONSTRAINT fk_mdm_routing_material FOREIGN KEY (material_id) REFERENCES mdm_material(material_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_work_center (
  work_center_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  work_center_code VARCHAR(64) NOT NULL,
  work_center_name VARCHAR(128) NOT NULL,
  plant_id BIGINT NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  UNIQUE KEY uk_mdm_work_center (tenant_id, work_center_code),
  CONSTRAINT fk_mdm_work_center_plant FOREIGN KEY (plant_id) REFERENCES mdm_plant(plant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_routing_operation (
  operation_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  routing_id BIGINT NOT NULL,
  operation_no VARCHAR(32) NOT NULL,
  operation_name VARCHAR(128) NOT NULL,
  work_center_id BIGINT NULL,
  standard_time_minutes DECIMAL(18,6) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  UNIQUE KEY uk_mdm_routing_operation (tenant_id, routing_id, operation_no),
  CONSTRAINT fk_mdm_routing_operation_header FOREIGN KEY (routing_id) REFERENCES mdm_routing_header(routing_id),
  CONSTRAINT fk_mdm_routing_operation_wc FOREIGN KEY (work_center_id) REFERENCES mdm_work_center(work_center_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_production_line (
  production_line_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  production_line_code VARCHAR(64) NOT NULL,
  production_line_name VARCHAR(128) NOT NULL,
  plant_id BIGINT NOT NULL,
  work_center_id BIGINT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  UNIQUE KEY uk_mdm_production_line (tenant_id, production_line_code),
  CONSTRAINT fk_mdm_line_plant FOREIGN KEY (plant_id) REFERENCES mdm_plant(plant_id),
  CONSTRAINT fk_mdm_line_work_center FOREIGN KEY (work_center_id) REFERENCES mdm_work_center(work_center_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE mdm_equipment (
  equipment_id BIGINT PRIMARY KEY,
  tenant_id VARCHAR(64) NOT NULL,
  equipment_code VARCHAR(64) NOT NULL,
  equipment_name VARCHAR(128) NOT NULL,
  plant_id BIGINT NOT NULL,
  work_center_id BIGINT NULL,
  production_line_id BIGINT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  UNIQUE KEY uk_mdm_equipment (tenant_id, equipment_code),
  CONSTRAINT fk_mdm_equipment_plant FOREIGN KEY (plant_id) REFERENCES mdm_plant(plant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
