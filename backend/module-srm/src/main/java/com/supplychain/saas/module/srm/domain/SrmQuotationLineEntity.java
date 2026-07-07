package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SrmQuotationLineEntity(
    Long quotationLineId,
    String tenantId,
    Long quotationId,
    Long inquiryId,
    Long inquiryLineId,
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
