package com.supplychain.saas.module.srm.vo;

import java.time.LocalDate;

public record SupplierPortalInquiryVO(
    String tenantId,
    String inquiryId,
    String inquiryNo,
    String inquiryTitle,
    String inquiryStatus,
    LocalDate quoteDeadline,
    String currency,
    Integer lineCount,
    Integer supplierCount,
    Integer quotedSupplierCount,
    String poGenerationStatus
) {
}
