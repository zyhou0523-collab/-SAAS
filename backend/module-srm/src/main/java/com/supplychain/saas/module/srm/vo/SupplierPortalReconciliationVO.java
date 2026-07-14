package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SupplierPortalReconciliationVO(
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
    BigDecimal totalTaxIncludedAmount,
    String currency,
    String supplierConfirmBy,
    LocalDateTime supplierConfirmTime,
    LocalDateTime createTime,
    String remark
) {
}
