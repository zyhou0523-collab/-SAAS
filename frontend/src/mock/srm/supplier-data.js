import { isSuperAdmin, mdmSuppliers, users } from '../foundation-data.js';

export const admissionStatusLabels = {
  DRAFT: '草稿',
  PENDING_REVIEW: '待审核',
  ADMITTED: '已准入',
  REJECTED: '已驳回',
  SUSPENDED: '暂停合作',
  BLACKLIST: '黑名单'
};

export const qualificationStatusLabels = {
  NOT_UPLOADED: '未上传',
  PENDING_REVIEW: '待审核',
  VALID: '有效',
  EXPIRING: '即将过期',
  EXPIRED: '已过期',
  REJECTED: '已驳回'
};

export const cooperationStatusLabels = {
  POTENTIAL: '潜在',
  ACTIVE: '合作中',
  SUSPENDED: '暂停',
  BLACKLIST: '黑名单'
};

export const srmSupplierProfiles = [
  profile('SP-A-001', 'T10001', '111001', 'ADMITTED', 'ACTIVE', '战略供应商', '电芯/储能物料', 'VALID', '月结 60 天', '银行转账', '储能电芯、Pack 组件', 'LOW', 'alpha_buyer', 'ENABLED'),
  profile('SP-A-002', 'T10001', '111002', 'PENDING_REVIEW', 'POTENTIAL', '物流服务商', '干线运输/仓配', 'PENDING_REVIEW', '月结 30 天', '银行转账', '华东仓配与高价值运输', 'MEDIUM', 'alpha_buyer', 'ENABLED'),
  profile('SP-A-003', 'T10001', '111003', 'REJECTED', 'POTENTIAL', '结构件供应商', '钣金/结构件', 'REJECTED', '预付款 30%', '银行承兑', '逆变器结构件', 'HIGH', 'alpha_manager', 'ENABLED'),
  profile('SP-A-004', 'T10001', '111004', 'DRAFT', 'POTENTIAL', '物流服务商', '快递/高价值件', 'NOT_UPLOADED', '月结 45 天', '银行转账', '样机与备件运输', 'MEDIUM', 'alpha_buyer', 'ENABLED'),
  profile('SP-A-005', 'T10001', '111005', 'SUSPENDED', 'SUSPENDED', '核心供应商', '电控部件', 'EXPIRING', '月结 90 天', '银行转账', '电控板与散热器', 'MEDIUM', 'alpha_manager', 'DISABLED'),
  profile('SP-A-006', 'T10001', '111006', 'BLACKLIST', 'BLACKLIST', '服务供应商', '临时外协', 'EXPIRED', '货到付款', '银行转账', '临时返修外协', 'CRITICAL', 'alpha_admin', 'DISABLED'),
  profile('SP-B-001', 'T10002', '121001', 'ADMITTED', 'ACTIVE', '战略供应商', '电芯/储能物料', 'VALID', '月结 60 天', '银行转账', '华南储能电芯', 'LOW', 'beta_buyer', 'ENABLED'),
  profile('SP-B-002', 'T10002', '121002', 'PENDING_REVIEW', 'POTENTIAL', '线束供应商', '高压线束', 'PENDING_REVIEW', '月结 45 天', '银行承兑', '线束和连接器', 'MEDIUM', 'beta_buyer', 'ENABLED'),
  profile('SP-B-003', 'T10002', '121003', 'ADMITTED', 'ACTIVE', '物流服务商', '区域仓配', 'VALID', '月结 30 天', '银行转账', '华南仓配', 'LOW', 'beta_manager', 'ENABLED'),
  profile('SP-B-004', 'T10002', '121004', 'REJECTED', 'POTENTIAL', '注塑件供应商', '塑胶件', 'REJECTED', '月结 30 天', '银行转账', '外壳注塑件', 'HIGH', 'beta_manager', 'ENABLED'),
  profile('SP-B-005', 'T10002', '121005', 'BLACKLIST', 'BLACKLIST', '服务供应商', '临时外包', 'EXPIRED', '货到付款', '现金/转账', '现场临时服务', 'CRITICAL', 'beta_admin', 'DISABLED'),
  profile('SP-B-006', 'T10002', '121006', 'SUSPENDED', 'SUSPENDED', '新材料供应商', '绝缘材料', 'EXPIRING', '月结 60 天', '银行转账', '绝缘膜和辅料', 'MEDIUM', 'beta_buyer', 'DISABLED')
];

