package com.supplychain.saas.module.srm.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record InvoiceSaveDTO(
    String invoiceId,
    String invoiceNo,
    String reconciliationId,
    BigDecimal invoiceAmount,
    LocalDate invoiceDate,
    String attachmentFileId,
    String erpInvoiceNo,
    String sapAccountingDocumentNo,
    String remark
) {
}
