package com.supplychain.saas.platform.auth.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record PlatformUserEntity(
    String userId,
    String tenantId,
    String tenantCode,
    String username,
    String passwordHash,
    String displayName,
    String userType,
    String orgId,
    String dataScope,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
