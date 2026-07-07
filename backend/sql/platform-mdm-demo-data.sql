-- Tenant-isolated MDM demo data for SRM and WMS scenarios.
-- Same material_code is intentionally used by T10001 and T10002 to prove tenant-scoped uniqueness.

INSERT INTO mdm_unit (unit_id, tenant_id, unit_code, unit_name, base_unit_flag, decimal_scale, status) VALUES
  (110001, 'T10001', 'PCS', '件', 1, 0, 'ACTIVE'),
  (110002, 'T10001', 'BOX', '箱', 0, 0, 'ACTIVE'),
  (120001, 'T10002', 'PCS', '件', 1, 0, 'ACTIVE'),
  (120002, 'T10002', 'BOX', '箱', 0, 0, 'ACTIVE');

INSERT INTO mdm_supplier
  (supplier_id, tenant_id, supplier_code, supplier_name, supplier_type, contact_name, contact_phone, admission_status, cooperation_status, qualification_status, payment_terms, payment_method, legacy_wms_supplier_code, vmi_flag, status)
VALUES
  (111001, 'T10001', 'SUP-CATL-001', 'CATL 电芯供应商', 'MATERIAL', '张工', '13900000001', 'APPROVED', 'ACTIVE', 'VALID', 'NET30', 'BANK_TRANSFER', 'SUP-CATL-001', 1, 'ACTIVE'),
  (111002, 'T10001', 'SUP-DHL-004', 'DHL 仓储物流', 'LOGISTICS', 'DHL Ops', '13900000004', 'APPROVED', 'ACTIVE', 'VALID', 'NET30', 'BANK_TRANSFER', 'SUP-DHL-004', 0, 'ACTIVE'),
  (121001, 'T10002', 'SUP-CATL-001', 'CATL 华南供应商', 'MATERIAL', '王工', '13910000001', 'APPROVED', 'ACTIVE', 'VALID', 'NET45', 'BANK_TRANSFER', 'SUP-CATL-001', 1, 'ACTIVE');

INSERT INTO mdm_customer
  (customer_id, tenant_id, customer_code, customer_name, customer_type, contact_name, contact_phone, address, country_region, cooperation_status, legacy_wms_customer_code, vmi_flag, status)
VALUES
  (112001, 'T10001', 'CUST-TESLA-001', 'Tesla Energy China', 'DIRECT', '王经理', '13800000001', '上海临港新能源园区', '中国', 'ACTIVE', 'CUST-TESLA-001', 1, 'ACTIVE'),
  (112002, 'T10001', '1000', '海兴电力', 'OWNER', NULL, NULL, NULL, '中国', 'ACTIVE', '1000', 0, 'ACTIVE'),
  (122001, 'T10002', 'CUST-TESLA-001', 'Tesla Energy South China', 'DIRECT', '李经理', '13810000001', '深圳坪山园区', '中国', 'ACTIVE', 'CUST-TESLA-001', 1, 'ACTIVE'),
  (122002, 'T10002', '3060', '杭州利沃得', 'OWNER', NULL, NULL, NULL, '中国', 'ACTIVE', '3060', 0, 'ACTIVE');

INSERT INTO mdm_material
  (material_id, tenant_id, material_code, material_name, product_code, product_name, material_type, specification, model, product_family, product_class, unit_id, unit_code, manage_sn_flag, manage_batch_flag, battery_flag, shelf_life_days, safety_stock, aging_threshold_days, sap_plant, sap_storage_location, legacy_wms_product_code, status)
