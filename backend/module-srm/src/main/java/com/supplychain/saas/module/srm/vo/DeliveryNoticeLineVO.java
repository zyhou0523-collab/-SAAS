package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;

public record DeliveryNoticeLineVO(
    String deliveryNoticeLineId,
    String deliveryNoticeId,
    String purchaseOrderLineId,
    Integer lineNo,
    String materialId,
    String materialCode,
    String materialName,
    String specification,
    String unitId,
    String unitCode,
    BigDecimal orderQty,
    BigDecimal confirmedQty,
    BigDecimal availableDeliveryQty,
    BigDecimal currentDeliveryQty,
    BigDecimal completedQty,
    String batchNo,
    Boolean manageSnFlag,
    String remark
) {
}
