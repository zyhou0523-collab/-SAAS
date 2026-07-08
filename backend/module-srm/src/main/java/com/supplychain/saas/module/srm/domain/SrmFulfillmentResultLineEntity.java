package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SrmFulfillmentResultLineEntity(
    String fulfillmentResultLineId,
    String tenantId,
    String fulfillmentResultId,
    String deliveryNoticeId,
    String deliveryNoticeNo,
    String deliveryNoticeLineId,
    String purchaseOrderId,
    String purchaseOrderNo,
    String purchaseOrderLineId,
    Integer lineNo,
    String materialId,
    String materialCode,
    String materialName,
    String unitCode,
    BigDecimal orderQty,
    BigDecimal deliveryQty,
    BigDecimal fulfilledQty,
    BigDecimal confirmedQty,
    BigDecimal exceptionQty,
    String exceptionReason,
    BigDecimal unitPrice,
    BigDecimal taxRate,
    BigDecimal untaxedAmount,
    BigDecimal taxAmount,
    BigDecimal taxIncludedAmount,
    String currency,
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
