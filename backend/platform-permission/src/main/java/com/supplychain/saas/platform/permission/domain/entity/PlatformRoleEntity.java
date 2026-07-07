package com.supplychain.saas.platform.permission.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record PlatformRoleEntity(
    String roleId,
    String tenantId,
    String roleCode,
    String roleName,
    String dataScope,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
