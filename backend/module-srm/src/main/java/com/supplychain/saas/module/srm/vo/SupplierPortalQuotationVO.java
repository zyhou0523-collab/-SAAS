package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SupplierPortalQuotationVO(
    String tenantId,
    String quotationId,
    String quotationNo,
    String inquiryId,
    String inquiryNo,
    String supplierId,
    String supplierCode,
    String supplierName,
    String quotationStatus,
    String currency,
    BigDecimal totalUntaxedAmount,
    BigDecimal totalTaxAmount,
    BigDecimal totalTaxIncludedAmount,
    LocalDateTime submitTime,
    Boolean acceptedFlag
) {
}
