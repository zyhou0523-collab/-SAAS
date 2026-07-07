package com.supplychain.saas.module.srm.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record QuotationLineVO(
    String quotationLineId,
    String inquiryLineId,
    String materialId,
    String materialCode,
    String materialName,
    BigDecimal quoteQty,
    String unitCode,
    BigDecimal unitPrice,
    BigDecimal taxRate,
    BigDecimal untaxedAmount,
    BigDecimal taxAmount,
    BigDecimal taxIncludedAmount,
    LocalDate deliveryDate,
    String currency,
    String remark
) {
}
