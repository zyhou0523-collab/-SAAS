package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record InvoiceVO(
    String invoiceId,
    String tenantId,
    String invoiceNo,
    String reconciliationId,
    String reconciliationNo,
    String supplierId,
    String supplierCode,
    String supplierName,
    BigDecimal invoiceAmount,
    LocalDate invoiceDate,
    String invoiceStatus,
    String invoiceStatusName,
    String attachmentFileId,
    String erpInvoiceNo,
    String sapAccountingDocumentNo,
    String registerBy,
    LocalDateTime registerTime,
    LocalDateTime createTime,
    String remark
) {
}
