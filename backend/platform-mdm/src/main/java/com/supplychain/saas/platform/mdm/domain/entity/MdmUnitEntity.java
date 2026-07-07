package com.supplychain.saas.platform.mdm.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record MdmUnitEntity(
    Long unitId,
    String tenantId,
    String unitCode,
    String unitName,
    Boolean baseUnitFlag,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
