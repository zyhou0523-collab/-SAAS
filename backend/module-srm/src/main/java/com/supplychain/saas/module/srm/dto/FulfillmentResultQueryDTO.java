package com.supplychain.saas.module.srm.dto;

public record FulfillmentResultQueryDTO(
    String tenantId,
    String userId,
    String username,
    String fulfillmentResultId,
    String keyword,
    String fulfillmentStatus,
    String fulfillmentSource,
    String supplierId,
    String deliveryNoticeId,
    String purchaseOrderId,
    Boolean supplierScoped
) {
}
