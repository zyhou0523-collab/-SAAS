package com.supplychain.saas.module.srm.dto;

public record PurchaseOrderEventDTO(
    String eventType,
    String targetSystem,
    String eventPayloadSummary,
    String remark
) {
}
