package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SrmDeliveryNoticeEntity(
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
    String attachmentFileId,
    String deliveryStatus,
    String integrationStatus,
    String externalSystemCode,
    String externalBusinessId,
    String sourceModule,
    String sourceOrderId,
    String sourceOrderNo,
    String createBy,
    LocalDateTime createTime,
    String updateBy,
    LocalDateTime updateTime,
    String delFlag,
    String remark
) implements TenantScoped {

    @Override
    public String getTenantId() {
        return tenantId;
    }
}