export const srmSupplierQualifications = [
  qualification('SQ-A-001', 'T10001', '111001', '营业执照', 'VALID', 'F-A-001', '2027-06-30', 'alpha_buyer'),
  qualification('SQ-A-002', 'T10001', '111001', 'IATF 16949', 'VALID', 'F-A-001', '2027-12-31', 'alpha_buyer'),
  qualification('SQ-A-003', 'T10001', '111002', '道路运输经营许可证', 'PENDING_REVIEW', 'F-A-002', '2026-12-31', 'alpha_buyer'),
  qualification('SQ-A-004', 'T10001', '111003', '质量体系认证', 'REJECTED', 'F-A-001', '2026-09-30', 'alpha_manager'),
  qualification('SQ-A-005', 'T10001', '111005', '环境合规证明', 'EXPIRING', 'F-A-001', '2026-08-15', 'alpha_manager'),
  qualification('SQ-A-006', 'T10001', '111006', '外协服务资质', 'EXPIRED', 'F-A-001', '2025-12-31', 'alpha_admin'),
  qualification('SQ-B-001', 'T10002', '121001', '营业执照', 'VALID', 'F-B-001', '2027-05-31', 'beta_buyer'),
  qualification('SQ-B-002', 'T10002', '121002', '高压线束质量认证', 'PENDING_REVIEW', 'F-B-001', '2026-11-30', 'beta_buyer'),
  qualification('SQ-B-003', 'T10002', '121003', '道路运输经营许可证', 'VALID', 'F-B-002', '2027-01-31', 'beta_manager'),
  qualification('SQ-B-004', 'T10002', '121004', '注塑件 RoHS 证明', 'REJECTED', 'F-B-001', '2026-10-20', 'beta_manager'),
  qualification('SQ-B-005', 'T10002', '121005', '服务外包资质', 'EXPIRED', 'F-B-002', '2025-11-30', 'beta_admin'),
  qualification('SQ-B-006', 'T10002', '121006', '绝缘材料 UL 认证', 'EXPIRING', 'F-B-001', '2026-08-01', 'beta_buyer')
];

export const srmSupplierContacts = [
  contact('SC-A-001', 'T10001', '111001', '陈工', '销售经理', '13810001001', 'chen@supplier.example', true),
  contact('SC-A-002', 'T10001', '111001', '周工', '质量接口人', '13810001002', 'zhou@supplier.example', false),
  contact('SC-A-003', 'T10001', '111002', '刘经理', '物流负责人', '13810002001', 'liu@logistics.example', true),
  contact('SC-A-004', 'T10001', '111005', '黄经理', '商务负责人', '13810005001', 'huang@gree-parts.example', true),
  contact('SC-B-001', 'T10002', '121001', '林工', '销售经理', '13820001001', 'lin@supplier.example', true),
  contact('SC-B-002', 'T10002', '121001', '吴工', '质量接口人', '13820001002', 'wu@supplier.example', false),
  contact('SC-B-003', 'T10002', '121002', '郑经理', '商务负责人', '13820002001', 'zheng@byd-wire.example', true),
  contact('SC-B-004', 'T10002', '121003', '宋经理', '物流负责人', '13820003001', 'song@szlog.example', true)
];

export const srmSupplierUsers = [
  binding('SU-A-001', 'T10001', '111001', 'U-A-SUP', 'alpha_supplier', 'Alpha 供应商用户'),
  binding('SU-A-002', 'T10001', '111001', 'U-A-SUP-QA', 'alpha_supplier_qc', 'Alpha 供应商质检用户'),
  binding('SU-A-003', 'T10001', '111002', 'U-A-SUP', 'alpha_supplier', 'Alpha 供应商用户', 'DISABLED'),
  binding('SU-B-001', 'T10002', '121001', 'U-B-SUP', 'beta_supplier', 'Beta 供应商用户'),
  binding('SU-B-002', 'T10002', '121001', 'U-B-SUP-QA', 'beta_supplier_qc', 'Beta 供应商质检用户'),
  binding('SU-B-003', 'T10002', '121002', 'U-B-SUP-QA', 'beta_supplier_qc', 'Beta 供应商质检用户')
];

