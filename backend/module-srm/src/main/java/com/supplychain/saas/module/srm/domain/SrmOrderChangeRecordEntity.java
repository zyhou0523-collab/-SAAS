package com.supplychain.saas.module.srm.domain;

import com.supplychain.saas.platform.common.domain.TenantScoped;
import java.time.LocalDateTime;

public record SrmOrderChangeRecordEntity(
    String changeRecordId,
    String tenantId,
    String purchaseOrderId,
    String changeType,
    String beforeValue,
    String afterValue,
    String operator,
    LocalDateTime operateTime,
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
