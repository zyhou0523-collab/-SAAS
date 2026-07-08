package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDateTime;

public record SrmDeliveryIntegrationLogEntity(
    String integrationLogId,
    String tenantId,
    String businessType,
    String businessId,
    String businessNo,
    String targetSystem,
    String eventCode,
    String eventName,
    String integrationStatus,
    String requestPayload,
    String responsePayload,
    String errorMessage,
    Integer retryCount,
    LocalDateTime integrationTime,
    String operatorId,
    String operatorName,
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
