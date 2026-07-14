package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SupplierPortalFulfillmentResultVO(
    String fulfillmentResultId,
    String tenantId,
    String fulfillmentResultNo,
    String fulfillmentSource,
    String sourceSystem,
    String deliveryNoticeNo,
    String purchaseOrderNo,
    String supplierId,
    String supplierCode,
    String supplierName,
    String fulfillmentStatus,
    BigDecimal totalDeliveredQty,
    BigDecimal totalConfirmedQty,
    BigDecimal totalExceptionQty,
    LocalDateTime fulfillmentTime,
    String remark
) {
}
