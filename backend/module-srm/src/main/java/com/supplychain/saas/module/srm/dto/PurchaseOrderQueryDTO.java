package com.supplychain.saas.module.srm.dto;

public record PurchaseOrderQueryDTO(
    String tenantId,
    String userId,
    String username,
    String purchaseOrderId,
    String keyword,
    String poStatus,
    String supplierId,
    Boolean supplierScoped
) {
}
