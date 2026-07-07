package com.supplychain.saas.platform.mdm.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record MdmWarehouseLocationEntity(
    Long locationId,
    String tenantId,
    Long warehouseId,
    Long areaId,
    String locationCode,
    String locationName,
    Boolean frozenFlag,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
