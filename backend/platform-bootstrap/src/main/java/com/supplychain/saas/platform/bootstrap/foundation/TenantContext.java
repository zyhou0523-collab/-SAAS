package com.supplychain.saas.platform.bootstrap.foundation;

public record TenantContext(
    String tenantId,
    String tenantCode,
    String userId,
    String username,
    boolean platformSuperAdmin
) {

    public static TenantContext anonymous() {
        return new TenantContext(null, null, null, null, false);
    }
}

