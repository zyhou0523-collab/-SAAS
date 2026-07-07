package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SrmInquiryLineEntity(
    Long inquiryLineId,
    String tenantId,
    Long inquiryId,
    Integer lineNo,
    String materialId,
    String materialCode,
    String materialName,
    String unitId,
    String unitCode,
    BigDecimal inquiryQty,
    LocalDate demandDate,
    String targetPlantId,
    String targetPlantCode,
    String targetWarehouseId,
    String targetWarehouseCode,
    BigDecimal targetPrice,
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
