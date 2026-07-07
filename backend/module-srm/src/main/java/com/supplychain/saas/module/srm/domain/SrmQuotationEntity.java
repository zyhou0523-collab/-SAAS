package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SrmQuotationEntity(
    Long quotationId,
    String tenantId,
    String quotationNo,
    Long inquiryId,
    String inquiryNo,
    String supplierId,
    String quotationStatus,
    String currency,
    BigDecimal totalUntaxedAmount,
    BigDecimal totalTaxAmount,
    BigDecimal totalTaxIncludedAmount,
    LocalDateTime submitTime,
    LocalDateTime withdrawTime,
    Boolean acceptedFlag,
    String createBy,
    LocalDateTime createTime,
    String updateBy,
    LocalDateTime updateTime,
    String delFlag,
    String remark
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
