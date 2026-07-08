package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;

public record FulfillmentResultLineVO(
    String fulfillmentResultLineId,
    String tenantId,
    String fulfillmentResultId,
    String deliveryNoticeId,
    String deliveryNoticeNo,
    String deliveryNoticeLineId,
    String purchaseOrderId,
    String purchaseOrderNo,
    String purchaseOrderLineId,
    Integer lineNo,
    String materialId,
    String materialCode,
    String materialName,
    String unitCode,
    BigDecimal orderQty,
    BigDecimal deliveryQty,
    BigDecimal fulfilledQty,
    BigDecimal confirmedQty,
    BigDecimal exceptionQty,
    String exceptionReason,
    BigDecimal unitPrice,
    BigDecimal taxRate,
    BigDecimal untaxedAmount,
    BigDecimal taxAmount,
    BigDecimal taxIncludedAmount,
    String currency
) {
}