VALUES
  (113001, 'T10001', 'GT3-10KD1R11004', '三相并网逆变器', 'GT3-10KD1R11004', '三相并网逆变器', 'FINISHED_GOODS', 'GT3-10K-D1R1', 'GT3-10K-D1R1', '逆变器', '并网逆变器', 110001, 'PCS', 1, 1, 0, 365, 10, 150, '3060', '1001', 'GT3-10KD1R11004', 'ACTIVE'),
  (113002, 'T10001', 'SP-BMS-001', 'BMS 控制板', 'SP-BMS-001', 'BMS 控制板', 'VMI_MATERIAL', 'SP-BMS', 'SP-BMS', 'BMS', '控制板', 110001, 'PCS', 1, 1, 0, 365, 20, 240, '3060', '1001', 'SP-BMS-001', 'ACTIVE'),
  (123001, 'T10002', 'GT3-10KD1R11004', '三相并网逆变器', 'GT3-10KD1R11004', '三相并网逆变器', 'FINISHED_GOODS', 'GT3-10K-D1R1', 'GT3-10K-D1R1', '逆变器', '并网逆变器', 120001, 'PCS', 1, 1, 0, 365, 10, 150, '3060', '2001', 'GT3-10KD1R11004', 'ACTIVE'),
  (123002, 'T10002', 'SP-CABLE-001', '高压线束', 'SP-CABLE-001', '高压线束', 'VMI_MATERIAL', 'SP-CABLE', 'SP-CABLE', '线束', '高压线束', 120001, 'PCS', 0, 1, 0, 365, 30, 240, '3060', '2001', 'SP-CABLE-001', 'ACTIVE');

INSERT INTO mdm_plant (plant_id, tenant_id, plant_code, plant_name, sap_plant_code, country, region, city, status) VALUES
  (114001, 'T10001', 'PLANT-HZ', '杭州制造工厂', '3060', '中国', '华东', '杭州', 'ACTIVE'),
  (124001, 'T10002', 'PLANT-SZ', '深圳制造工厂', '3060', '中国', '华南', '深圳', 'ACTIVE');

INSERT INTO mdm_warehouse
  (warehouse_id, tenant_id, warehouse_code, warehouse_name, warehouse_type, plant_id, sap_plant_code, sap_storage_location, region, country, city, owner_type, owner_code, own_flag, vmi_flag, legacy_wms_warehouse_code, status)
VALUES
  (115001, 'T10001', 'WH-HZ-CENTRAL', '杭州集团总仓', 'CENTRAL', 114001, '3060', '1001', '华东', '中国', '杭州', 'SELF', NULL, 1, 0, 'WH-HZ-CENTRAL', 'ACTIVE'),
  (115002, 'T10001', 'WH-SUP-CATL-VMI', 'CATL 供应商 VMI 仓', 'SUPPLIER_VMI', 114001, '3060', '1002', '华东', '中国', '宁德', 'SUPPLIER', 'SUP-CATL-001', 0, 1, 'WH-SUP-CATL-VMI', 'ACTIVE'),
  (125001, 'T10002', 'WH-HZ-CENTRAL', '华南集团总仓', 'CENTRAL', 124001, '3060', '2001', '华南', '中国', '深圳', 'SELF', NULL, 1, 0, 'WH-HZ-CENTRAL', 'ACTIVE');

INSERT INTO mdm_warehouse_area
  (area_id, tenant_id, warehouse_id, area_code, area_name, area_type, quality_status_limit, legacy_wms_area_code, status)
VALUES
  (116001, 'T10001', 115001, 'AREA-GOOD-01', '良品区', 'GOOD', 'QUALIFIED', 'AREA-GOOD-01', 'ACTIVE'),
  (116002, 'T10001', 115001, 'AREA-QC-01', '待检区', 'QC', 'PENDING', 'AREA-QC-01', 'ACTIVE'),
  (126001, 'T10002', 125001, 'AREA-GOOD-01', '良品区', 'GOOD', 'QUALIFIED', 'AREA-GOOD-01', 'ACTIVE');

INSERT INTO mdm_warehouse_location
  (location_id, tenant_id, warehouse_id, area_id, location_code, location_name, rack_no, level_no, column_no, capacity, frozen_flag, legacy_wms_location_code, status)
