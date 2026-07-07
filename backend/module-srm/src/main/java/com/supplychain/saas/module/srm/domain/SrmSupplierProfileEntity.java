package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDateTime;

public record SrmSupplierProfileEntity(
    Long profileId,
    String tenantId,
    String supplierId,
    String admissionStatus,
    String cooperationStatus,
    String supplierCategory,
    String purchaseCategory,
    String qualificationStatus,
    String paymentTerm,
    String paymentMethod,
    String cooperationScope,
    String riskLevel,
    String status,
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
