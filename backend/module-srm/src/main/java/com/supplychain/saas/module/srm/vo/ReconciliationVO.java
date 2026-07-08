package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record ReconciliationVO(
    String reconciliationId,
    String tenantId,
    String reconciliationNo,
    String supplierId,
    String supplierCode,
    String supplierName,
    String purchaseOrderNos,
    String deliveryNoticeNos,
    String reconciliationStatus,
    String reconciliationStatusName,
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
    List<ReconciliationLineVO> lines,
    LocalDateTime createTime,
    String remark
) {
}
