package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record SrmOrderConfirmEntity(
    String confirmId,
    String tenantId,
    String purchaseOrderId,
    String supplierId,
    String confirmStatus,
    BigDecimal confirmedQty,
    LocalDate expectedDeliveryDate,
    String confirmRemark,
    String confirmBy,
    LocalDateTime confirmTime,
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
