package com.supplychain.saas.module.srm.dto;

public record SupplierSaveDTO(
    String supplierId,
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
