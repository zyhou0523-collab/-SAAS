package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDateTime;

public record SrmSupplierContactEntity(
    Long contactId,
    String tenantId,
    String supplierId,
    String contactName,
    String position,
    String contactPhone,
    String contactEmail,
    Boolean primaryFlag,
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
