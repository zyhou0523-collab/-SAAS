package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SrmFulfillmentResultEntity(
    String fulfillmentResultId,
    String tenantId,
    String fulfillmentResultNo,
    String fulfillmentSource,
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
    BigDecimal totalDeliveredQty,
    BigDecimal totalConfirmedQty,
    BigDecimal totalExceptionQty,
    String exceptionReason,
    LocalDateTime fulfillmentTime,
    String operator,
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
