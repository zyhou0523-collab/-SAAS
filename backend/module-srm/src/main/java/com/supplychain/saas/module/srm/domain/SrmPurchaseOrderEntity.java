package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SrmPurchaseOrderEntity(
    String purchaseOrderId,
    String tenantId,
    String poNo,
    String sourceType,
    String sourceInquiryId,
    String sourceQuotationId,
    String sourcePriceCompareId,
    String supplierId,
    String poStatus,
    String confirmStatus,
    String integrationStatus,
    LocalDate orderDate,
    LocalDate requiredDeliveryDate,
    String currency,
    String targetPlantId,
    String targetWarehouseId,
    String receiveAddress,
    String owner,
    BigDecimal totalUntaxedAmount,
    BigDecimal totalTaxAmount,
    BigDecimal totalTaxIncludedAmount,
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