VALUES
  (117001, 'T10001', 115001, 116001, 'A01-01-01', 'A01 标准库位', 'R01', 'L1', 'C01', 100, 0, 'A01-01-01', 'ACTIVE'),
  (117002, 'T10001', 115001, 116002, 'QC-01-01', '待检库位', 'RQC', 'L1', 'C01', 100, 0, 'QC-01-01', 'ACTIVE'),
  (127001, 'T10002', 125001, 126001, 'A01-01-01', 'A01 标准库位', 'R01', 'L1', 'C01', 100, 0, 'A01-01-01', 'ACTIVE');

INSERT INTO mdm_barcode_rule
  (rule_id, tenant_id, rule_code, rule_name, barcode_object, prefix, date_pattern, sequence_length, parse_regex, sample_code, status)
VALUES
  (118001, 'T10001', 'PALLET_RULE', '托盘码规则', 'PALLET', 'PLT-', 'yyyyMMdd', 5, '^PLT-[0-9A-Z-]+$', 'PLT-HZ-00001', 'ACTIVE'),
  (118002, 'T10001', 'BOX_RULE', '箱码规则', 'BOX', 'BOX-', 'yyyyMMdd', 5, '^BOX-[0-9A-Z-]+$', 'BOX-HZ-00001', 'ACTIVE'),
  (128001, 'T10002', 'PALLET_RULE', '托盘码规则', 'PALLET', 'PLT-', 'yyyyMMdd', 5, '^PLT-[0-9A-Z-]+$', 'PLT-SZ-00001', 'ACTIVE');

INSERT INTO mdm_sn_rule
  (rule_id, tenant_id, rule_code, rule_name, material_id, sn_source, required_flag, unique_scope, sample_sn, status)
VALUES
  (119001, 'T10001', 'SN_GT3_RULE', 'GT3 SN 规则', 113001, 'MES', 1, 'TENANT', 'SN-MIX-GT3-0001', 'ACTIVE'),
  (129001, 'T10002', 'SN_GT3_RULE', 'GT3 SN 规则', 123001, 'MES', 1, 'TENANT', 'SN-SZ-GT3-0001', 'ACTIVE');

INSERT INTO mdm_batch_rule
  (rule_id, tenant_id, rule_code, rule_name, batch_source, batch_format, required_flag, unique_scope, sample_batch_no, status)
VALUES
  (119101, 'T10001', 'BATCH_INBOUND_RULE', '入库批次规则', 'SYSTEM', 'BATCH-{orderNo}-{lineNo}', 1, 'MATERIAL', 'BATCH-IN202606110001-10', 'ACTIVE'),
  (129101, 'T10002', 'BATCH_INBOUND_RULE', '入库批次规则', 'SYSTEM', 'BATCH-{orderNo}-{lineNo}', 1, 'MATERIAL', 'BATCH-IN202606110001-10', 'ACTIVE');

INSERT INTO mdm_legacy_wms_mapping
  (mapping_id, tenant_id, legacy_table_name, legacy_pk_value, legacy_code, mdm_table_name, mdm_id, mdm_code, migration_status, clean_required_flag, remark)
VALUES
  (130001, 'T10001', 'md_product', '1', 'GT3-10KD1R11004', 'mdm_material', 113001, 'GT3-10KD1R11004', 'MAPPED', 0, 'product_code/material_code 兼容'),
  (130002, 'T10001', 'md_supplier', '1', 'SUP-CATL-001', 'mdm_supplier', 111001, 'SUP-CATL-001', 'MAPPED', 0, '供应商编码直接迁移'),
  (130003, 'T10001', 'wms_warehouse', '1', 'WH-HZ-CENTRAL', 'mdm_warehouse', 115001, 'WH-HZ-CENTRAL', 'MAPPED', 0, '仓库编码直接迁移'),
  (130004, 'T10002', 'md_product', '1', 'GT3-10KD1R11004', 'mdm_material', 123001, 'GT3-10KD1R11004', 'MAPPED', 0, '不同租户允许相同 material_code');

