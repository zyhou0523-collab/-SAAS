package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SrmPriceCompareEntity(
    Long compareId,
    String tenantId,
    Long inquiryId,
    Long inquiryLineId,
    String recommendedSupplierId,
    Long recommendedQuotationId,
    Long recommendedQuotationLineId,
    BigDecimal recommendedPrice,
    BigDecimal recommendedTaxIncludedPrice,
    String currency,
    String recommendBy,
    LocalDateTime recommendTime,
    String recommendRemark,
    String compareStatus,
    String poSourceFlag,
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