export const srmSupplierAdmissionRecords = [
  admissionRecord('SAR-A-001', 'T10001', '111001', 'APPROVE', 'alpha_manager', '准入通过，纳入战略供应商。'),
  admissionRecord('SAR-A-002', 'T10001', '111002', 'SUBMIT', 'alpha_buyer', '物流服务资质提交审核。'),
  admissionRecord('SAR-A-003', 'T10001', '111003', 'REJECT', 'alpha_manager', '质量认证不满足准入要求。'),
  admissionRecord('SAR-A-004', 'T10001', '111005', 'SUSPEND', 'alpha_manager', '交付延期，暂停新订单。'),
  admissionRecord('SAR-A-005', 'T10001', '111006', 'BLACKLIST', 'alpha_admin', '重大质量事故，列入黑名单。'),
  admissionRecord('SAR-B-001', 'T10002', '121001', 'APPROVE', 'beta_manager', '准入通过。'),
  admissionRecord('SAR-B-002', 'T10002', '121002', 'SUBMIT', 'beta_buyer', '线束供应商准入待审。'),
  admissionRecord('SAR-B-003', 'T10002', '121004', 'REJECT', 'beta_manager', '样件验证失败。'),
  admissionRecord('SAR-B-004', 'T10002', '121005', 'BLACKLIST', 'beta_admin', '服务违规，黑名单。')
];

export function getSrmSuppliersForSession(session, filters = {}) {
  return listSrmSuppliers(contextFromSession(session), filters);
}

export function getSrmSupplierDetailForSession(session, supplierId) {
  return getSrmSupplierDetail(contextFromSession(session), supplierId);
}

export function listSrmSuppliers(context, filters = {}) {
  const normalized = normalizeContext(context);
  const keyword = String(filters.keyword || '').trim().toLowerCase();
  const admissionStatus = String(filters.admissionStatus || filters.status || '').trim();
  const tenantFilter = String(filters.tenantId || '').trim();
  const supplierIds = supplierIdsForContext(normalized);

  return srmSupplierProfiles
    .filter((profileRow) => canSeeSupplier(profileRow, normalized, supplierIds, tenantFilter))
    .map(enrichProfile)
    .filter((profileRow) => !admissionStatus || profileRow.admissionStatus === admissionStatus)
    .filter((profileRow) => {
      if (!keyword) {
        return true;
      }
      return [profileRow.supplierCode, profileRow.supplierName, profileRow.supplierCategory, profileRow.purchaseCategory]
        .some((value) => String(value || '').toLowerCase().includes(keyword));
    });
}

export function getSrmSupplierDetail(context, supplierId) {
  const normalized = normalizeContext(context);
  const supplierIds = supplierIdsForContext(normalized);
  const profileRow = srmSupplierProfiles.find((item) => item.supplierId === supplierId);
  if (!profileRow || !canSeeSupplier(profileRow, normalized, supplierIds)) {
    return null;
  }

  return {
    ...enrichProfile(profileRow),
    qualifications: listSupplierQualifications(normalized, supplierId),
    contacts: listSupplierContacts(normalized, supplierId),
    users: listSupplierUsers(normalized, supplierId),
    admissionRecords: listSupplierAdmissionRecords(normalized, supplierId)
  };
}

export function listSupplierQualifications(context, supplierId) {
  return scopedChildRows(srmSupplierQualifications, normalizeContext(context), supplierId)
    .map((item) => ({ ...item, qualificationStatusName: qualificationStatusLabels[item.qualificationStatus] || item.qualificationStatus }));
}

export function listSupplierContacts(context, supplierId) {
  return scopedChildRows(srmSupplierContacts, normalizeContext(context), supplierId);
}

export function listSupplierUsers(context, supplierId) {
  return scopedChildRows(srmSupplierUsers, normalizeContext(context), supplierId);
}

export function listSupplierAdmissionRecords(context, supplierId) {
  return scopedChildRows(srmSupplierAdmissionRecords, normalizeContext(context), supplierId);
}

