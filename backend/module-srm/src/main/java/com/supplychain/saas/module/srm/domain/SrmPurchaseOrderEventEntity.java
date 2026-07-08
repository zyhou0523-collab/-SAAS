package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDateTime;

public record SrmPurchaseOrderEventEntity(
    String eventId,
    String tenantId,
    String purchaseOrderId,
    String eventType,
    String eventStatus,
    String integrationStatus,
    String targetSystem,
    String eventPayloadSummary,
    String emitBy,
    LocalDateTime emitTime,
    String createBy,
    LocalDateTime createTime,
    String updateBy,
    LocalDateTime updateTime,
    String delFlag,
    String remark
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
