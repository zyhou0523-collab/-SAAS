package com.supplychain.saas.module.srm.dto;

public record QuotationQueryDTO(
    String tenantId,
    String userId,
    String username,
    String quotationId,
    String inquiryId,
    String supplierId,
    String quotationStatus,
    Boolean supplierScoped
) {
}
