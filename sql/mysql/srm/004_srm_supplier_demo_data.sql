-- SRM supplier management demo data.
-- Assumes mdm_supplier contains the referenced supplier_id values.

SET NAMES utf8mb4;

INSERT INTO srm_supplier_profile
(tenant_id, supplier_id, admission_status, cooperation_status, supplier_category, purchase_category, qualification_status, payment_term, payment_method, cooperation_scope, risk_level, status, create_by, update_by, remark)
VALUES
('T10001', '111001', 'ADMITTED', 'ACTIVE', '战略供应商', '电芯/储能物料', 'VALID', '月结 60 天', '银行转账', '储能电芯、Pack 组件', 'LOW', 'ENABLED', 'alpha_buyer', 'alpha_buyer', '引用 MDM 供应商 SUP-CATL-001'),
('T10001', '111002', 'ADMITTED', 'ACTIVE', '物流服务商', '干线运输/仓配', 'VALID', '月结 30 天', '银行转账', '华东仓配与高价值运输', 'MEDIUM', 'ENABLED', 'alpha_buyer', 'alpha_buyer', '已准入，可参与询报价'),
('T10001', '111003', 'REJECTED', 'POTENTIAL', '结构件供应商', '钣金/结构件', 'REJECTED', '预付款 30%', '银行承兑', '逆变器结构件', 'HIGH', 'ENABLED', 'alpha_manager', 'alpha_manager', '样件质量不满足要求'),
('T10001', '111004', 'ADMITTED', 'ACTIVE', '物流服务商', '快递/高价值件', 'VALID', '月结 45 天', '银行转账', '样机与备件运输', 'MEDIUM', 'ENABLED', 'alpha_buyer', 'alpha_buyer', '已准入，可参与询报价'),
('T10001', '111005', 'SUSPENDED', 'SUSPENDED', '核心供应商', '电控部件', 'EXPIRING', '月结 90 天', '银行转账', '电控板与散热器', 'MEDIUM', 'DISABLED', 'alpha_manager', 'alpha_manager', '暂停合作'),
('T10001', '111006', 'BLACKLIST', 'BLACKLIST', '服务供应商', '临时外协', 'EXPIRED', '货到付款', '银行转账', '临时返修外协', 'CRITICAL', 'DISABLED', 'alpha_admin', 'alpha_admin', '黑名单'),
('T10002', '121001', 'ADMITTED', 'ACTIVE', '战略供应商', '电芯/储能物料', 'VALID', '月结 60 天', '银行转账', '华南储能电芯', 'LOW', 'ENABLED', 'beta_buyer', 'beta_buyer', '引用 MDM 供应商 SUP-CATL-001'),
('T10002', '121002', 'ADMITTED', 'ACTIVE', '线束供应商', '高压线束', 'VALID', '月结 45 天', '银行承兑', '线束和连接器', 'MEDIUM', 'ENABLED', 'beta_buyer', 'beta_buyer', '已准入，可参与询报价'),
('T10002', '121003', 'ADMITTED', 'ACTIVE', '物流服务商', '区域仓配', 'VALID', '月结 30 天', '银行转账', '华南仓配', 'LOW', 'ENABLED', 'beta_manager', 'beta_manager', '已准入'),
('T10002', '121004', 'REJECTED', 'POTENTIAL', '注塑件供应商', '塑胶件', 'REJECTED', '月结 30 天', '银行转账', '外壳注塑件', 'HIGH', 'ENABLED', 'beta_manager', 'beta_manager', '样件验证失败'),
('T10002', '121005', 'BLACKLIST', 'BLACKLIST', '服务供应商', '临时外包', 'EXPIRED', '货到付款', '现金/转账', '现场临时服务', 'CRITICAL', 'DISABLED', 'beta_admin', 'beta_admin', '黑名单'),
('T10002', '121006', 'SUSPENDED', 'SUSPENDED', '新材料供应商', '绝缘材料', 'EXPIRING', '月结 60 天', '银行转账', '绝缘膜和辅料', 'MEDIUM', 'DISABLED', 'beta_buyer', 'beta_buyer', '暂停合作');

INSERT INTO srm_supplier_qualification
(tenant_id, supplier_id, qualification_name, qualification_status, file_id, file_name, expire_date, reviewer, review_time, create_by, update_by, remark)
VALUES
('T10001', '111001', '营业执照', 'VALID', 'F-A-001', '营业执照.pdf', '2027-06-30', 'alpha_buyer', '2026-07-05 10:00:00', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', '111002', '道路运输经营许可证', 'VALID', 'F-A-002', '道路运输经营许可证.pdf', '2026-12-31', 'alpha_manager', '2026-07-05 10:00:00', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', '111003', '质量体系认证', 'REJECTED', 'F-A-001', '质量体系认证.pdf', '2026-09-30', 'alpha_manager', '2026-07-05 10:00:00', 'alpha_manager', 'alpha_manager', '资料不完整'),
('T10001', '111005', '环境合规证明', 'EXPIRING', 'F-A-001', '环境合规证明.pdf', '2026-08-15', 'alpha_manager', '2026-07-05 10:00:00', 'alpha_manager', 'alpha_manager', ''),
('T10002', '121001', '营业执照', 'VALID', 'F-B-001', '营业执照.pdf', '2027-05-31', 'beta_buyer', '2026-07-05 10:00:00', 'beta_buyer', 'beta_buyer', ''),
('T10002', '121002', '高压线束质量认证', 'VALID', 'F-B-001', '高压线束质量认证.pdf', '2026-11-30', 'beta_manager', '2026-07-05 10:00:00', 'beta_buyer', 'beta_buyer', ''),
('T10002', '121004', '注塑件 RoHS 证明', 'REJECTED', 'F-B-001', '注塑件 RoHS 证明.pdf', '2026-10-20', 'beta_manager', '2026-07-05 10:00:00', 'beta_manager', 'beta_manager', ''),
('T10002', '121006', '绝缘材料 UL 认证', 'EXPIRING', 'F-B-001', '绝缘材料 UL 认证.pdf', '2026-08-01', 'beta_buyer', '2026-07-05 10:00:00', 'beta_buyer', 'beta_buyer', '');

