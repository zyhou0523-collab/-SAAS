package com.supplychain.saas.module.srm.dto;

public record InquiryQueryDTO(
    String tenantId,
    String userId,
    String username,
    String inquiryId,
    String keyword,
    String inquiryStatus,
    Boolean supplierScoped
) {
}
