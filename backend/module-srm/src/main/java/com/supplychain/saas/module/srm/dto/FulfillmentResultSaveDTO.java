package com.supplychain.saas.module.srm.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record FulfillmentResultSaveDTO(
    String fulfillmentResultId,
    String fulfillmentResultNo,
    String deliveryNoticeId,
    String purchaseOrderId,
    String supplierId,
    String fulfillmentSource,
    String sourceSystem,
    String sourceBusinessNo,
    String fulfillmentStatus,
    LocalDateTime fulfillmentTime,
    String operator,
    List<FulfillmentResultLineSaveDTO> lines,
    String remark
) {

    public record FulfillmentResultLineSaveDTO(
        String fulfillmentResultLineId,
        String deliveryNoticeLineId,
        String purchaseOrderLineId,
        Integer lineNo,
        String materialId,
        String materialCode,
        BigDecimal fulfilledQty,
        BigDecimal confirmedQty,
        BigDecimal exceptionQty,
        String exceptionReason,
        BigDecimal unitPrice,
        BigDecimal taxRate,
        BigDecimal untaxedAmount,
        BigDecimal taxAmount,
        BigDecimal taxIncludedAmount
    ) {
    }
}
