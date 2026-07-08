package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SrmReconciliationEntity(
    String reconciliationId,
    String tenantId,
    String reconciliationNo,
    String supplierId,
    String supplierCode,
    String supplierName,
    String purchaseOrderNos,
    String deliveryNoticeNos,
    String reconciliationStatus,
    String invoiceStatus,
    BigDecimal totalConfirmedQty,
    BigDecimal totalUntaxedAmount,
    BigDecimal totalTaxAmount,
    BigDecimal totalTaxIncludedAmount,
    String currency,
    String supplierConfirmBy,
    LocalDateTime supplierConfirmTime,
    String erpReconciliationNo,
    String sapReconciliationNo,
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
