package com.supplychain.saas.module.srm.dto;

public record InvoiceQueryDTO(
    String tenantId,
    String userId,
    String username,
    String invoiceId,
    String keyword,
    String invoiceStatus,
    String supplierId,
    Boolean supplierScoped
) {
}
