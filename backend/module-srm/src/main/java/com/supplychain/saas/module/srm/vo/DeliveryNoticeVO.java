package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import org.apache.ibatis.annotations.AutomapConstructor;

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
    @AutomapConstructor
    public DeliveryNoticeVO(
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
        LocalDateTime createTime,
        String remark
    ) {
        this(
            deliveryNoticeId,
            tenantId,
            deliveryNoticeNo,
            supplierId,
            supplierCode,
            supplierName,
            purchaseOrderId,
            purchaseOrderNo,
            factoryId,
            factoryCode,
            receivingLocationId,
            receivingLocationCode,
            expectedArrivalDate,
            contactName,
            contactPhone,
            vehicleNo,
            logisticsNo,
            deliveryStatus,
            deliveryStatusName,
            integrationStatus,
            integrationStatusName,
            externalSystemCode,
            externalBusinessId,
            totalCurrentDeliveryQty,
            List.of(),
            List.of(),
            createTime,
            remark
        );
    }
}