export function saveSupplierProfile(context, payload = {}, supplierId = '') {
  const normalized = normalizeContext(context);
  const targetSupplierId = supplierId || payload.supplierId;
  const mdmSupplier = mdmSuppliers.find((item) => item.supplierId === targetSupplierId && canAccessTenant(item.tenantId, normalized));
  if (!mdmSupplier) {
    throw Object.assign(new Error('SRM 供应商扩展必须引用已存在的 MDM 供应商'), { status: 400 });
  }

  let profileRow = srmSupplierProfiles.find((item) => item.tenantId === mdmSupplier.tenantId && item.supplierId === targetSupplierId);
  if (!profileRow) {
    profileRow = profile(`SP-${mdmSupplier.tenantId}-${targetSupplierId}`, mdmSupplier.tenantId, targetSupplierId, 'DRAFT', 'POTENTIAL', '普通供应商', payload.purchaseCategory || '待维护', 'NOT_UPLOADED', '待维护', '待维护', '待维护', 'MEDIUM', normalized.username || 'preview', 'ENABLED');
    srmSupplierProfiles.push(profileRow);
  }

  Object.assign(profileRow, pickSupplierProfileFields(payload), {
    updateBy: normalized.username || 'preview',
    updateTime: now()
  });
  return enrichProfile(profileRow);
}

export function submitAdmission(context, supplierId) {
  return changeAdmission(context, supplierId, 'PENDING_REVIEW', 'SUBMIT', '提交准入申请');
}

export function approveAdmission(context, supplierId) {
  const result = changeAdmission(context, supplierId, 'ADMITTED', 'APPROVE', '审核通过');
  result.cooperationStatus = 'ACTIVE';
  result.status = 'ENABLED';
  result.updateTime = now();
  return enrichProfile(result);
}

export function rejectAdmission(context, supplierId, reason = '准入资料不完整') {
  return enrichProfile(changeAdmission(context, supplierId, 'REJECTED', 'REJECT', reason));
}

export function enableSupplier(context, supplierId) {
  const profileRow = findMutableProfile(context, supplierId);
  profileRow.status = 'ENABLED';
  if (profileRow.admissionStatus === 'SUSPENDED') {
    profileRow.admissionStatus = 'ADMITTED';
  }
  if (profileRow.cooperationStatus === 'SUSPENDED') {
    profileRow.cooperationStatus = 'ACTIVE';
  }
  profileRow.updateBy = normalizeContext(context).username || 'preview';
  profileRow.updateTime = now();
  return enrichProfile(profileRow);
}

export function disableSupplier(context, supplierId) {
  const profileRow = findMutableProfile(context, supplierId);
  profileRow.status = 'DISABLED';
  profileRow.admissionStatus = 'SUSPENDED';
  profileRow.cooperationStatus = 'SUSPENDED';
  profileRow.updateBy = normalizeContext(context).username || 'preview';
  profileRow.updateTime = now();
  pushAdmissionRecord(profileRow.tenantId, supplierId, 'SUSPEND', profileRow.updateBy, '预览操作：暂停合作');
  return enrichProfile(profileRow);
}

export function addSupplierQualification(context, supplierId, payload = {}) {
  const profileRow = findMutableProfile(context, supplierId);
  const qualificationRow = qualification(
    `SQ-${profileRow.tenantId}-${Date.now()}`,
    profileRow.tenantId,
    supplierId,
    payload.qualificationName || '预览上传资质',
    payload.qualificationStatus || 'PENDING_REVIEW',
    payload.fileId || 'F-PREVIEW',
    payload.expireDate || '2027-12-31',
    normalizeContext(context).username || 'preview'
  );
  srmSupplierQualifications.push(qualificationRow);
  profileRow.qualificationStatus = qualificationRow.qualificationStatus;
  return qualificationRow;
}

export function addSupplierContact(context, supplierId, payload = {}) {
  const profileRow = findMutableProfile(context, supplierId);
  const contactRow = contact(
    `SC-${profileRow.tenantId}-${Date.now()}`,
    profileRow.tenantId,
    supplierId,
    payload.contactName || '预览联系人',
    payload.position || '业务接口人',
    payload.contactPhone || '13800009999',
    payload.contactEmail || 'preview@supplier.example',
    Boolean(payload.primaryFlag)
  );
  srmSupplierContacts.push(contactRow);
  return contactRow;
}

