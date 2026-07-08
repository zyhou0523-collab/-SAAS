package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import org.apache.ibatis.annotations.AutomapConstructor;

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
    @AutomapConstructor
    public ReconciliationVO(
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
        LocalDateTime createTime,
        String remark
    ) {
        this(
            reconciliationId,
            tenantId,
            reconciliationNo,
            supplierId,
            supplierCode,
            supplierName,
            purchaseOrderNos,
            deliveryNoticeNos,
            reconciliationStatus,
            reconciliationStatusName,
            invoiceStatus,
            totalConfirmedQty,
            totalUntaxedAmount,
            totalTaxAmount,
            totalTaxIncludedAmount,
            currency,
            supplierConfirmBy,
            supplierConfirmTime,
            erpReconciliationNo,
            sapReconciliationNo,
            List.of(),
            createTime,
            remark
        );
    }
}
