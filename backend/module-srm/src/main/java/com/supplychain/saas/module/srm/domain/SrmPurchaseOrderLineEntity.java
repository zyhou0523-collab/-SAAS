package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SrmPurchaseOrderLineEntity(
    String purchaseOrderLineId,
    String tenantId,
    String purchaseOrderId,
    Integer lineNo,
    String materialId,
    String unitId,
    BigDecimal orderQty,
    BigDecimal confirmedQty,
    BigDecimal plannedDeliveryQty,
    BigDecimal completedDeliveryQty,
    BigDecimal unitPrice,
    BigDecimal taxRate,
    BigDecimal untaxedAmount,
    BigDecimal taxAmount,
    BigDecimal taxIncludedAmount,
    String currency,
    LocalDate deliveryDate,
    String targetPlantId,
    String targetWarehouseId,
    String receiveAddress,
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
