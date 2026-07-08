package com.supplychain.saas.module.srm.vo;

import com.supplychain.saas.module.srm.dto.InquiryLineVO;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import org.apache.ibatis.annotations.AutomapConstructor;

public record PriceCompareVO(
    String tenantId,
    String inquiryId,
    String inquiryNo,
    String inquiryTitle,
    List<InquiryLineVO> inquiryLines,
    List<QuotationVO> quotations,
    List<RecommendLine> recommendations
) {
    @AutomapConstructor
    public PriceCompareVO(
        String tenantId,
        String inquiryId,
        String inquiryNo,
        String inquiryTitle
    ) {
        this(tenantId, inquiryId, inquiryNo, inquiryTitle, List.of(), List.of(), List.of());
    }

    public record RecommendLine(
        String inquiryLineId,
        String supplierId,
        String supplierName,
        String quotationId,
        String quotationLineId,
        BigDecimal recommendedPrice,
        BigDecimal recommendedTaxIncludedPrice,
        String currency,
        String recommendBy,
        LocalDateTime recommendTime,
        String recommendRemark
    ) {
    }
}
