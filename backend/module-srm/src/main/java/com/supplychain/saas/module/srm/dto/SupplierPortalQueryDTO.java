package com.supplychain.saas.module.srm.dto;

public record SupplierPortalQueryDTO(
    String tenantId,
    String userId,
    String username,
    String keyword,
    String status,
    Integer pageNum,
    Integer pageSize
) {
}
