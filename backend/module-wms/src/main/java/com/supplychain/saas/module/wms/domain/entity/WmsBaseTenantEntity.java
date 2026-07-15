package com.supplychain.saas.module.wms.domain.entity;

import com.supplychain.saas.platform.common.domain.BaseEntity;
import com.supplychain.saas.platform.common.domain.TenantScoped;

public class WmsBaseTenantEntity extends BaseEntity implements TenantScoped {

    private String tenantId;

    @Override
    public String getTenantId() {
        return tenantId;
    }

    public void setTenantId(String tenantId) {
        this.tenantId = tenantId;
    }
}
