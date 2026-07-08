package com.supplychain.saas.module.srm.vo;

import java.time.LocalDateTime;

public record PurchaseOrderEventVO(
    String eventId,
    String tenantId,
    String purchaseOrderId,
    String poNo,
    String eventType,
    String eventStatus,
    String integrationStatus,
    String integrationStatusName,
    String targetSystem,
    String eventPayloadSummary,
    String emitBy,
    LocalDateTime emitTime,
    String remark
) {
}
