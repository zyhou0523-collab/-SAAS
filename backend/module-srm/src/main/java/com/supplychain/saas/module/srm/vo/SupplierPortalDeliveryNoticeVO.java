package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SupplierPortalDeliveryNoticeVO(
    String deliveryNoticeId,
    String tenantId,
    String deliveryNoticeNo,
    String supplierId,
    String supplierCode,
    String supplierName,
    String purchaseOrderId,
    String purchaseOrderNo,
    LocalDate expectedArrivalDate,
    String contactName,
    String vehicleNo,
    String logisticsNo,
    String deliveryStatus,
    String integrationStatus,
    BigDecimal totalCurrentDeliveryQty,
    LocalDateTime createTime,
    String remark
) {
}
