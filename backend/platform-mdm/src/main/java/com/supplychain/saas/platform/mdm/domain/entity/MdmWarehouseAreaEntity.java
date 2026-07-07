package com.supplychain.saas.platform.mdm.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record MdmWarehouseAreaEntity(
    Long areaId,
    String tenantId,
    Long warehouseId,
    String areaCode,
    String areaName,
    String areaType,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
