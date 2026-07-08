package com.supplychain.saas.module.srm.vo;

import com.supplychain.saas.module.srm.dto.QuotationLineVO;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import org.apache.ibatis.annotations.AutomapConstructor;

public record QuotationVO(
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
    Boolean acceptedFlag,
    List<QuotationLineVO> lines
) {
    @AutomapConstructor
    public QuotationVO(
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
        this(
            tenantId,
            quotationId,
            quotationNo,
            inquiryId,
            inquiryNo,
            supplierId,
            supplierCode,
            supplierName,
            quotationStatus,
            currency,
            totalUntaxedAmount,
            totalTaxAmount,
            totalTaxIncludedAmount,
            submitTime,
            acceptedFlag,
            List.of()
        );
    }
}
