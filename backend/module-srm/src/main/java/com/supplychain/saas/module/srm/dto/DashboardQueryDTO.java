package com.supplychain.saas.module.srm.dto;

public record DashboardQueryDTO(
    String tenantId,
    String userId,
    String username,
    String supplierId
) {
}
