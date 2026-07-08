package com.supplychain.saas.module.srm.dto;

public record DeliveryNoticeQueryDTO(
    String tenantId,
    String userId,
    String username,
    String deliveryNoticeId,
    String keyword,
    String deliveryStatus,
    String purchaseOrderId,
    String supplierId,
    Boolean supplierScoped
) {
}
