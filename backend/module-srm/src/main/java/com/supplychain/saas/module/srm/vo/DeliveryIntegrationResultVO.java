package com.supplychain.saas.module.srm.vo;

public record DeliveryIntegrationResultVO(
    String deliveryNoticeId,
    String eventCode,
    String integrationStatus,
    String deliveryStatus,
    String errorMessage
) {
}
