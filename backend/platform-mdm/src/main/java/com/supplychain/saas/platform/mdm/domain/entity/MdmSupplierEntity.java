package com.supplychain.saas.platform.mdm.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record MdmSupplierEntity(
    Long supplierId,
    String tenantId,
    String supplierCode,
    String supplierName,
    String supplierType,
    Boolean vmiFlag,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
