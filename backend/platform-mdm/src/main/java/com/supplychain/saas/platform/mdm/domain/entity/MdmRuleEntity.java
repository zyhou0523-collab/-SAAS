package com.supplychain.saas.platform.mdm.domain.entity;

import com.supplychain.saas.platform.common.domain.TenantScoped;

public record MdmRuleEntity(
    Long ruleId,
    String tenantId,
    String ruleType,
    String ruleCode,
    String ruleName,
    String sampleCode,
    String status
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
