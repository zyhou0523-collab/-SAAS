package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SrmInvoiceEntity(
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
    String attachmentFileId,
    String erpInvoiceNo,
    String sapAccountingDocumentNo,
    String registerBy,
    LocalDateTime registerTime,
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
