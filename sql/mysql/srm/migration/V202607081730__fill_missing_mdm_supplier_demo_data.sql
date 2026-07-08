-- Stage 5.6.12: fill missing MDM supplier demo rows referenced by SRM supplier profiles.
-- Additive only. Existing MDM supplier rows are not overwritten.

INSERT IGNORE INTO mdm_supplier (
  supplier_id, tenant_id, supplier_code, supplier_name, unified_social_credit_code,
  supplier_type, contact_name, contact_phone, email, address,
  admission_status, cooperation_status, qualification_status, payment_terms, payment_method,
  legacy_wms_supplier_id, legacy_wms_supplier_code, vmi_flag, status, remark,
  create_by, update_by, del_flag
) VALUES
(111003, 'T10001', 'SUP-STRUCT-003', 'Alpha Structure Parts Supplier', '91330100A000111003', 'MATERIAL', 'Li Manager', '13910003001', 'alpha-struct@example.com', 'Hangzhou structure park', 'REJECTED', 'POTENTIAL', 'REJECTED', 'PREPAY30', 'BANK_ACCEPTANCE', 111003, 'SUP-STRUCT-003', 0, 'ACTIVE', 'SRM demo supplier profile reference', 'system', 'system', '0'),
(111004, 'T10001', 'SUP-EXP-004', 'Alpha Express Logistics Supplier', '91330100A000111004', 'LOGISTICS', 'Wang Ops', '13910004001', 'alpha-express@example.com', 'Hangzhou logistics hub', 'APPROVED', 'ACTIVE', 'VALID', 'NET45', 'BANK_TRANSFER', 111004, 'SUP-EXP-004', 0, 'ACTIVE', 'SRM demo supplier profile reference', 'system', 'system', '0'),
(111005, 'T10001', 'SUP-CTRL-005', 'Alpha Control Component Supplier', '91330100A000111005', 'MATERIAL', 'Zhao Sales', '13910005001', 'alpha-control@example.com', 'Suzhou component park', 'APPROVED', 'SUSPENDED', 'EXPIRING', 'NET90', 'BANK_TRANSFER', 111005, 'SUP-CTRL-005', 0, 'DISABLED', 'SRM demo supplier profile reference', 'system', 'system', '0'),
(111006, 'T10001', 'SUP-REWORK-006', 'Alpha Rework Service Supplier', '91330100A000111006', 'SERVICE', 'Sun Service', '13910006001', 'alpha-rework@example.com', 'Hangzhou rework center', 'BLACKLIST', 'BLACKLIST', 'EXPIRED', 'COD', 'BANK_TRANSFER', 111006, 'SUP-REWORK-006', 0, 'DISABLED', 'SRM demo supplier profile reference', 'system', 'system', '0'),
(121002, 'T10002', 'SUP-BETA-LOG-002', 'Beta Logistics Supplier', '91330200B000121002', 'LOGISTICS', 'Beta Ops', '13920002001', 'beta-logistics@example.com', 'Ningbo logistics hub', 'APPROVED', 'ACTIVE', 'VALID', 'NET30', 'BANK_TRANSFER', 121002, 'SUP-BETA-LOG-002', 0, 'ACTIVE', 'SRM demo supplier profile reference', 'system', 'system', '0'),
(121003, 'T10002', 'SUP-BETA-STRUCT-003', 'Beta Structure Parts Supplier', '91330200B000121003', 'MATERIAL', 'Beta Structure', '13920003001', 'beta-struct@example.com', 'Ningbo structure park', 'REJECTED', 'POTENTIAL', 'REJECTED', 'PREPAY30', 'BANK_ACCEPTANCE', 121003, 'SUP-BETA-STRUCT-003', 0, 'ACTIVE', 'SRM demo supplier profile reference', 'system', 'system', '0'),
(121004, 'T10002', 'SUP-BETA-EXP-004', 'Beta Express Supplier', '91330200B000121004', 'LOGISTICS', 'Beta Express', '13920004001', 'beta-express@example.com', 'Ningbo express center', 'APPROVED', 'ACTIVE', 'VALID', 'NET45', 'BANK_TRANSFER', 121004, 'SUP-BETA-EXP-004', 0, 'ACTIVE', 'SRM demo supplier profile reference', 'system', 'system', '0'),
(121005, 'T10002', 'SUP-BETA-CTRL-005', 'Beta Control Component Supplier', '91330200B000121005', 'MATERIAL', 'Beta Control', '13920005001', 'beta-control@example.com', 'Ningbo component park', 'APPROVED', 'SUSPENDED', 'EXPIRING', 'NET90', 'BANK_TRANSFER', 121005, 'SUP-BETA-CTRL-005', 0, 'DISABLED', 'SRM demo supplier profile reference', 'system', 'system', '0'),
(121006, 'T10002', 'SUP-BETA-REWORK-006', 'Beta Rework Service Supplier', '91330200B000121006', 'SERVICE', 'Beta Service', '13920006001', 'beta-rework@example.com', 'Ningbo rework center', 'BLACKLIST', 'BLACKLIST', 'EXPIRED', 'COD', 'BANK_TRANSFER', 121006, 'SUP-BETA-REWORK-006', 0, 'DISABLED', 'SRM demo supplier profile reference', 'system', 'system', '0');
