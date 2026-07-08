package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDate;

public record DeliverableOrderLineVO(
    String purchaseOrderLineId,
    String purchaseOrderId,
    Integer lineNo,
    String materialId,
    String materialCode,
    String materialName,
    String specification,
    String unitId,
    String unitCode,
    BigDecimal orderQty,
    BigDecimal confirmedQty,
    BigDecimal plannedDeliveryQty,
    BigDecimal availableDeliveryQty,
    LocalDate deliveryDate
) {
}
