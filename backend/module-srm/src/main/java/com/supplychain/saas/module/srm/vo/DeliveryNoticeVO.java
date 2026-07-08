package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record DeliveryNoticeVO(
    String deliveryNoticeId,
    String tenantId,
    String deliveryNoticeNo,
    String supplierId,
    String supplierCode,
    String supplierName,
    String purchaseOrderId,
    String purchaseOrderNo,
    String factoryId,
    String factoryCode,
    String receivingLocationId,
    String receivingLocationCode,
    LocalDate expectedArrivalDate,
    String contactName,
    String contactPhone,
    String vehicleNo,
    String logisticsNo,
    String deliveryStatus,
    String deliveryStatusName,
    String integrationStatus,
    String integrationStatusName,
    String externalSystemCode,
    String externalBusinessId,
    BigDecimal totalCurrentDeliveryQty,
    List<DeliveryNoticeLineVO> lines,
    List<DeliveryIntegrationLogVO> integrationRecords,
    LocalDateTime createTime,
    String remark
) {
}
