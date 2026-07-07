package com.supplychain.saas.platform.mdm.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record MdmMaterialEntity(
    Long materialId,
    String tenantId,
    String materialCode,
    String materialName,
    String productCode,
    String unitCode,
    Boolean manageSnFlag,
    Boolean manageBatchFlag,
    String sapPlant,
    String sapStorageLocation,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
