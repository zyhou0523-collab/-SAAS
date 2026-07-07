package com.supplychain.saas.platform.tenant.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDate;

public record PlatformTenantModuleEntity(
    String tenantId,
    String moduleCode,
    Boolean enabled,
    LocalDate expireTime,
    String remark
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
