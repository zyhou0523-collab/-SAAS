package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDate;

public record DeliverableOrderVO(
    String purchaseOrderId,
    String tenantId,
    String poNo,
    String supplierId,
    String supplierCode,
    String supplierName,
    String poStatus,
    String poStatusName,
    String targetPlantId,
    String targetPlantCode,
    String targetWarehouseId,
    String targetWarehouseCode,
    LocalDate requiredDeliveryDate,
    Integer deliverableLineCount,
    BigDecimal totalAvailableDeliveryQty
) {
}
