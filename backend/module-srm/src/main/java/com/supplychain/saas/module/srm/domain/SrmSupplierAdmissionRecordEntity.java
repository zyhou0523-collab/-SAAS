package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDateTime;

public record SrmSupplierAdmissionRecordEntity(
    Long recordId,
    String tenantId,
    String supplierId,
    String fromStatus,
    String toStatus,
    String actionType,
    String operator,
    LocalDateTime actionTime,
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
