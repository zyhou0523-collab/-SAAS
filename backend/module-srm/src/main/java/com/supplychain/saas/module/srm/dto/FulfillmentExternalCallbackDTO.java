package com.supplychain.saas.module.srm.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record FulfillmentExternalCallbackDTO(
    String tenantId,
    String sourceSystem,
    String sourceBusinessNo,
    String deliveryNoticeNo,
    String purchaseOrderNo,
    Integer lineNo,
    String materialCode,
    BigDecimal fulfilledQty,
    BigDecimal confirmedQty,
    BigDecimal exceptionQty,
    String fulfillmentStatus,
    String exceptionReason,
    LocalDateTime fulfillmentTime,
    String operator
) {
}