export function bindSupplierUser(context, supplierId, payload = {}) {
  const profileRow = findMutableProfile(context, supplierId);
  const user = users.find((item) => item.tenantId === profileRow.tenantId && item.userId === payload.userId)
    || users.find((item) => item.tenantId === profileRow.tenantId && item.roleCodes.includes('SUPPLIER'));
  if (!user) {
    throw Object.assign(new Error('未找到可绑定的供应商用户'), { status: 400 });
  }
  const exists = srmSupplierUsers.some((item) => item.tenantId === profileRow.tenantId && item.supplierId === supplierId && item.userId === user.userId);
  if (!exists) {
    srmSupplierUsers.push(binding(`SU-${profileRow.tenantId}-${Date.now()}`, profileRow.tenantId, supplierId, user.userId, user.username, user.displayName));
  }
  return listSupplierUsers(context, supplierId);
}

export function contextFromSession(session) {
  return {
    tenantId: session.user.tenantId || '',
    tenantCode: session.user.tenantCode || '',
    username: session.user.username,
    userId: session.user.userId,
    roleCodes: session.user.roleCodes || [],
    platformSuperAdmin: isSuperAdmin(session.user)
  };
}

export function supplierIdsForContext(context) {
  const normalized = normalizeContext(context);
  if (!isSupplierUser(normalized)) {
    return [];
  }
  return srmSupplierUsers
    .filter((item) => item.tenantId === normalized.tenantId && item.username === normalized.username && item.status === 'ENABLED')
    .map((item) => item.supplierId);
}

function profile(profileId, tenantId, supplierId, admissionStatus, cooperationStatus, supplierCategory, purchaseCategory, qualificationStatus, paymentTerm, paymentMethod, cooperationScope, riskLevel, owner, status) {
  return {
    profileId,
    tenantId,
    supplierId,
    admissionStatus,
    cooperationStatus,
    supplierCategory,
    purchaseCategory,
    qualificationStatus,
    paymentTerm,
    paymentMethod,
    cooperationScope,
    riskLevel,
    owner,
    status,
    createBy: owner,
    createTime: '2026-07-01 09:00:00',
    updateBy: owner,
    updateTime: '2026-07-07 09:00:00',
    delFlag: '0',
    remark: ''
  };
}

function qualification(qualificationId, tenantId, supplierId, qualificationName, qualificationStatus, fileId, expireDate, reviewer) {
  return {
    qualificationId,
    tenantId,
    supplierId,
    qualificationName,
    qualificationStatus,
    fileId,
    fileName: `${qualificationName}.pdf`,
    expireDate,
    reviewer,
    reviewTime: qualificationStatus === 'PENDING_REVIEW' || qualificationStatus === 'NOT_UPLOADED' ? '' : '2026-07-05 10:00:00',
    remark: qualificationStatus === 'REJECTED' ? '资料不完整或证照不清晰' : ''
  };
}

function contact(contactId, tenantId, supplierId, contactName, position, contactPhone, contactEmail, primaryFlag) {
  return {
    contactId,
    tenantId,
    supplierId,
    contactName,
    position,
    contactPhone,
    contactEmail,
    primaryFlag,
    status: 'ENABLED',
    remark: ''
  };
}

function binding(bindId, tenantId, supplierId, userId, username, displayName, status = 'ENABLED') {
  return {
    bindId,
    tenantId,
    supplierId,
    userId,
    username,
    displayName,
    status,
    bindTime: '2026-07-07 09:30:00',
    remark: ''
  };
}

function admissionRecord(recordId, tenantId, supplierId, actionType, operator, actionRemark) {
  return {
    recordId,
    tenantId,
    supplierId,
    actionType,
    operator,
    actionRemark,
    actionTime: '2026-07-07 10:00:00'
  };
}

