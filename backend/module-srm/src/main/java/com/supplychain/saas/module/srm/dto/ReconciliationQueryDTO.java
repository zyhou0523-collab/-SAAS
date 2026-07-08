package com.supplychain.saas.module.srm.dto;

public record ReconciliationQueryDTO(
    String tenantId,
    String userId,
    String username,
    String reconciliationId,
    String keyword,
    String reconciliationStatus,
    String supplierId,
    Boolean supplierScoped
) {
}
