package com.supplychain.saas.platform.mdm.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record MdmWarehouseEntity(
    Long warehouseId,
    String tenantId,
    String warehouseCode,
    String warehouseName,
    String warehouseType,
    Long plantId,
    String sapPlantCode,
    String sapStorageLocation,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
