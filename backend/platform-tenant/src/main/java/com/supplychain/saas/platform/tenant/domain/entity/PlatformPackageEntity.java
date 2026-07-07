package com.supplychain.saas.platform.tenant.domain.entity;

public record PlatformPackageEntity(
    String packageId,
    String packageName,
    String moduleCodes,
    Integer userLimit,
    Integer supplierLimit,
    Integer warehouseLimit,
    Integer validDays,
    String status
) {
}
