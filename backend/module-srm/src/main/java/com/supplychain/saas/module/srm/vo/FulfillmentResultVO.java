package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record FulfillmentResultVO(
    String fulfillmentResultId,
    String tenantId,
    String fulfillmentResultNo,
    String fulfillmentSource,
    String fulfillmentSourceName,
    String sourceSystem,
    String sourceBusinessNo,
    String deliveryNoticeId,
    String deliveryNoticeNo,
    String purchaseOrderId,
    String purchaseOrderNo,
    String supplierId,
    String supplierCode,
    String supplierName,
    String fulfillmentStatus,
    String fulfillmentStatusName,
    BigDecimal totalDeliveredQty,
    BigDecimal totalConfirmedQty,
    BigDecimal totalExceptionQty,
    String exceptionReason,
    LocalDateTime fulfillmentTime,
    String operator,
    List<FulfillmentResultLineVO> lines,
    LocalDateTime createTime,
    String remark
) {
}
