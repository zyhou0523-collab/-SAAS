package com.supplychain.saas.module.wms.dto;

public record WmsTenantContextDTO(
    String tenantId,
    String tenantCode,
    String userId,
    String username,
    boolean platformSuperAdmin
) {
}
