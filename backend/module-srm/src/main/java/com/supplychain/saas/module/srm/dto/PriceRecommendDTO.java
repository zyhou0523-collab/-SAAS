package com.supplychain.saas.module.srm.dto;

import java.math.BigDecimal;

public record PriceRecommendDTO(
    String inquiryId,
    String inquiryLineId,
    String supplierId,
    String quotationId,
    String quotationLineId,
    BigDecimal recommendedPrice,
    BigDecimal recommendedTaxIncludedPrice,
    String recommendRemark
) {
}
