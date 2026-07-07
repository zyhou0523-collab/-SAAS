package com.supplychain.saas.module.srm.dto;

public record PriceCompareQueryDTO(
    String tenantId,
    String userId,
    String username,
    String inquiryId,
    Boolean supplierScoped
) {
}
