package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import org.apache.ibatis.annotations.AutomapConstructor;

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
    @AutomapConstructor
    public FulfillmentResultVO(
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
        LocalDateTime createTime,
        String remark
    ) {
        this(
            fulfillmentResultId,
            tenantId,
            fulfillmentResultNo,
            fulfillmentSource,
            fulfillmentSourceName,
            sourceSystem,
            sourceBusinessNo,
            deliveryNoticeId,
            deliveryNoticeNo,
            purchaseOrderId,
            purchaseOrderNo,
            supplierId,
            supplierCode,
            supplierName,
            fulfillmentStatus,
            fulfillmentStatusName,
            totalDeliveredQty,
            totalConfirmedQty,
            totalExceptionQty,
            exceptionReason,
            fulfillmentTime,
            operator,
            List.of(),
            createTime,
            remark
        );
    }
}
