package com.supplychain.saas.platform.mdm.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record MdmCustomerEntity(
    Long customerId,
    String tenantId,
    String customerCode,
    String customerName,
    String customerType,
    Boolean vmiFlag,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
