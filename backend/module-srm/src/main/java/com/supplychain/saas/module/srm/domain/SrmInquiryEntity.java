package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SrmInquiryEntity(
    Long inquiryId,
    String tenantId,
    String inquiryNo,
    String inquiryTitle,
    String inquiryStatus,
    LocalDate quoteDeadline,
    String currency,
    String targetPlantId,
    String targetPlantCode,
    String targetWarehouseId,
    String targetWarehouseCode,
    String sourceDocumentNo,
    String poGenerationStatus,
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
