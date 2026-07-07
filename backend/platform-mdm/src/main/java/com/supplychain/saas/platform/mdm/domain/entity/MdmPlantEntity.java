package com.supplychain.saas.platform.mdm.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record MdmPlantEntity(
    Long plantId,
    String tenantId,
    String plantCode,
    String plantName,
    String sapPlantCode,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