INSERT INTO srm_supplier_contact
(tenant_id, supplier_id, contact_name, position, contact_phone, contact_email, primary_flag, status, create_by, update_by, remark)
VALUES
('T10001', '111001', '陈工', '销售经理', '13810001001', 'chen@supplier.example', 1, 'ENABLED', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', '111001', '周工', '质量接口人', '13810001002', 'zhou@supplier.example', 0, 'ENABLED', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', '111002', '刘经理', '物流负责人', '13810002001', 'liu@logistics.example', 1, 'ENABLED', 'alpha_buyer', 'alpha_buyer', ''),
('T10002', '121001', '林工', '销售经理', '13820001001', 'lin@supplier.example', 1, 'ENABLED', 'beta_buyer', 'beta_buyer', ''),
('T10002', '121001', '吴工', '质量接口人', '13820001002', 'wu@supplier.example', 0, 'ENABLED', 'beta_buyer', 'beta_buyer', ''),
('T10002', '121002', '郑经理', '商务负责人', '13820002001', 'zheng@byd-wire.example', 1, 'ENABLED', 'beta_buyer', 'beta_buyer', '');

INSERT INTO srm_supplier_user
(tenant_id, supplier_id, user_id, username, status, bind_time, create_by, update_by, remark)
VALUES
('T10001', '111001', 'U-A-SUP', 'alpha_supplier', 'ENABLED', '2026-07-07 09:30:00', 'alpha_admin', 'alpha_admin', '供应商门户账号'),
('T10001', '111001', 'U-A-SUP-QA', 'alpha_supplier_qc', 'ENABLED', '2026-07-07 09:30:00', 'alpha_admin', 'alpha_admin', '供应商质检账号'),
('T10001', '111002', 'U-A-SUP', 'alpha_supplier', 'DISABLED', '2026-07-07 09:30:00', 'alpha_admin', 'alpha_admin', '历史绑定'),
('T10002', '121001', 'U-B-SUP', 'beta_supplier', 'ENABLED', '2026-07-07 09:30:00', 'beta_admin', 'beta_admin', '供应商门户账号'),
('T10002', '121001', 'U-B-SUP-QA', 'beta_supplier_qc', 'ENABLED', '2026-07-07 09:30:00', 'beta_admin', 'beta_admin', '供应商质检账号'),
('T10002', '121002', 'U-B-SUP-QA', 'beta_supplier_qc', 'ENABLED', '2026-07-07 09:30:00', 'beta_admin', 'beta_admin', '同一用户绑定多个供应商');

INSERT INTO srm_supplier_admission_record
(tenant_id, supplier_id, from_status, to_status, action_type, operator, action_time, create_by, update_by, remark)
VALUES
('T10001', '111001', 'PENDING_REVIEW', 'ADMITTED', 'APPROVE', 'alpha_manager', '2026-07-07 10:00:00', 'alpha_manager', 'alpha_manager', '准入通过'),
('T10001', '111002', 'PENDING_REVIEW', 'ADMITTED', 'APPROVE', 'alpha_manager', '2026-07-07 10:00:00', 'alpha_manager', 'alpha_manager', '准入通过'),
('T10001', '111003', 'PENDING_REVIEW', 'REJECTED', 'REJECT', 'alpha_manager', '2026-07-07 10:00:00', 'alpha_manager', 'alpha_manager', '质量认证不满足要求'),
('T10001', '111006', 'SUSPENDED', 'BLACKLIST', 'BLACKLIST', 'alpha_admin', '2026-07-07 10:00:00', 'alpha_admin', 'alpha_admin', '重大质量事故'),
('T10002', '121001', 'PENDING_REVIEW', 'ADMITTED', 'APPROVE', 'beta_manager', '2026-07-07 10:00:00', 'beta_manager', 'beta_manager', '准入通过'),
('T10002', '121002', 'PENDING_REVIEW', 'ADMITTED', 'APPROVE', 'beta_manager', '2026-07-07 10:00:00', 'beta_manager', 'beta_manager', '准入通过'),
('T10002', '121004', 'PENDING_REVIEW', 'REJECTED', 'REJECT', 'beta_manager', '2026-07-07 10:00:00', 'beta_manager', 'beta_manager', '样件验证失败'),
('T10002', '121005', 'SUSPENDED', 'BLACKLIST', 'BLACKLIST', 'beta_admin', '2026-07-07 10:00:00', 'beta_admin', 'beta_admin', '服务违规');
