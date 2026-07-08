package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SrmDeliveryNoticeLineEntity(
    String deliveryNoticeLineId,
    String tenantId,
    String deliveryNoticeId,
    String purchaseOrderLineId,
    Integer lineNo,
    String materialId,
    String materialCode,
    String materialName,
    String specification,
    String unitId,
    String unitCode,
    BigDecimal orderQty,
    BigDecimal confirmedQty,
    BigDecimal availableDeliveryQty,
    BigDecimal currentDeliveryQty,
    BigDecimal completedQty,
    String batchNo,
    Boolean manageSnFlag,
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
