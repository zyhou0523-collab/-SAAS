package com.supplychain.saas.platform.permission.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record PlatformOrganizationEntity(
    String orgId,
    String tenantId,
    String orgName,
    String parentId,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
