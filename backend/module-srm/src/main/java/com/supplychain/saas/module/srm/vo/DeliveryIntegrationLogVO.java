package com.supplychain.saas.module.srm.vo;

import java.time.LocalDateTime;

public record DeliveryIntegrationLogVO(
    String integrationLogId,
    String tenantId,
    String businessType,
    String businessId,
    String businessNo,
    String targetSystem,
    String eventCode,
    String eventName,
    String integrationStatus,
    String integrationStatusName,
    String requestPayload,
    String responsePayload,
    String errorMessage,
    Integer retryCount,
    LocalDateTime integrationTime,
    String operatorId,
    String operatorName,
    String remark
) {
}
