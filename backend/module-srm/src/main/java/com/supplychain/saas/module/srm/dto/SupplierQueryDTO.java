package com.supplychain.saas.module.srm.dto;

public record SupplierQueryDTO(
    String tenantId,
    String userId,
    String username,
    String supplierId,
    String keyword,
    String admissionStatus,
    String qualificationStatus,
    String riskLevel,
    Boolean supplierScoped
) {
    public SupplierQueryDTO(
        String tenantId,
        String userId,
        String username,
        String supplierId,
        String keyword,
        String admissionStatus,
        String qualificationStatus,
        String riskLevel
    ) {
        this(tenantId, userId, username, supplierId, keyword, admissionStatus, qualificationStatus, riskLevel, Boolean.FALSE);
    }
}
