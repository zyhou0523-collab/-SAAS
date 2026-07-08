package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDate;

public record PurchaseOrderLineVO(
    String purchaseOrderLineId,
    String tenantId,
    String purchaseOrderId,
    Integer lineNo,
    String materialId,
    String materialCode,
    String materialName,
    String materialSpec,
    String unitId,
    String unitCode,
    BigDecimal orderQty,
    BigDecimal confirmedQty,
    BigDecimal plannedDeliveryQty,
    BigDecimal completedDeliveryQty,
    BigDecimal unitPrice,
    BigDecimal taxRate,
    BigDecimal untaxedAmount,
    BigDecimal taxAmount,
    BigDecimal taxIncludedAmount,
    String currency,
    LocalDate deliveryDate,
    String targetPlantId,
    String targetPlantCode,
    String targetWarehouseId,
    String targetWarehouseCode,
    String receiveAddress,
    String remark
) {
}
