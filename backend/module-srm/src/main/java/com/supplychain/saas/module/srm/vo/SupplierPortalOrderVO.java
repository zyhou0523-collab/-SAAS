package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;
import java.time.LocalDate;

public record SupplierPortalOrderVO(
    String purchaseOrderId,
    String tenantId,
    String poNo,
    String supplierId,
    String supplierCode,
    String supplierName,
    String poStatus,
    String confirmStatus,
    LocalDate orderDate,
    LocalDate requiredDeliveryDate,
    BigDecimal totalTaxIncludedAmount,
    String currency,
    String remark
) {
}
