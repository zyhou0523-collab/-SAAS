package com.supplychain.saas.module.srm.dto;

public record DeliveryIntegrationEventDTO(
    String targetSystem,
    String eventCode,
    String eventName,
    Boolean forceFail,
    String remark
) {
}
