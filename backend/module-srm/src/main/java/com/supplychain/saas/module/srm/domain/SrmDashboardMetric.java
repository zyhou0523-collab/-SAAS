package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.BaseEntity;
import com.supplychain.saas.platform.common.domain.TenantScoped;

public class SrmDashboardMetric extends BaseEntity implements TenantScoped {

    private String tenantId;
    private String metricType;
    private String metricKey;

    @Override
    public String getTenantId() {
        return tenantId;
    }

    public void setTenantId(String tenantId) {
        this.tenantId = tenantId;
    }

    public String getMetricType() {
        return metricType;
    }

    public void setMetricType(String metricType) {
        this.metricType = metricType;
    }

    public String getMetricKey() {
        return metricKey;
    }

    public void setMetricKey(String metricKey) {
        this.metricKey = metricKey;
    }
}
