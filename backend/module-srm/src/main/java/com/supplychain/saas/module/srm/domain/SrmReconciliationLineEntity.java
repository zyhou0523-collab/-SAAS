package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SrmReconciliationLineEntity(
    String reconciliationLineId,
    String tenantId,
    String reconciliationId,
    String fulfillmentResultId,
    String fulfillmentResultLineId,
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
    BigDecimal deliveredQty,
    BigDecimal confirmedQty,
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
