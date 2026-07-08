package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record OrderConfirmVO(
    String confirmId,
    String tenantId,
    String purchaseOrderId,
    String poNo,
    String supplierId,
    String supplierCode,
    String supplierName,
    String confirmStatus,
    String confirmStatusName,
    BigDecimal confirmedQty,
    LocalDate expectedDeliveryDate,
    String confirmRemark,
    String confirmBy,
    LocalDateTime confirmTime,
    String remark
) {
}