function normalizeContext(context = {}) {
  if (context.user) {
    return contextFromSession(context);
  }
  const user = users.find((item) => item.username === context.username || item.userId === context.userId);
  return {
    tenantId: context.tenantId || user?.tenantId || '',
    tenantCode: context.tenantCode || user?.tenantCode || '',
    username: context.username || user?.username || '',
    userId: context.userId || user?.userId || '',
    roleCodes: context.roleCodes || user?.roleCodes || [],
    platformSuperAdmin: Boolean(context.platformSuperAdmin || user?.roleCodes?.includes('SUPER_ADMIN')),
    supplierOnly: Boolean(context.supplierOnly || user?.roleCodes?.includes('SUPPLIER'))
  };
}

function canSeeSupplier(profileRow, context, supplierIds, tenantFilter = '') {
  if (!context.platformSuperAdmin && profileRow.tenantId !== context.tenantId) {
    return false;
  }
  if (context.platformSuperAdmin && tenantFilter && profileRow.tenantId !== tenantFilter) {
    return false;
  }
  if (isSupplierUser(context)) {
    return supplierIds.includes(profileRow.supplierId);
  }
  return true;
}

function canAccessTenant(tenantId, context) {
  return context.platformSuperAdmin || !context.tenantId || tenantId === context.tenantId;
}

function isSupplierUser(context) {
  return Boolean(context.supplierOnly || context.roleCodes.includes('SUPPLIER'));
}

function scopedChildRows(rows, context, supplierId) {
  const supplierIds = supplierIdsForContext(context);
  return rows.filter((item) => {
    if (supplierId && item.supplierId !== supplierId) {
      return false;
    }
    if (!context.platformSuperAdmin && item.tenantId !== context.tenantId) {
      return false;
    }
    if (isSupplierUser(context)) {
      return supplierIds.includes(item.supplierId);
    }
    return true;
  });
}

function enrichProfile(profileRow) {
  const mdmSupplier = mdmSuppliers.find((item) => item.tenantId === profileRow.tenantId && item.supplierId === profileRow.supplierId) || {};
  return {
    ...profileRow,
    supplierCode: mdmSupplier.supplierCode || profileRow.supplierId,
    supplierName: mdmSupplier.supplierName || profileRow.supplierId,
    supplierType: mdmSupplier.supplierType || '',
    vmiFlag: Boolean(mdmSupplier.vmiFlag),
    legacyWmsCode: mdmSupplier.legacyWmsCode || '',
    admissionStatusName: admissionStatusLabels[profileRow.admissionStatus] || profileRow.admissionStatus,
    cooperationStatusName: cooperationStatusLabels[profileRow.cooperationStatus] || profileRow.cooperationStatus,
    qualificationStatusName: qualificationStatusLabels[profileRow.qualificationStatus] || profileRow.qualificationStatus
  };
}

function findMutableProfile(context, supplierId) {
  const detail = getSrmSupplierDetail(context, supplierId);
  if (!detail) {
    throw Object.assign(new Error('供应商不存在或无权访问'), { status: 404 });
  }
  return srmSupplierProfiles.find((item) => item.tenantId === detail.tenantId && item.supplierId === supplierId);
}

function changeAdmission(context, supplierId, admissionStatus, actionType, reason) {
  const profileRow = findMutableProfile(context, supplierId);
  const normalized = normalizeContext(context);
  profileRow.admissionStatus = admissionStatus;
  if (admissionStatus === 'SUSPENDED') {
    profileRow.cooperationStatus = 'SUSPENDED';
  }
  if (admissionStatus === 'BLACKLIST') {
    profileRow.cooperationStatus = 'BLACKLIST';
  }
  profileRow.updateBy = normalized.username || 'preview';
  profileRow.updateTime = now();
  pushAdmissionRecord(profileRow.tenantId, supplierId, actionType, profileRow.updateBy, reason);
  return profileRow;
}

function pushAdmissionRecord(tenantId, supplierId, actionType, operator, actionRemark) {
  srmSupplierAdmissionRecords.unshift(admissionRecord(`SAR-${tenantId}-${Date.now()}`, tenantId, supplierId, actionType, operator, actionRemark));
}

function pickSupplierProfileFields(payload) {
  const allowed = ['supplierCategory', 'purchaseCategory', 'paymentTerm', 'paymentMethod', 'cooperationScope', 'riskLevel', 'owner', 'remark'];
  return allowed.reduce((result, key) => {
    if (payload[key] != null) {
      result[key] = payload[key];
    }
    return result;
  }, {});
}

function now() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}
