package com.supplychain.saas.module.srm.vo;

public record SupplierPortalProfileVO(
    String tenantId,
    String supplierId,
    String supplierCode,
    String supplierName,
    String supplierType,
    String admissionStatus,
    String cooperationStatus,
    String supplierCategory,
    String purchaseCategory,
    String qualificationStatus,
    String paymentTerm,
    String paymentMethod,
    String cooperationScope,
    String riskLevel,
    String status,
    String remark
) {
}
