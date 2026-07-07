package com.supplychain.saas.platform.tenant.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDate;

public record PlatformTenantEntity(
    String tenantId,
    String tenantCode,
    String tenantName,
    String contactName,
    String contactPhone,
    String status,
    String packageId,
    LocalDate expireTime,
    String remark
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
