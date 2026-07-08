package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;

public record ReconciliationLineVO(
    String reconciliationLineId,
    String tenantId,
    String reconciliationId,
    String fulfillmentResultId,
    String fulfillmentResultLineId,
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
    BigDecimal deliveredQty,
    BigDecimal confirmedQty,
    BigDecimal unitPrice,
    BigDecimal taxRate,
    BigDecimal untaxedAmount,
    BigDecimal taxAmount,
    BigDecimal taxIncludedAmount,
    String currency
) {
}
